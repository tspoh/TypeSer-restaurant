-- Server checks for the Restaurant control figures (SYN-01, SYN-02, SYN-03).
-- Run only by setup/verify-server.mjs in a temporary cluster after the first publication.
-- Each check is recorded, and the script prints one JSON line. Unexpected errors stop the script.
\set ON_ERROR_STOP on
SELECT set_config('search_path', format('%I, pg_temp', :'schema'), false) \gset
SET client_min_messages = warning;
SET typeser.environment = 'dev';
SELECT set_config('verify.scenario_file', :'scenario_file', false) \gset

DO $guard$
BEGIN
    IF current_database() <> 'restaurant_verification' THEN
        RAISE EXCEPTION 'Use only the temporary restaurant_verification database (found %)', current_database();
    END IF;
END $guard$;

CREATE TEMP TABLE verify_result(seq serial, name text, expected jsonb, actual jsonb, ok boolean);
CREATE TEMP TABLE verify_input AS SELECT pg_read_file(current_setting('verify.scenario_file'))::jsonb AS data;

CREATE FUNCTION pg_temp.check(name text, expected jsonb, actual jsonb) RETURNS void LANGUAGE sql AS $$
    INSERT INTO pg_temp.verify_result(name, expected, actual, ok)
    VALUES (name, expected, coalesce(actual, 'null'::jsonb), expected = coalesce(actual, 'null'::jsonb))
$$;
CREATE FUNCTION pg_temp.expected(path text) RETURNS jsonb LANGUAGE sql STABLE AS $$
    SELECT data->'expected' #> string_to_array(path, '.') FROM pg_temp.verify_input
$$;
-- Compare a figure with setup/expected.json under the same name.
CREATE FUNCTION pg_temp.figure(path text, actual numeric) RETURNS void LANGUAGE sql AS $$
    SELECT pg_temp.check(path, pg_temp.expected(path), to_jsonb(actual))
$$;
CREATE FUNCTION pg_temp.ref(key text) RETURNS uuid LANGUAGE sql STABLE AS $$
    SELECT (data->'refs'->>key)::uuid FROM pg_temp.verify_input
$$;

CREATE FUNCTION pg_temp.ctx(account text DEFAULT '1@localhost') RETURNS a_ctx LANGUAGE plpgsql AS $$
DECLARE ctx a_ctx;
BEGIN
    SELECT id, email INTO STRICT ctx.current_user_ref, ctx.email FROM a_auth_user WHERE email = account;
    ctx.real_user_ref := ctx.current_user_ref;
    ctx.site := a_runtime_site_ref(2::smallint);
    ctx.is_debug := true;
    CALL a_set_user_context(ctx);
    RETURN ctx;
END $$;

-- Posted activity for a chosen period, as Home and the sales report request it.
CREATE FUNCTION pg_temp.report_range(variant text, since_at timestamp, until_at timestamp, account text DEFAULT '1@localhost') RETURNS SETOF rest_report_node LANGUAGE plpgsql AS $$
DECLARE
    ctx a_ctx := pg_temp.ctx(account);
    req rest_report_request;
    res a_result;
    answer rest_report_result;
BEGIN
    req.since$ := since_at;
    req.until$ := until_at;
    SELECT ref$ INTO STRICT req.variant$ FROM rest_report_variant WHERE predefined_name$ = variant;
    res.failed := false;
    CALL event_rest_report(ctx, req, res, answer);
    IF res.failed THEN RAISE EXCEPTION 'Report % failed for %: %', variant, account, res.msg; END IF;
    RETURN QUERY SELECT * FROM unnest(answer.nodes$);
END $$;

CREATE FUNCTION pg_temp.report(variant text, account text DEFAULT '1@localhost') RETURNS SETOF rest_report_node LANGUAGE sql AS $$
    SELECT * FROM pg_temp.report_range(variant, timestamp '2026-12-01 00:00:00', timestamp '2026-12-31 23:59:59', account)
$$;

CREATE FUNCTION pg_temp.trace(key text, source text, field text, sku_key text DEFAULT NULL) RETURNS numeric LANGUAGE sql AS $$
    SELECT coalesce(sum((to_jsonb(n)->>field)::numeric), 0)
    FROM pg_temp.report('cost_trace$') n
    WHERE n.source$ = source AND (key IS NULL OR n.document$::uuid = pg_temp.ref(key))
      AND (sku_key IS NULL OR n.sku$::uuid = pg_temp.ref(sku_key))
$$;

-- The control figures shared with the dataset stage.
CREATE FUNCTION pg_temp.control_figures(prefix text DEFAULT '') RETURNS void LANGUAGE plpgsql AS $$
DECLARE
    trace rest_report_node[] := ARRAY(SELECT n FROM pg_temp.report('cost_trace$') n);
    totals rest_report_node;
    f text := prefix;
    fw uuid := pg_temp.ref('sku/112');
    sy uuid := pg_temp.ref('sku/101');
    revenue numeric; cost numeric;
BEGIN
    SELECT sum(revenue$) FILTER (WHERE source$ = 'Shift' AND document$::uuid = pg_temp.ref('shift/bar2') AND sku$::uuid = fw),
           sum(cost$) FILTER (WHERE source$ = 'Output' AND document$::uuid = pg_temp.ref('output/bar2') AND sku$::uuid = fw)
        INTO revenue, cost FROM unnest(trace);
    PERFORM pg_temp.check(f || 'flatWhite.cups', pg_temp.expected('flatWhite.cups'), to_jsonb((SELECT sum(sold$) FROM unnest(trace)
        WHERE source$ = 'Shift' AND document$::uuid = pg_temp.ref('shift/bar2') AND sku$::uuid = fw)));
    PERFORM pg_temp.check(f || 'flatWhite.revenue', pg_temp.expected('flatWhite.revenue'), to_jsonb(revenue));
    PERFORM pg_temp.check(f || 'flatWhite.cost', pg_temp.expected('flatWhite.cost'), to_jsonb(cost));
    PERFORM pg_temp.check(f || 'flatWhite.profit', pg_temp.expected('flatWhite.profit'), to_jsonb(revenue - cost));
    PERFORM pg_temp.check(f || 'flatWhite.' || k, pg_temp.expected('flatWhite.' || k), to_jsonb((SELECT sum(cost$) FROM unnest(trace)
            WHERE source$ = 'Input' AND document$::uuid = pg_temp.ref('output/bar2') AND sku$::uuid = pg_temp.ref('sku/' || item))))
        FROM (VALUES ('coffee', 'roast'), ('milk', 'milk'), ('water', 'water')) parts(k, item);

    PERFORM pg_temp.check(f || 'syrniki.' || k, pg_temp.expected('syrniki.' || k), to_jsonb(v)) FROM (
        SELECT 'prepared' k, sum(produced$) FILTER (WHERE source$ = 'Prep') v FROM unnest(trace) WHERE sku$::uuid = sy
        UNION ALL SELECT 'batchCost', sum(cost$) FILTER (WHERE source$ = 'Prep') FROM unnest(trace) WHERE sku$::uuid = sy
        UNION ALL SELECT 'shipped', sum(sold$) FILTER (WHERE source$ = 'Sale') FROM unnest(trace) WHERE sku$::uuid = sy
        UNION ALL SELECT 'returned', -sum(sold$) FILTER (WHERE source$ = 'Return') FROM unnest(trace) WHERE sku$::uuid = sy
        UNION ALL SELECT 'sold', sum(sold$) FILTER (WHERE source$ IN ('Sale', 'Return')) FROM unnest(trace) WHERE sku$::uuid = sy
        UNION ALL SELECT 'revenue', sum(revenue$) FILTER (WHERE source$ IN ('Sale', 'Return')) FROM unnest(trace) WHERE sku$::uuid = sy
        UNION ALL SELECT 'cost', sum(cost$) FILTER (WHERE source$ = 'Output') FROM unnest(trace) WHERE sku$::uuid = sy
        UNION ALL SELECT 'writtenOff', sum(produced$) FILTER (WHERE source$ = 'Write-off') FROM unnest(trace) WHERE sku$::uuid = sy
        UNION ALL SELECT 'writeOffCost', sum(cost$) FILTER (WHERE source$ = 'Write-off') FROM unnest(trace) WHERE sku$::uuid = sy
        UNION ALL SELECT 'left', sum(produced$) FILTER (WHERE source$ = 'Balance') FROM unnest(trace) WHERE sku$::uuid = sy
        UNION ALL SELECT 'leftCost', sum(cost$) FILTER (WHERE source$ = 'Balance') FROM unnest(trace) WHERE sku$::uuid = sy
    ) figures;

    SELECT * INTO STRICT totals FROM pg_temp.report('profit$') WHERE depth$ = 1;
    PERFORM pg_temp.check(f || 'december.' || k, pg_temp.expected('december.' || k), to_jsonb(v)) FROM (
        SELECT 'shifts' k, sum(revenue$) FILTER (WHERE source$ = 'Shift') v FROM unnest(trace)
        UNION ALL SELECT 'wholesale', sum(revenue$) FILTER (WHERE source$ = 'Sale') FROM unnest(trace)
        UNION ALL SELECT 'returns', -sum(revenue$) FILTER (WHERE source$ = 'Return') FROM unnest(trace)
        UNION ALL SELECT 'outputs', count(DISTINCT document$) FILTER (WHERE source$ = 'Output') FROM unnest(trace)
        UNION ALL SELECT 'sales', totals.revenue$
        UNION ALL SELECT 'cost', totals.cost$
        UNION ALL SELECT 'profit', totals.profit$
    ) figures;
    PERFORM pg_temp.check(f || 'writeOffs.' || k, pg_temp.expected('writeOffs.' || k), to_jsonb(v)) FROM (
        SELECT 'count' k, count(DISTINCT document$)::numeric v FROM unnest(trace) WHERE source$ = 'Write-off'
        UNION ALL SELECT 'cost', sum(cost$) FROM unnest(trace) WHERE source$ = 'Write-off'
    ) figures;
END $$;

-- 1. Installed sample
DO $installed$
DECLARE d jsonb; found int := 0; posted int := 0; kinds text[] := '{}'; is_posted boolean;
BEGIN
    FOR d IN SELECT jsonb_array_elements(data->'documents') FROM pg_temp.verify_input LOOP
        EXECUTE format('SELECT posted$ FROM %I WHERE ref$ = $1', d->>'type') INTO is_posted USING (d->>'ref')::uuid;
        IF is_posted IS NOT NULL THEN
            found := found + 1;
            kinds := kinds || (d->>'type');
            IF is_posted THEN posted := posted + 1; END IF;
        END IF;
    END LOOP;
    PERFORM pg_temp.figure('dataset.documents', found);
    PERFORM pg_temp.figure('dataset.types', (SELECT count(DISTINCT k) FROM unnest(kinds) k));
    PERFORM pg_temp.figure('dataset.posted', posted);
    PERFORM pg_temp.control_figures();
END $installed$;

-- Units to cost and costed units of one item on a sale or shift.
CREATE FUNCTION pg_temp.coverage(key text, sku_key text) RETURNS jsonb LANGUAGE sql AS $$
    SELECT jsonb_build_array(coalesce(sum(required$), 0), coalesce(sum(costed$), 0)) FROM pg_temp.report('cost_trace$') n
    WHERE n.source$ IN ('Sale', 'Shift') AND n.document$::uuid = pg_temp.ref(key) AND n.sku$::uuid = pg_temp.ref(sku_key)
$$;
CREATE FUNCTION pg_temp.coverage_of(doc uuid, sku_key text, since_at timestamp DEFAULT timestamp '2026-12-01 00:00:00', until_at timestamp DEFAULT timestamp '2026-12-31 23:59:59') RETURNS jsonb LANGUAGE sql AS $$
    SELECT jsonb_build_array(coalesce(sum(required$), 0), coalesce(sum(costed$), 0)) FROM pg_temp.report_range('cost_trace$', since_at, until_at) n
    WHERE n.source$ IN ('Sale', 'Shift') AND n.document$::uuid = doc AND n.sku$::uuid = pg_temp.ref(sku_key)
$$;
CREATE FUNCTION pg_temp.totals(account text DEFAULT '1@localhost') RETURNS rest_report_node LANGUAGE sql AS $$
    SELECT n FROM pg_temp.report('profit$', account) n WHERE depth$ = 1
$$;
CREATE FUNCTION pg_temp.movements(key text) RETURNS jsonb LANGUAGE sql AS $$
    SELECT jsonb_build_array((SELECT count(*) FROM rest_stock_cost WHERE recorder$ = pg_temp.ref(key) AND active$),
        (SELECT count(*) FROM rest_sales_cost WHERE recorder$ = pg_temp.ref(key) AND active$),
        (SELECT count(*) FROM rest_sales WHERE recorder$ = pg_temp.ref(key) AND active$))
$$;
CREATE FUNCTION pg_temp.output_cost(VARIADIC docs uuid[]) RETURNS numeric LANGUAGE sql AS $$
    SELECT coalesce(sum(cost$), 0) FROM rest_sales_cost WHERE active$ AND recorder$ = ANY(docs)
$$;
CREATE FUNCTION pg_temp.movements_of(doc uuid) RETURNS jsonb LANGUAGE sql AS $$
    SELECT jsonb_build_array((SELECT count(*) FROM rest_stock_cost WHERE recorder$ = doc AND active$),
        (SELECT count(*) FROM rest_sales_cost WHERE recorder$ = doc AND active$))
$$;
CREATE FUNCTION pg_temp.save(INOUT data anyelement, label text) LANGUAGE plpgsql AS $$
DECLARE res a_result;
BEGIN
    res.failed := false;
    CALL a_call_save_obj(pg_temp.ctx(), res, data);
    IF res.failed THEN RAISE EXCEPTION '%: %', label, res.msg; END IF;
END $$;
-- Returns the refusal, or NULL after a successful save.
CREATE FUNCTION pg_temp.refusal(data anyelement) RETURNS text LANGUAGE plpgsql AS $$
DECLARE res a_result;
BEGIN
    res.failed := false;
    CALL a_call_save_obj(pg_temp.ctx(), res, data);
    RETURN CASE WHEN res.failed THEN res.msg::text END;
EXCEPTION WHEN raise_exception THEN
    RETURN SQLERRM;
END $$;
CREATE FUNCTION pg_temp.limit_check(name text, refusal text, expected text) RETURNS void LANGUAGE sql AS $$
    INSERT INTO pg_temp.verify_result(name, expected, actual, ok)
    VALUES (name, to_jsonb(expected), to_jsonb(coalesce(refusal, 'saved')), coalesce(refusal LIKE '%' || expected || '%', false))
$$;

-- 2. Roles see the documents of their own branches only.
DO $roles$
BEGIN
    PERFORM pg_temp.check('roles.reader.sales', pg_temp.expected('december.sales'), to_jsonb((pg_temp.totals('reader@example.invalid')).revenue$));
    PERFORM pg_temp.check('roles.writer.sales', pg_temp.expected('december.sales'), to_jsonb((pg_temp.totals('mixed@example.invalid')).revenue$));
    PERFORM pg_temp.check('roles.editor.rows', '0', to_jsonb((SELECT count(*) FROM pg_temp.report('cost_trace$', 'editor@example.invalid'))));
END $roles$;

-- 3. Units to cost by sale or shift, and links from outputs and returns.
DO $coverage$
DECLARE trace rest_report_node[] := ARRAY(SELECT n FROM pg_temp.report('cost_trace$') n);
BEGIN
    PERFORM pg_temp.check('coverage.flatWhite', '[6, 6]', pg_temp.coverage('shift/bar2', 'sku/112'));
    PERFORM pg_temp.check('coverage.cocoa', '[7, 7]', pg_temp.coverage('shift/bar3', 'sku/106'));
    -- Eight shipped, one returned before the output.
    PERFORM pg_temp.check('coverage.syrniki', '[7, 7]', pg_temp.coverage('sale/catering2', 'sku/101'));
    PERFORM pg_temp.check('coverage.report', '[27, 27]', jsonb_build_array((pg_temp.totals()).required$, (pg_temp.totals()).costed$));
    PERFORM pg_temp.check('links.output', to_jsonb(pg_temp.ref('shift/bar2')), (SELECT to_jsonb(sale_document$::uuid) FROM unnest(trace)
        WHERE source$ = 'Output' AND document$::uuid = pg_temp.ref('output/bar2')));
    PERFORM pg_temp.check('links.return', to_jsonb(pg_temp.ref('sale/catering2')), (SELECT to_jsonb(sale_document$::uuid) FROM unnest(trace)
        WHERE source$ = 'Return' AND document$::uuid = pg_temp.ref('customer_return/short')));
END $coverage$;

-- 4. Clear and refill. Only an unchanged sample can be cleared, so this runs before any edit.
DO $refill$
DECLARE ctx a_ctx := pg_temp.ctx(); req rest_setup; res a_result; progress rest_setup;
BEGIN
    req.action$ := 'clear'; res.failed := false;
    CALL event_rest_load(ctx, req, res, progress);
    IF res.failed THEN RAISE EXCEPTION 'Clear failed: %', res.msg; END IF;
    PERFORM pg_temp.check('refill.cleared', '[0, 0, 0]', jsonb_build_array(
        (SELECT count(*) FROM rest_sales WHERE active$), (SELECT count(*) FROM rest_stock_cost WHERE active$),
        (SELECT count(*) FROM rest_output)));
    req.action$ := 'fill'; res := NULL; res.failed := false;
    CALL event_rest_load(pg_temp.ctx(), req, res, progress);
    IF res.failed THEN RAISE EXCEPTION 'Refill failed: %', res.msg; END IF;
    PERFORM pg_temp.control_figures('refill.');
END $refill$;

-- 5. Posting again, cancelling an output, two partial outputs, and SYN-03 links across two shifts & two departments.
DO $outputs$
DECLARE
    o rest_output; p rest_output; full_output rest_output; sh rest_shift; sh2 rest_shift;
    before jsonb; half jsonb; whole numeric; first uuid; second uuid;
    trace rest_report_node[];
BEGIN
    before := pg_temp.movements('output/bar2');
    SELECT * INTO STRICT o FROM rest_output WHERE ref$ = pg_temp.ref('output/bar2');
    o := pg_temp.save(o, 'Post the output again');
    PERFORM pg_temp.check('repost.output.movements', before, pg_temp.movements('output/bar2'));
    before := pg_temp.movements('shift/bar2');
    SELECT * INTO STRICT sh FROM rest_shift WHERE ref$ = pg_temp.ref('shift/bar2');
    sh := pg_temp.save(sh, 'Post the shift again');
    PERFORM pg_temp.check('repost.shift.movements', before, pg_temp.movements('shift/bar2'));
    PERFORM pg_temp.check('repost.cost', pg_temp.expected('december.cost'), to_jsonb((pg_temp.totals()).cost$));

    -- Later documents used the same lots, so the December output keeps its history.
    SELECT * INTO STRICT o FROM rest_output WHERE ref$ = pg_temp.ref('output/bar2');
    o.posted$ := false;
    PERFORM pg_temp.limit_check('history.protected', pg_temp.refusal(o), 'Cancel dependent document first');

    -- A new shift sells six more cups. Before its output, the sale has revenue and no cost (6 of 12 across two shifts).
    SELECT * INTO STRICT sh FROM rest_shift WHERE ref$ = pg_temp.ref('shift/bar2');
    sh := jsonb_populate_record(sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2026-12-27 13:00'));
    sh := pg_temp.save(sh, 'Post a second flat white shift');
    PERFORM pg_temp.check('unposted.coverage', '[6, 0]', pg_temp.coverage_of(sh.ref$, 'sku/112'));
    PERFORM pg_temp.check('twoShifts.halfCosted', '[12, 6]', (SELECT jsonb_build_array(sum(required$), sum(costed$))
        FROM pg_temp.report('cost_trace$') WHERE source$ = 'Shift' AND sku$::uuid = pg_temp.ref('sku/112')));

    -- One output for all six cups, posted twice and then cancelled.
    SELECT * INTO STRICT o FROM rest_output WHERE ref$ = pg_temp.ref('output/bar2');
    full_output := jsonb_populate_record(o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$,
        'date$', timestamp '2026-12-27 13:05'));
    full_output := pg_temp.save(full_output, 'Post one output for the new shift');
    whole := pg_temp.output_cost(full_output.ref$);
    PERFORM pg_temp.check('full.coverage', '[6, 6]', pg_temp.coverage_of(sh.ref$, 'sku/112'));
    before := pg_temp.movements_of(full_output.ref$);
    SELECT * INTO STRICT full_output FROM rest_output WHERE ref$ = full_output.ref$;
    full_output := pg_temp.save(full_output, 'Post the new output again');
    PERFORM pg_temp.check('full.repost', before || to_jsonb(whole), pg_temp.movements_of(full_output.ref$) || to_jsonb(pg_temp.output_cost(full_output.ref$)));
    full_output.posted$ := false;
    full_output := pg_temp.save(full_output, 'Cancel the new output');
    PERFORM pg_temp.check('cancelled.movements', '[0, 0]', pg_temp.movements_of(full_output.ref$));
    PERFORM pg_temp.check('cancelled.coverage', '[6, 0]', pg_temp.coverage_of(sh.ref$, 'sku/112'));

    -- Issue three cups, then the other three. Each 3-cup output rounds coffee ($0.65), milk ($0.54) and water ($0.00) to $1.19 ($2.38 total; the $0.01 water remainder stays in stock balance).
    half := (SELECT jsonb_agg(jsonb_set(i, '{part$,quantity$}', to_jsonb((i#>>'{part$,quantity$}')::numeric / 2)))
             FROM jsonb_array_elements(to_jsonb(o)->'inputs$') i);
    p := jsonb_populate_record(o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$,
        'date$', timestamp '2026-12-27 13:06', 'inputs$', half, 'outputs$', jsonb_set(to_jsonb(o)->'outputs$', '{0,quantity$}', '3')));
    p := pg_temp.save(p, 'Post the first partial output');
    first := p.ref$;
    PERFORM pg_temp.check('partial.first.coverage', '[6, 3]', pg_temp.coverage_of(sh.ref$, 'sku/112'));
    PERFORM pg_temp.check('partial.first.cost', '1.19', to_jsonb(pg_temp.output_cost(first)));
    p := jsonb_populate_record(p, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2026-12-27 13:07'));
    p := pg_temp.save(p, 'Post the second partial output');
    second := p.ref$;
    PERFORM pg_temp.check('partial.total.coverage', '[6, 6]', pg_temp.coverage_of(sh.ref$, 'sku/112'));
    PERFORM pg_temp.check('partial.total.cost', '2.38', to_jsonb(pg_temp.output_cost(first, second)));
    -- Both partial outputs link to sh.ref$ only, leaving shift/bar2 linked solely to output/bar2.
    trace := ARRAY(SELECT n FROM pg_temp.report('cost_trace$') n);
    PERFORM pg_temp.check('links.shift1.outputs', '1', to_jsonb((SELECT count(*) FROM unnest(trace)
        WHERE source$ = 'Output' AND sale_document$::uuid = pg_temp.ref('shift/bar2'))));
    PERFORM pg_temp.check('links.shift2.outputs', '2', to_jsonb((SELECT count(*) FROM unnest(trace)
        WHERE source$ = 'Output' AND sale_document$::uuid = sh.ref$)));
    -- A third output would exceed the cups sold.
    p := jsonb_populate_record(p, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2026-12-27 13:08'));
    PERFORM pg_temp.limit_check('partial.limit', pg_temp.refusal(p), 'Output exceeds sold quantity');

    -- Midnight crossing: shift at 23:50 on Dec 28, output at 00:05 on Dec 29.
    SELECT * INTO STRICT sh2 FROM rest_shift WHERE ref$ = pg_temp.ref('shift/bar2');
    sh2 := jsonb_populate_record(sh2, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2026-12-28 23:50'));
    sh2 := pg_temp.save(sh2, 'Post a late-night shift');
    p := jsonb_populate_record(o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh2.ref$,
        'date$', timestamp '2026-12-29 00:05'));
    p := pg_temp.save(p, 'Post an after-midnight output');
    -- Report for Dec 28 alone: period costed = 0 (provisional), linked costed = 6 with linked cost = output cost.
    PERFORM pg_temp.check('midnight.dec28.period', '[6, 0, 6]', (SELECT jsonb_build_array(required$, costed$, linked_costed$)
        FROM pg_temp.report_range('cost_trace$', timestamp '2026-12-28 00:00:00', timestamp '2026-12-28 23:59:59')
        WHERE source$ = 'Shift' AND document$::uuid = sh2.ref$));
    PERFORM pg_temp.check('midnight.dec28.linkedCost', to_jsonb(pg_temp.output_cost(p.ref$)), (SELECT to_jsonb(linked_cost$)
        FROM pg_temp.report_range('cost_trace$', timestamp '2026-12-28 00:00:00', timestamp '2026-12-28 23:59:59')
        WHERE source$ = 'Shift' AND document$::uuid = sh2.ref$));
    -- Report for Dec 28-29 together: period costed = 6.
    PERFORM pg_temp.check('midnight.bothDays.period', '[6, 6]', pg_temp.coverage_of(sh2.ref$, 'sku/112',
        timestamp '2026-12-28 00:00:00', timestamp '2026-12-29 23:59:59'));
END $outputs$;

-- 6. A return after the output reduces sales. The cost already consumed stays (7 of 7 costed).
DO $late_return$
DECLARE r rest_customer_return; sale rest_sale; line jsonb; before_sales numeric;
BEGIN
    before_sales := (pg_temp.totals()).revenue$;
    SELECT * INTO STRICT r FROM rest_customer_return WHERE ref$ = pg_temp.ref('customer_return/short');
    SELECT * INTO STRICT sale FROM rest_sale WHERE ref$ = pg_temp.ref('sale/catering3');
    line := (to_jsonb(r)->'goods$'->0) || jsonb_build_object('stock_sku$', sale.goods$[1].stock_sku$, 'uom$', sale.goods$[1].uom$,
        'net_price$', 16, 'gross_price$', 16, 'net_total$', 16, 'gross_total$', 16, 'line_key$', gen_random_uuid());
    r := jsonb_populate_record(r, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'sale$', sale.ref$, 'partner$', sale.partner$,
        'date$', timestamp '2026-12-03 13:30', 'total$', 16, 'goods$', jsonb_build_array(line), 'comment$', 'Late refund'));
    r := pg_temp.save(r, 'Post a return after the output');
    PERFORM pg_temp.check('lateReturn.sales', to_jsonb(before_sales - 16), to_jsonb((pg_temp.totals()).revenue$));
    PERFORM pg_temp.check('lateReturn.cost', to_jsonb(pg_temp.output_cost(VARIADIC ARRAY(SELECT ref$ FROM rest_output))),
        to_jsonb((pg_temp.totals()).cost$));
    PERFORM pg_temp.check('lateReturn.coverage', '[7, 7]', pg_temp.coverage('sale/catering3', 'sku/108'));
END $late_return$;

-- 7. Services require no output, and a zero-cost output still counts as fully costed by quantity.
DO $service_and_zero$
DECLARE
    sale rest_sale; srv_line jsonb;
    zero_sale rest_sale; zero_out rest_output;
    water_sku uuid := pg_temp.ref('sku/water');
    water_uom uuid := pg_temp.ref('uom/water');
BEGIN
    SELECT * INTO STRICT sale FROM rest_sale WHERE ref$ = pg_temp.ref('sale/catering3');
    srv_line := (to_jsonb(sale)->'goods$'->0) || jsonb_build_object('stock_sku$', pg_temp.ref('sku/catering'), 'uom$', pg_temp.ref('uom/catering'),
        'quantity$', 1, 'net_price$', 50, 'gross_price$', 50, 'net_total$', 50, 'gross_total$', 50, 'line_key$', gen_random_uuid());
    sale := jsonb_populate_record(sale, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2026-12-29 10:00',
        'total$', 50, 'payable$', 50, 'goods$', jsonb_build_array(srv_line)));
    sale := pg_temp.save(sale, 'Post a service sale');
    PERFORM pg_temp.check('service.coverage', '[0, 0]', pg_temp.coverage_of(sale.ref$, 'sku/catering'));

    -- Sell 0.1 kg of filtered drinking water ($0.03/kg -> rounds to $0.00 cost). Quantity coverage must be [0.1, 0.1].
    SELECT * INTO STRICT zero_sale FROM rest_sale WHERE ref$ = pg_temp.ref('sale/catering3');
    srv_line := (to_jsonb(zero_sale)->'goods$'->0) || jsonb_build_object('stock_sku$', water_sku, 'uom$', water_uom,
        'quantity$', 0.1, 'net_price$', 1, 'gross_price$', 1, 'net_total$', 0.1, 'gross_total$', 0.1, 'line_key$', gen_random_uuid());
    zero_sale := jsonb_populate_record(zero_sale, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2026-12-29 11:10',
        'total$', 0.1, 'payable$', 0.1, 'goods$', jsonb_build_array(srv_line)));
    zero_sale := pg_temp.save(zero_sale, 'Post a sale of a zero-cost portion');
    PERFORM pg_temp.check('zeroCost.beforeOutput', '[0.1, 0]', pg_temp.coverage_of(zero_sale.ref$, 'sku/water'));

    SELECT * INTO STRICT zero_out FROM rest_output WHERE ref$ = pg_temp.ref('output/kitchen2');
    zero_out := jsonb_populate_record(zero_out, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0,
        'date$', timestamp '2026-12-29 11:15', 'sale$', zero_sale.ref$, 'department$', zero_sale.department$,
        'outputs$', jsonb_build_array(jsonb_build_object('sku$', water_sku, 'uom$', water_uom, 'quantity$', 0.1,
            'line_key$', gen_random_uuid(), 'inputs$', jsonb_build_array(jsonb_build_object(
                'warehouse$', zero_sale.warehouse$, 'line_key$', gen_random_uuid(),
                'part$', jsonb_build_object('sku$', water_sku, 'uom$', water_uom, 'quantity$', 0.1)))))));
    zero_out := pg_temp.save(zero_out, 'Post a zero-cost output');
    PERFORM pg_temp.check('zeroCost.afterOutput', '[0.1, 0.1]', pg_temp.coverage_of(zero_sale.ref$, 'sku/water'));
    PERFORM pg_temp.check('zeroCost.amount', '0', to_jsonb(pg_temp.output_cost(zero_out.ref$)));
END $service_and_zero$;

-- 8. Cross-department output on a shift keeps department coverage honest and enterprise coverage complete (SYN-R05, SYN-R06).
DO $cross_dept$
DECLARE
    sh rest_shift; o rest_output; c numeric;
    bar_row rest_report_node; ent_row rest_report_node; branch_row rest_report_node;
BEGIN
    SELECT * INTO STRICT sh FROM rest_shift WHERE ref$ = pg_temp.ref('shift/bar2');
    sh := jsonb_populate_record(sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2026-12-30 13:00'));
    sh := pg_temp.save(sh, 'Post a bar shift for cross-department test');
    SELECT * INTO STRICT o FROM rest_output WHERE ref$ = pg_temp.ref('output/bar2');
    -- Output posted under Hot kitchen while the shift sold in Espresso bar on the same day.
    o := jsonb_populate_record(o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$,
        'department$', pg_temp.ref('department/kitchen'), 'date$', timestamp '2026-12-30 13:05'));
    o := pg_temp.save(o, 'Post a cross-department output');
    c := pg_temp.output_cost(o.ref$);
    SELECT * INTO STRICT bar_row FROM pg_temp.report_range('profit$', timestamp '2026-12-30 00:00:00', timestamp '2026-12-30 23:59:59')
        WHERE depth$ = 3 AND department$::uuid = pg_temp.ref('department/bar') AND sku$::uuid = pg_temp.ref('sku/112');
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2026-12-30 00:00:00', timestamp '2026-12-30 23:59:59')
        WHERE depth$ = 1;
    SELECT * INTO STRICT branch_row FROM pg_temp.report_range('cost_trace$', timestamp '2026-12-30 00:00:00', timestamp '2026-12-30 23:59:59')
        WHERE source$ = 'Branch';
    PERFORM pg_temp.check('crossDept.barCoverage', '[6, 0, 6, 6, 0, 0, 6]',
        jsonb_build_array(bar_row.required$, bar_row.costed$, bar_row.linked_required$, bar_row.linked_costed$,
            bar_row.open_qty$, bar_row.cross_period_costed$, bar_row.other_dept_costed$));
    PERFORM pg_temp.check('crossDept.barLinkedMoney', jsonb_build_array(28.5, c),
        jsonb_build_array(bar_row.linked_revenue$, bar_row.linked_cost$));
    PERFORM pg_temp.check('crossDept.enterpriseCoverage', '[6, 6, 6, 6, 0, 0, 0]',
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.linked_required$, ent_row.linked_costed$,
            ent_row.open_qty$, ent_row.cross_period_costed$, ent_row.other_dept_costed$));
    PERFORM pg_temp.check('crossDept.homeBranchMatchesEnterprise', '[6, 6, 0]',
        jsonb_build_array(branch_row.required$, branch_row.costed$, branch_row.open_qty$));
END $cross_dept$;

-- 9. Cross-period returns (SYN-R01): return before output, full return, return after output, and prior-period return inside Day 2.
DO $cross_period_returns$
DECLARE
    prep rest_preparation;
    s_before rest_sale; r_before rest_customer_return; o_before rest_output; c_before numeric;
    sh_d2 rest_shift; o_d2 rest_output; c_d2 numeric;
    s_full rest_sale; r_full rest_customer_return;
    s_after rest_sale; o_after rest_output; r_after rest_customer_return; c_after numeric;
    ent_row rest_report_node; sku_row rest_report_node;
    sy uuid := pg_temp.ref('sku/101');
BEGIN
    -- Prepare two fresh batches of 9 Syrniki each (18 total, $1.29 each -> 7 sold = $9.05).
    SELECT * INTO STRICT prep FROM rest_preparation WHERE ref$ = pg_temp.ref('preparation/lunch2');
    prep := jsonb_populate_record(prep, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-01 07:10'));
    prep := pg_temp.save(prep, 'Prepare Syrniki batch 1 for Jan 2027');
    prep := jsonb_populate_record(prep, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-01 07:20'));
    prep := pg_temp.save(prep, 'Prepare Syrniki batch 2 for Jan 2027');

    -- R01a: Jan 2 sale of 8 Syrniki ($52.00); Jan 3 return of 1 ($6.50) before Jan 3 output of 7 ($9.05).
    SELECT * INTO STRICT s_before FROM rest_sale WHERE ref$ = pg_temp.ref('sale/catering2');
    s_before := jsonb_populate_record(s_before, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-02 10:30'));
    s_before := pg_temp.save(s_before, 'Post Jan 2 Syrniki sale');
    SELECT * INTO STRICT r_before FROM rest_customer_return WHERE ref$ = pg_temp.ref('customer_return/short');
    r_before := jsonb_populate_record(r_before, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'sale$', s_before.ref$, 'date$', timestamp '2027-01-03 08:30'));
    r_before := pg_temp.save(r_before, 'Post Jan 3 return before output');
    SELECT * INTO STRICT o_before FROM rest_output WHERE ref$ = pg_temp.ref('output/kitchen2');
    o_before := jsonb_populate_record(o_before, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'sale$', s_before.ref$, 'date$', timestamp '2027-01-03 09:00'));
    o_before := pg_temp.save(o_before, 'Post Jan 3 output of 7 Syrniki');
    c_before := pg_temp.output_cost(o_before.ref$);

    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-02 00:00:00', timestamp '2027-01-02 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT sku_row FROM pg_temp.report_range('profit$', timestamp '2027-01-02 00:00:00', timestamp '2027-01-02 23:59:59') WHERE depth$ = 3 AND sku$::uuid = sy;
    PERFORM pg_temp.check('r01.beforeOut.entQty', '[8, 0, 7, 7, 0, 7]',
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.linked_required$, ent_row.linked_costed$, ent_row.open_qty$, ent_row.cross_period_costed$));
    PERFORM pg_temp.check('r01.beforeOut.entMoney', jsonb_build_array(52, 0, 45.5, c_before, 45.5 - c_before),
        jsonb_build_array(ent_row.revenue$, ent_row.cost$, ent_row.linked_revenue$, ent_row.linked_cost$, ent_row.linked_revenue$ - ent_row.linked_cost$));
    PERFORM pg_temp.check('r01.beforeOut.skuQty', '[8, 0, 7, 7, 0, 7]',
        jsonb_build_array(sku_row.required$, sku_row.costed$, sku_row.linked_required$, sku_row.linked_costed$, sku_row.open_qty$, sku_row.cross_period_costed$));
    PERFORM pg_temp.check('r01.beforeOut.skuLinkedProfit', to_jsonb(45.5 - c_before), to_jsonb(sku_row.linked_revenue$ - sku_row.linked_cost$));

    -- R01d: On Jan 3 itself, a new Flat white shift ($28.50) coexists with Jan 2's -$6.50 return.
    -- Period revenue on Jan 3 is $22.00, while linked_revenue$ for Jan 3's basis sales stays $28.50.
    SELECT * INTO STRICT sh_d2 FROM rest_shift WHERE ref$ = pg_temp.ref('shift/bar2');
    sh_d2 := jsonb_populate_record(sh_d2, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-03 13:00'));
    sh_d2 := pg_temp.save(sh_d2, 'Post Jan 3 Flat white shift');
    SELECT * INTO STRICT o_d2 FROM rest_output WHERE ref$ = pg_temp.ref('output/bar2');
    o_d2 := jsonb_populate_record(o_d2, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh_d2.ref$, 'date$', timestamp '2027-01-03 13:05'));
    o_d2 := pg_temp.save(o_d2, 'Post Jan 3 Flat white output');
    c_d2 := pg_temp.output_cost(o_d2.ref$);
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-03 00:00:00', timestamp '2027-01-03 23:59:59') WHERE depth$ = 1;
    PERFORM pg_temp.check('r01.priorReturnInDay2.periodRev', '22', to_jsonb(ent_row.revenue$));
    PERFORM pg_temp.check('r01.priorReturnInDay2.linkedBasis', jsonb_build_array(28.5, c_d2, 6, 6, 0),
        jsonb_build_array(ent_row.linked_revenue$, ent_row.linked_cost$, ent_row.required$, ent_row.costed$, ent_row.open_qty$));

    -- R01b: Full return (8 of 8) next day before any output. Day 1 keeps required$=8 while linked_required$=0 and open_qty$=0.
    SELECT * INTO STRICT s_full FROM rest_sale WHERE ref$ = pg_temp.ref('sale/catering2');
    s_full := jsonb_populate_record(s_full, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-04 10:30'));
    s_full := pg_temp.save(s_full, 'Post Jan 4 Syrniki sale for full return');
    SELECT * INTO STRICT r_full FROM rest_customer_return WHERE ref$ = pg_temp.ref('customer_return/short');
    r_full := jsonb_populate_record(r_full, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'sale$', s_full.ref$,
        'date$', timestamp '2027-01-05 08:30', 'total$', 52,
        'goods$', jsonb_set(jsonb_set(jsonb_set(to_jsonb(r_full)->'goods$', '{0,quantity$}', '8'), '{0,gross_total$}', '52'), '{0,net_total$}', '52')));
    r_full := pg_temp.save(r_full, 'Post Jan 5 full return of 8 Syrniki');
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-04 00:00:00', timestamp '2027-01-04 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT sku_row FROM pg_temp.report_range('profit$', timestamp '2027-01-04 00:00:00', timestamp '2027-01-04 23:59:59') WHERE depth$ = 3 AND sku$::uuid = sy;
    PERFORM pg_temp.check('r01.fullReturn.ent', '[8, 0, 0, 0, 0, 52, 0, 0]',
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.linked_required$, ent_row.linked_costed$, ent_row.open_qty$, ent_row.revenue$, ent_row.linked_revenue$, ent_row.linked_cost$));
    PERFORM pg_temp.check('r01.fullReturn.sku', '[8, 0, 0, 0, 0, 52, 0, 0]',
        jsonb_build_array(sku_row.required$, sku_row.costed$, sku_row.linked_required$, sku_row.linked_costed$, sku_row.open_qty$, sku_row.revenue$, sku_row.linked_revenue$, sku_row.linked_cost$));

    -- R01c: Return AFTER output across period boundary (Jan 6 sale 8; Jan 7 08:00 output 8; Jan 7 09:00 return 1).
    SELECT * INTO STRICT s_after FROM rest_sale WHERE ref$ = pg_temp.ref('sale/catering2');
    s_after := jsonb_populate_record(s_after, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-06 10:30'));
    s_after := pg_temp.save(s_after, 'Post Jan 6 Syrniki sale for return-after-output');
    SELECT * INTO STRICT o_after FROM rest_output WHERE ref$ = pg_temp.ref('output/kitchen2');
    o_after := jsonb_populate_record(o_after, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'sale$', s_after.ref$,
        'date$', timestamp '2027-01-07 08:00',
        'outputs$', jsonb_set(jsonb_set(to_jsonb(o_after)->'outputs$', '{0,quantity$}', '8'), '{0,inputs$,0,part$,quantity$}', '8')));
    o_after := pg_temp.save(o_after, 'Post Jan 7 output of 8 Syrniki');
    c_after := pg_temp.output_cost(o_after.ref$);
    SELECT * INTO STRICT r_after FROM rest_customer_return WHERE ref$ = pg_temp.ref('customer_return/short');
    r_after := jsonb_populate_record(r_after, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'sale$', s_after.ref$, 'date$', timestamp '2027-01-07 09:00'));
    r_after := pg_temp.save(r_after, 'Post Jan 7 return after output');
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-06 00:00:00', timestamp '2027-01-06 23:59:59') WHERE depth$ = 1;
    PERFORM pg_temp.check('r01.afterOut.ent', jsonb_build_array(8, 0, 8, 8, 0, 8, 45.5, c_after),
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.linked_required$, ent_row.linked_costed$, ent_row.open_qty$, ent_row.cross_period_costed$, ent_row.linked_revenue$, ent_row.linked_cost$));
END $cross_period_returns$;

-- 10. Combined after-midnight AND other-department output (SYN-R05).
DO $both_cross_and_midnight$
DECLARE
    sh rest_shift; o rest_output;
    ent_row rest_report_node; bar_row rest_report_node;
BEGIN
    SELECT * INTO STRICT sh FROM rest_shift WHERE ref$ = pg_temp.ref('shift/bar2');
    sh := jsonb_populate_record(sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-08 23:50'));
    sh := pg_temp.save(sh, 'Post Jan 8 late Bar shift');
    SELECT * INTO STRICT o FROM rest_output WHERE ref$ = pg_temp.ref('output/bar2');
    o := jsonb_populate_record(o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$,
        'department$', pg_temp.ref('department/kitchen'), 'date$', timestamp '2027-01-09 00:05'));
    o := pg_temp.save(o, 'Post Jan 9 after-midnight Kitchen output');
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-08 00:00:00', timestamp '2027-01-08 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT bar_row FROM pg_temp.report_range('profit$', timestamp '2027-01-08 00:00:00', timestamp '2027-01-08 23:59:59')
        WHERE depth$ = 3 AND department$::uuid = pg_temp.ref('department/bar') AND sku$::uuid = pg_temp.ref('sku/112');
    PERFORM pg_temp.check('r05.both.enterprise', '[6, 0, 6, 0, 6, 0]',
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.linked_costed$, ent_row.open_qty$, ent_row.cross_period_costed$, ent_row.other_dept_costed$));
    PERFORM pg_temp.check('r05.both.bar', '[6, 0, 6, 0, 6, 6]',
        jsonb_build_array(bar_row.required$, bar_row.costed$, bar_row.linked_costed$, bar_row.open_qty$, bar_row.cross_period_costed$, bar_row.other_dept_costed$));
END $both_cross_and_midnight$;

-- 11. Mixed-department shifts (3+3): shared output, two separate outputs, partial output, and empty department (SYN-R03).
DO $mixed_shifts$
DECLARE
    base_sh rest_shift; base_o rest_output;
    sh rest_shift; sh1 rest_shift; sh2 rest_shift; o rest_output; o2 rest_output;
    bar_id uuid := pg_temp.ref('department/bar');
    kit_id uuid := pg_temp.ref('department/kitchen');
    empty_dep uuid;
    ops_ab jsonb; ops_ae jsonb; half_inputs jsonb; third_inputs jsonb;
    ent_row rest_report_node; a_row rest_report_node; b_row rest_report_node; tr_row rest_report_node;
    c_shared numeric; c1 numeric; c2 numeric;
BEGIN
    SELECT ('00000000-0000-0000-0000-00000000' || right(id, 4))::uuid INTO STRICT empty_dep
    FROM a_type_map WHERE type_name = 'rest_department';
    SELECT * INTO STRICT base_sh FROM rest_shift WHERE ref$ = pg_temp.ref('shift/bar2');
    SELECT * INTO STRICT base_o FROM rest_output WHERE ref$ = pg_temp.ref('output/bar2');
    half_inputs := (SELECT jsonb_agg(jsonb_set(i, '{part$,quantity$}', to_jsonb((i#>>'{part$,quantity$}')::numeric / 2)))
        FROM jsonb_array_elements(to_jsonb(base_o)->'inputs$') i);
    third_inputs := (SELECT jsonb_agg(jsonb_set(i, '{part$,quantity$}', to_jsonb(round((i#>>'{part$,quantity$}')::numeric / 3, 6))))
        FROM jsonb_array_elements(to_jsonb(base_o)->'inputs$') i);

    -- Helper JSONB operations: first 3 cups in Bar, next 3 cups in Kitchen (or empty department).
    ops_ab := (SELECT jsonb_agg(
        CASE WHEN ord <= 3 THEN op
             ELSE jsonb_set(jsonb_set(op, '{department$}', to_jsonb(kit_id)), '{lines$,0,department$}', to_jsonb(kit_id)) END
        ORDER BY ord)
        FROM jsonb_array_elements(to_jsonb(base_sh)->'operations$') WITH ORDINALITY t(op, ord));
    ops_ae := (SELECT jsonb_agg(
        CASE WHEN ord <= 3 THEN op
             ELSE jsonb_set(jsonb_set(op, '{department$}', to_jsonb(empty_dep)), '{lines$,0,department$}', to_jsonb(empty_dep)) END
        ORDER BY ord)
        FROM jsonb_array_elements(to_jsonb(base_sh)->'operations$') WITH ORDINALITY t(op, ord));

    -- 11a: 3+3 (Bar + Kitchen) with ONE shared 6-cup output posted under Bar.
    sh := jsonb_populate_record(base_sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-10 13:00', 'operations$', ops_ab));
    sh := pg_temp.save(sh, 'Post mixed Bar+Kitchen shift (shared output)');
    o := jsonb_populate_record(base_o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$, 'department$', bar_id, 'date$', timestamp '2027-01-10 13:05'));
    o := pg_temp.save(o, 'Post shared 6-cup output under Bar');
    c_shared := pg_temp.output_cost(o.ref$);
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-10 00:00:00', timestamp '2027-01-10 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT a_row FROM pg_temp.report_range('profit$', timestamp '2027-01-10 00:00:00', timestamp '2027-01-10 23:59:59') WHERE depth$ = 3 AND department$::uuid = bar_id;
    SELECT * INTO STRICT b_row FROM pg_temp.report_range('profit$', timestamp '2027-01-10 00:00:00', timestamp '2027-01-10 23:59:59') WHERE depth$ = 3 AND department$::uuid = kit_id;
    PERFORM pg_temp.check('r03.shared.enterprise', jsonb_build_array(6, 6, 0, 0, c_shared),
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.open_qty$, ent_row.unallocated_cost$, ent_row.cost$));
    PERFORM pg_temp.check('r03.shared.barProvisional', jsonb_build_array(3, 0, 0, 6, 0, 0, c_shared),
        jsonb_build_array(a_row.required$, a_row.costed$, a_row.other_dept_costed$, a_row.shared_costed$, a_row.open_qty$, a_row.shared_open_qty$, a_row.unallocated_cost$));
    PERFORM pg_temp.check('r03.shared.kitchenProvisional', jsonb_build_array(3, 0, 0, 6, 0, 0, c_shared),
        jsonb_build_array(b_row.required$, b_row.costed$, b_row.other_dept_costed$, b_row.shared_costed$, b_row.open_qty$, b_row.shared_open_qty$, b_row.unallocated_cost$));

    -- 11b: 3+3 (Bar + Kitchen) with TWO separate 3-cup outputs (one in Bar, one in Kitchen).
    sh := jsonb_populate_record(base_sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-11 13:00', 'operations$', ops_ab));
    sh := pg_temp.save(sh, 'Post mixed Bar+Kitchen shift (separate outputs)');
    o := jsonb_populate_record(base_o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$, 'department$', bar_id,
        'date$', timestamp '2027-01-11 13:05', 'inputs$', half_inputs, 'outputs$', jsonb_set(to_jsonb(base_o)->'outputs$', '{0,quantity$}', '3')));
    o := pg_temp.save(o, 'Post Bar 3-cup output');
    c1 := pg_temp.output_cost(o.ref$);
    o2 := jsonb_populate_record(o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'department$', kit_id, 'date$', timestamp '2027-01-11 13:06'));
    o2 := pg_temp.save(o2, 'Post Kitchen 3-cup output');
    c2 := pg_temp.output_cost(o2.ref$);
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-11 00:00:00', timestamp '2027-01-11 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT a_row FROM pg_temp.report_range('profit$', timestamp '2027-01-11 00:00:00', timestamp '2027-01-11 23:59:59') WHERE depth$ = 3 AND department$::uuid = bar_id;
    SELECT * INTO STRICT b_row FROM pg_temp.report_range('profit$', timestamp '2027-01-11 00:00:00', timestamp '2027-01-11 23:59:59') WHERE depth$ = 3 AND department$::uuid = kit_id;
    PERFORM pg_temp.check('r03.separate.barClean', jsonb_build_array(3, 3, 0, 0, 0, c1),
        jsonb_build_array(a_row.required$, a_row.costed$, a_row.other_dept_costed$, a_row.shared_costed$, a_row.unallocated_cost$, a_row.linked_cost$));
    PERFORM pg_temp.check('r03.separate.kitchenClean', jsonb_build_array(3, 3, 0, 0, 0, c2),
        jsonb_build_array(b_row.required$, b_row.costed$, b_row.other_dept_costed$, b_row.shared_costed$, b_row.unallocated_cost$, b_row.linked_cost$));
    PERFORM pg_temp.check('r03.separate.exactSum', to_jsonb(ent_row.cost$), to_jsonb(a_row.linked_cost$ + b_row.linked_cost$));

    -- 11c: 3+3 (Bar + Kitchen) with ONE partial 3-cup output in Bar.
    sh := jsonb_populate_record(base_sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-12 13:00', 'operations$', ops_ab));
    sh := pg_temp.save(sh, 'Post mixed Bar+Kitchen shift (partial output)');
    o := jsonb_populate_record(base_o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$, 'department$', bar_id,
        'date$', timestamp '2027-01-12 13:05', 'inputs$', half_inputs, 'outputs$', jsonb_set(to_jsonb(base_o)->'outputs$', '{0,quantity$}', '3')));
    o := pg_temp.save(o, 'Post partial Bar 3-cup output');
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-12 00:00:00', timestamp '2027-01-12 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT a_row FROM pg_temp.report_range('profit$', timestamp '2027-01-12 00:00:00', timestamp '2027-01-12 23:59:59') WHERE depth$ = 3 AND department$::uuid = bar_id;
    SELECT * INTO STRICT b_row FROM pg_temp.report_range('profit$', timestamp '2027-01-12 00:00:00', timestamp '2027-01-12 23:59:59') WHERE depth$ = 3 AND department$::uuid = kit_id;
    PERFORM pg_temp.check('r03.partial.enterprise', '[6, 3, 3, 0]', jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.open_qty$, ent_row.unallocated_cost$));
    PERFORM pg_temp.check('r03.partial.barClosed', '[3, 3, 0, 0]', jsonb_build_array(a_row.required$, a_row.costed$, a_row.open_qty$, a_row.unallocated_cost$));
    PERFORM pg_temp.check('r03.partial.kitchenOpen', '[3, 0, 3, 0]', jsonb_build_array(b_row.required$, b_row.costed$, b_row.open_qty$, b_row.unallocated_cost$));

    -- 11d: 3+3 (Bar + Empty department) with ONE shared 6-cup output with empty department.
    sh := jsonb_populate_record(base_sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-13 13:00', 'operations$', ops_ae));
    sh := pg_temp.save(sh, 'Post mixed Bar+Empty shift');
    o := jsonb_populate_record(base_o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$, 'department$', empty_dep, 'date$', timestamp '2027-01-13 13:05'));
    o := pg_temp.save(o, 'Post shared 6-cup output with empty department');
    c_shared := pg_temp.output_cost(o.ref$);
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-13 00:00:00', timestamp '2027-01-13 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT a_row FROM pg_temp.report_range('profit$', timestamp '2027-01-13 00:00:00', timestamp '2027-01-13 23:59:59') WHERE depth$ = 3 AND department$::uuid = bar_id;
    SELECT * INTO STRICT b_row FROM pg_temp.report_range('profit$', timestamp '2027-01-13 00:00:00', timestamp '2027-01-13 23:59:59') WHERE depth$ = 3 AND department$::uuid = empty_dep;
    PERFORM pg_temp.check('r03.emptyMix.enterprise', jsonb_build_array(6, 6, 0, 0),
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.open_qty$, ent_row.unallocated_cost$));
    PERFORM pg_temp.check('r03.emptyMix.barProvisional', jsonb_build_array(3, 0, 0, 6, 0, 0, c_shared),
        jsonb_build_array(a_row.required$, a_row.costed$, a_row.other_dept_costed$, a_row.shared_costed$, a_row.open_qty$, a_row.shared_open_qty$, a_row.unallocated_cost$));
    PERFORM pg_temp.check('r03.emptyMix.emptyProvisional', jsonb_build_array(3, 0, 0, 6, 0, 0, c_shared),
        jsonb_build_array(b_row.required$, b_row.costed$, b_row.other_dept_costed$, b_row.shared_costed$, b_row.open_qty$, b_row.shared_open_qty$, b_row.unallocated_cost$));

    -- 11e (SYN-V01): Day 2 output in Bar must NOT alter Day 1 Bar coverage (stays 3 of 3), while shift open_qty drops 3 -> 0.
    sh := jsonb_populate_record(base_sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-14 13:00', 'operations$', ops_ab));
    sh := pg_temp.save(sh, 'Post Jan 14 mixed shift for SYN-V01');
    o := jsonb_populate_record(base_o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$, 'department$', bar_id,
        'date$', timestamp '2027-01-14 13:05', 'inputs$', half_inputs, 'outputs$', jsonb_set(to_jsonb(base_o)->'outputs$', '{0,quantity$}', '3')));
    o := pg_temp.save(o, 'Post Jan 14 Bar 3-cup output');
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-14 00:00:00', timestamp '2027-01-14 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT a_row FROM pg_temp.report_range('profit$', timestamp '2027-01-14 00:00:00', timestamp '2027-01-14 23:59:59') WHERE depth$ = 3 AND department$::uuid = bar_id;
    PERFORM pg_temp.check('v01.day1Before.bar', '[3, 3, 0, 0]', jsonb_build_array(a_row.required$, a_row.costed$, a_row.shared_costed$, a_row.unallocated_cost$));
    PERFORM pg_temp.check('v01.day1Before.entOpen', '3', to_jsonb(ent_row.open_qty$));
    -- Now add a second 3-cup output in Bar on the NEXT day (Jan 15).
    o2 := jsonb_populate_record(o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-15 09:00'));
    o2 := pg_temp.save(o2, 'Post Jan 15 Bar 3-cup output');
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-14 00:00:00', timestamp '2027-01-14 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT a_row FROM pg_temp.report_range('profit$', timestamp '2027-01-14 00:00:00', timestamp '2027-01-14 23:59:59') WHERE depth$ = 3 AND department$::uuid = bar_id;
    SELECT * INTO STRICT b_row FROM pg_temp.report_range('profit$', timestamp '2027-01-14 00:00:00', timestamp '2027-01-14 23:59:59') WHERE depth$ = 3 AND department$::uuid = kit_id;
    PERFORM pg_temp.check('v01.day1After.barUnchanged', '[3, 3, 0, 0, 0]',
        jsonb_build_array(a_row.required$, a_row.costed$, a_row.shared_costed$, a_row.unallocated_cost$, a_row.open_qty$));
    PERFORM pg_temp.check('v01.day1After.entClosed', '[6, 3, 6, 0, 3]',
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.linked_costed$, ent_row.open_qty$, ent_row.cross_period_costed$));
    PERFORM pg_temp.check('v01.day1After.kitchenCrossClosed', '[3, 0, 0, 3, 0, 3]',
        jsonb_build_array(b_row.required$, b_row.costed$, b_row.open_qty$, b_row.shared_costed$, b_row.shared_open_qty$, b_row.cross_period_costed$));

    -- 11f (SYN-V02a): 3+3 with 2 shared cups today in empty_dep -> Enterprise open=4, Bar & Kitchen show shared_costed=2, shared_open_qty=4, open_qty=0.
    sh := jsonb_populate_record(base_sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-16 13:00', 'operations$', ops_ab));
    sh := pg_temp.save(sh, 'Post Jan 16 mixed shift for SYN-V02a');
    o := jsonb_populate_record(base_o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$, 'department$', empty_dep,
        'date$', timestamp '2027-01-16 13:05',
        'inputs$', (SELECT jsonb_agg(jsonb_set(i, '{part$,quantity$}', to_jsonb(round((i#>>'{part$,quantity$}')::numeric / 3, 6))))
            FROM jsonb_array_elements(to_jsonb(base_o)->'inputs$') i),
        'outputs$', jsonb_set(to_jsonb(base_o)->'outputs$', '{0,quantity$}', '2')));
    o := pg_temp.save(o, 'Post Jan 16 2-cup shared output');
    c1 := pg_temp.output_cost(o.ref$);
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-16 00:00:00', timestamp '2027-01-16 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT a_row FROM pg_temp.report_range('profit$', timestamp '2027-01-16 00:00:00', timestamp '2027-01-16 23:59:59') WHERE depth$ = 3 AND department$::uuid = bar_id;
    SELECT * INTO STRICT b_row FROM pg_temp.report_range('profit$', timestamp '2027-01-16 00:00:00', timestamp '2027-01-16 23:59:59') WHERE depth$ = 3 AND department$::uuid = kit_id;
    PERFORM pg_temp.check('v02a.enterprise', jsonb_build_array(6, 2, 4, sh.ref$),
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.open_qty$, ent_row.sale_document$::uuid));
    PERFORM pg_temp.check('v02a.barSharedOpen', jsonb_build_array(3, 0, 0, 0, 2, 4, c1, sh.ref$),
        jsonb_build_array(a_row.required$, a_row.costed$, a_row.linked_costed$, a_row.open_qty$, a_row.shared_costed$, a_row.shared_open_qty$, a_row.unallocated_cost$, a_row.sale_document$::uuid));
    PERFORM pg_temp.check('v02a.kitchenSharedOpen', jsonb_build_array(3, 0, 0, 0, 2, 4, c1, sh.ref$),
        jsonb_build_array(b_row.required$, b_row.costed$, b_row.linked_costed$, b_row.open_qty$, b_row.shared_costed$, b_row.shared_open_qty$, b_row.unallocated_cost$, b_row.sale_document$::uuid));

    -- 11g (SYN-V02b): 3+3 on Jan 17 with 6 shared cups tomorrow (Jan 18) -> Jan 17 slice reports shared_costed=6, cross_period=6, shared_open_qty=0.
    sh := jsonb_populate_record(base_sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-17 23:50', 'operations$', ops_ab));
    sh := pg_temp.save(sh, 'Post Jan 17 mixed shift for SYN-V02b');
    o := jsonb_populate_record(base_o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$, 'department$', empty_dep,
        'date$', timestamp '2027-01-18 00:05'));
    o := pg_temp.save(o, 'Post Jan 18 6-cup shared output');
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-17 00:00:00', timestamp '2027-01-17 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT a_row FROM pg_temp.report_range('profit$', timestamp '2027-01-17 00:00:00', timestamp '2027-01-17 23:59:59') WHERE depth$ = 3 AND department$::uuid = bar_id;
    PERFORM pg_temp.check('v02b.enterprise', '[6, 0, 6, 0, 6]',
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.linked_costed$, ent_row.open_qty$, ent_row.cross_period_costed$));
    PERFORM pg_temp.check('v02b.bar', '[3, 0, 0, 0, 6, 0, 6]',
        jsonb_build_array(a_row.required$, a_row.costed$, a_row.linked_costed$, a_row.open_qty$, a_row.shared_costed$, a_row.shared_open_qty$, a_row.cross_period_costed$));

    -- 11h (SYN-V04): 0.05 + 0.05 kg water with ONE 0.1 kg $0.00 output in Bar -> shared_costed=0.1, other_dept_costed=0, unallocated_cost=0.
    sh := jsonb_populate_record(base_sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-19 13:00',
        'revenue$', 1, 'total$', 1, 'payable$', 1, 'cash_received$', 1, 'cash_total$', 1, 'card_received$', 0, 'card_total$', 0,
        'operations$', jsonb_build_array(
            jsonb_set(jsonb_set(jsonb_set(jsonb_set((to_jsonb(base_sh)->'operations$'->0), '{department$}', to_jsonb(bar_id)),
                '{payment_types$,0,amount$}', '0.5'),
                '{lines$}', jsonb_build_array((to_jsonb(base_sh)->'operations$'->0->'lines$'->0) || jsonb_build_object(
                    'sku$', pg_temp.ref('sku/water'), 'uom$', pg_temp.ref('uom/water'),
                    'quantity$', 0.05, 'department$', bar_id, 'line_key$', gen_random_uuid(), 'gross_price$', 10, 'gross_total$', 0.5))),
                '{operation_number$}', '"W-1"'),
            jsonb_set(jsonb_set(jsonb_set(jsonb_set((to_jsonb(base_sh)->'operations$'->0), '{department$}', to_jsonb(kit_id)),
                '{payment_types$,0,amount$}', '0.5'),
                '{lines$}', jsonb_build_array((to_jsonb(base_sh)->'operations$'->0->'lines$'->0) || jsonb_build_object(
                    'sku$', pg_temp.ref('sku/water'), 'uom$', pg_temp.ref('uom/water'),
                    'quantity$', 0.05, 'department$', kit_id, 'line_key$', gen_random_uuid(), 'gross_price$', 10, 'gross_total$', 0.5))),
                '{operation_number$}', '"W-2"')
        )));
    sh := pg_temp.save(sh, 'Post Jan 19 mixed water shift for SYN-V04');
    o := jsonb_populate_record(base_o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$,
        'department$', bar_id, 'pooled$', false, 'date$', timestamp '2027-01-19 13:05', 'inputs$', '[]'::jsonb,
        'outputs$', jsonb_build_array(jsonb_build_object('sku$', pg_temp.ref('sku/water'), 'uom$', pg_temp.ref('uom/water'),
            'quantity$', 0.1, 'line_key$', gen_random_uuid(),
            'inputs$', jsonb_build_array(jsonb_build_object('warehouse$', sh.warehouse$, 'line_key$', gen_random_uuid(),
                'part$', jsonb_build_object('sku$', pg_temp.ref('sku/water'), 'uom$', pg_temp.ref('uom/water'), 'quantity$', 0.1)))))));
    o := pg_temp.save(o, 'Post Jan 19 $0.00 shared water output');
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-19 00:00:00', timestamp '2027-01-19 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT a_row FROM pg_temp.report_range('profit$', timestamp '2027-01-19 00:00:00', timestamp '2027-01-19 23:59:59') WHERE depth$ = 3 AND department$::uuid = bar_id;
    PERFORM pg_temp.check('v04.zeroShared.enterprise', '[0.1, 0.1, 0, 0]',
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.open_qty$, ent_row.cost$));
    PERFORM pg_temp.check('v04.zeroShared.barStatus', '[0.05, 0, 0, 0.1, 0, 0, 0]',
        jsonb_build_array(a_row.required$, a_row.costed$, a_row.other_dept_costed$, a_row.shared_costed$, a_row.open_qty$, a_row.shared_open_qty$, a_row.unallocated_cost$));

    -- 11i (SYN-C01): Day 1 3+3 shift + 2 shared cups today (empty_dep) + 3 Bar cups tomorrow ->
    -- Day 1 keeps costed=0 per dept, Bar retains 3 linked outside period, Kitchen shows 2 shared + 1 open.
    sh := jsonb_populate_record(base_sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-20 13:00', 'operations$', ops_ab));
    sh := pg_temp.save(sh, 'Post Jan 20 mixed shift for SYN-C01');
    o := jsonb_populate_record(base_o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$, 'department$', empty_dep,
        'date$', timestamp '2027-01-20 13:05', 'inputs$', third_inputs,
        'outputs$', jsonb_set(to_jsonb(base_o)->'outputs$', '{0,quantity$}', '2')));
    o := pg_temp.save(o, 'Post Jan 20 2-cup shared output for SYN-C01');
    c1 := pg_temp.output_cost(o.ref$);
    o2 := jsonb_populate_record(base_o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh.ref$, 'department$', bar_id,
        'date$', timestamp '2027-01-21 09:00', 'inputs$', half_inputs,
        'outputs$', jsonb_set(to_jsonb(base_o)->'outputs$', '{0,quantity$}', '3')));
    o2 := pg_temp.save(o2, 'Post Jan 21 3-cup Bar output for SYN-C01');
    c2 := pg_temp.output_cost(o2.ref$);
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-20 00:00:00', timestamp '2027-01-20 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT a_row FROM pg_temp.report_range('profit$', timestamp '2027-01-20 00:00:00', timestamp '2027-01-20 23:59:59') WHERE depth$ = 3 AND department$::uuid = bar_id;
    SELECT * INTO STRICT b_row FROM pg_temp.report_range('profit$', timestamp '2027-01-20 00:00:00', timestamp '2027-01-20 23:59:59') WHERE depth$ = 3 AND department$::uuid = kit_id;
    PERFORM pg_temp.check('c01.day1.enterprise', jsonb_build_array(6, 2, 5, 3, 1, c1 + c2, sh.ref$),
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.linked_costed$, ent_row.cross_period_costed$, ent_row.open_qty$, ent_row.linked_cost$, ent_row.sale_document$::uuid));
    PERFORM pg_temp.check('c01.day1.barCrossAttributed', jsonb_build_array(3, 0, 3, 3, 0, c2, 0, 0, 0, NULL::uuid),
        jsonb_build_array(a_row.required$, a_row.costed$, a_row.linked_costed$, a_row.cross_period_costed$, a_row.open_qty$, a_row.linked_cost$, a_row.shared_costed$, a_row.shared_open_qty$, a_row.unallocated_cost$, a_row.sale_document$::uuid));
    PERFORM pg_temp.check('c01.day1.kitchenSharedOnly', jsonb_build_array(3, 0, 0, 0, 0, 0, 2, 1, c1, sh.ref$),
        jsonb_build_array(b_row.required$, b_row.costed$, b_row.linked_costed$, b_row.cross_period_costed$, b_row.open_qty$, b_row.linked_cost$, b_row.shared_costed$, b_row.shared_open_qty$, b_row.unallocated_cost$, b_row.sale_document$::uuid));
    -- Control over both days (Jan 20-21): Bar is closed 3/3, Kitchen shows 2 shared + 1 open.
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-20 00:00:00', timestamp '2027-01-21 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT a_row FROM pg_temp.report_range('profit$', timestamp '2027-01-20 00:00:00', timestamp '2027-01-21 23:59:59') WHERE depth$ = 3 AND department$::uuid = bar_id;
    SELECT * INTO STRICT b_row FROM pg_temp.report_range('profit$', timestamp '2027-01-20 00:00:00', timestamp '2027-01-21 23:59:59') WHERE depth$ = 3 AND department$::uuid = kit_id;
    PERFORM pg_temp.check('c01.bothDays.enterprise', jsonb_build_array(6, 5, 5, 0, 1, c1 + c2),
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.linked_costed$, ent_row.cross_period_costed$, ent_row.open_qty$, ent_row.linked_cost$));
    PERFORM pg_temp.check('c01.bothDays.barClosed', jsonb_build_array(3, 3, 3, 0, c2, 0, 0, 0),
        jsonb_build_array(a_row.required$, a_row.costed$, a_row.linked_costed$, a_row.open_qty$, a_row.linked_cost$, a_row.shared_costed$, a_row.shared_open_qty$, a_row.unallocated_cost$));
    PERFORM pg_temp.check('c01.bothDays.kitchenShared', jsonb_build_array(3, 0, 0, 0, 2, 1, c1),
        jsonb_build_array(b_row.required$, b_row.costed$, b_row.linked_costed$, b_row.open_qty$, b_row.shared_costed$, b_row.shared_open_qty$, b_row.unallocated_cost$));

    -- 11j (SYN-C02): Two mixed 3+3 shifts in the same period, each with 2 shared cups ->
    -- summary totals 4 shared / 8 open across selected shifts while sale_document$ points to the first shift (open=4).
    sh1 := jsonb_populate_record(base_sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-22 11:00', 'operations$', ops_ab));
    sh1 := pg_temp.save(sh1, 'Post Jan 22 first mixed shift for SYN-C02');
    o := jsonb_populate_record(base_o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh1.ref$, 'department$', empty_dep,
        'date$', timestamp '2027-01-22 11:05', 'inputs$', third_inputs,
        'outputs$', jsonb_set(to_jsonb(base_o)->'outputs$', '{0,quantity$}', '2')));
    o := pg_temp.save(o, 'Post Jan 22 first 2-cup shared output for SYN-C02');
    c1 := pg_temp.output_cost(o.ref$);
    sh2 := jsonb_populate_record(base_sh, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'date$', timestamp '2027-01-22 15:00', 'operations$', ops_ab));
    sh2 := pg_temp.save(sh2, 'Post Jan 22 second mixed shift for SYN-C02');
    o2 := jsonb_populate_record(base_o, jsonb_build_object('ref$', NULL, 'code$', '', 'version$', 0, 'shift$', sh2.ref$, 'department$', empty_dep,
        'date$', timestamp '2027-01-22 15:05', 'inputs$', third_inputs,
        'outputs$', jsonb_set(to_jsonb(base_o)->'outputs$', '{0,quantity$}', '2')));
    o2 := pg_temp.save(o2, 'Post Jan 22 second 2-cup shared output for SYN-C02');
    c2 := pg_temp.output_cost(o2.ref$);
    SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-01-22 00:00:00', timestamp '2027-01-22 23:59:59') WHERE depth$ = 1;
    SELECT * INTO STRICT a_row FROM pg_temp.report_range('profit$', timestamp '2027-01-22 00:00:00', timestamp '2027-01-22 23:59:59') WHERE depth$ = 3 AND department$::uuid = bar_id;
    SELECT * INTO STRICT tr_row FROM pg_temp.report_range('cost_trace$', timestamp '2027-01-22 00:00:00', timestamp '2027-01-22 23:59:59')
        WHERE source$ = 'Shift' AND document$::uuid = sh1.ref$ AND department$::uuid = bar_id;
    PERFORM pg_temp.check('c02.twoShifts.enterprise', jsonb_build_array(12, 4, 8, sh1.ref$),
        jsonb_build_array(ent_row.required$, ent_row.costed$, ent_row.open_qty$, ent_row.sale_document$::uuid));
    PERFORM pg_temp.check('c02.twoShifts.barSummary', jsonb_build_array(6, 0, 0, 4, 8, c1 + c2, sh1.ref$),
        jsonb_build_array(a_row.required$, a_row.costed$, a_row.open_qty$, a_row.shared_costed$, a_row.shared_open_qty$, a_row.unallocated_cost$, a_row.sale_document$::uuid));
    PERFORM pg_temp.check('c02.twoShifts.firstDocOpen', '[2, 4]',
        jsonb_build_array(tr_row.shared_costed$, tr_row.shared_open_qty$));
END $mixed_shifts$;

-- 12. Open uncosted target scales past the 2,000-row full report limit (SYN-V05: 1,999, 2,000 and 2,001 shifts).
DO $large_open_shifts$
DECLARE
    tmpl_sh rest_shift; tmpl_s rest_sales;
    ids uuid[]; cnt int; lo int; hi int;
    ent_row rest_report_node; dept_row rest_report_node; sku_row rest_report_node;
    ctx a_ctx := pg_temp.ctx(); req rest_report_request; res a_result; answer rest_report_result;
BEGIN
    SELECT * INTO STRICT tmpl_sh FROM rest_shift WHERE ref$ = pg_temp.ref('shift/bar2');
    SELECT * INTO STRICT tmpl_s FROM rest_sales WHERE recorder$ = pg_temp.ref('shift/bar2') AND active$ LIMIT 1;
    ids := ARRAY(SELECT (substring(gen_random_uuid()::text, 1, 32) || right(tmpl_sh.ref$::text, 4))::uuid FROM generate_series(1, 2001));
    -- Insert 1,999 shifts first, then grow to 2,000 and 2,001 on 2027-02-01.
    FOR lo, hi IN VALUES (1, 1999), (2000, 2000), (2001, 2001) LOOP
        INSERT INTO rest_shift
        SELECT (jsonb_populate_record(tmpl_sh, jsonb_build_object('ref$', ids[g], 'code$', 'V05-' || g,
            'date$', timestamp '2027-02-01 10:00:00' + (g || ' seconds')::interval))).*
        FROM generate_series(lo, hi) g;
        INSERT INTO rest_sales
        SELECT (jsonb_populate_record(tmpl_s, jsonb_build_object('recorder$', ids[g], 'rn$', 1,
            'period$', timestamp '2027-02-01 10:00:00' + (g || ' seconds')::interval,
            'quantity$', 1, 'amount$', 4.75, 'cost$', 0))).*
        FROM generate_series(lo, hi) g;
        cnt := hi;
        SELECT * INTO STRICT ent_row FROM pg_temp.report_range('profit$', timestamp '2027-02-01 00:00:00', timestamp '2027-02-01 23:59:59') WHERE depth$ = 1;
        SELECT * INTO STRICT dept_row FROM pg_temp.report_range('profit$', timestamp '2027-02-01 00:00:00', timestamp '2027-02-01 23:59:59') WHERE depth$ = 2;
        SELECT * INTO STRICT sku_row FROM pg_temp.report_range('profit$', timestamp '2027-02-01 00:00:00', timestamp '2027-02-01 23:59:59') WHERE depth$ = 3;
        PERFORM pg_temp.check('v05.n' || cnt || '.openQty', to_jsonb(cnt), to_jsonb(ent_row.open_qty$));
        PERFORM pg_temp.check('v05.n' || cnt || '.targetsMatchFirst', jsonb_build_array(ids[1], ids[1], ids[1]),
            jsonb_build_array(ent_row.sale_document$::uuid, dept_row.sale_document$::uuid, sku_row.sale_document$::uuid));
    END LOOP;
    -- Verify the full cost_trace$ report keeps its 2,000-row limit on 2,001 shifts.
    req.since$ := timestamp '2027-02-01 00:00:00'; req.until$ := timestamp '2027-02-01 23:59:59';
    SELECT ref$ INTO STRICT req.variant$ FROM rest_report_variant WHERE predefined_name$ = 'cost_trace$';
    res.failed := false;
    BEGIN
        CALL event_rest_report(ctx, req, res, answer);
        PERFORM pg_temp.check('v05.costTraceLimitKept', 'true', to_jsonb(res.failed));
    EXCEPTION WHEN raise_exception THEN
        PERFORM pg_temp.check('v05.costTraceLimitKept', 'true', to_jsonb(SQLERRM LIKE '%2 000%' OR SQLERRM LIKE '%2,000%' OR SQLERRM LIKE '%2000%' OR SQLERRM LIKE '%Narrow%'));
    END;
    DELETE FROM rest_sales WHERE recorder$ = ANY(ids);
    DELETE FROM rest_shift WHERE ref$ = ANY(ids);
END $large_open_shifts$;

-- 13. A recipe change dated before posted outputs leaves their cost unchanged.
DO $recipe$
DECLARE recipe rest_recipe; refusal text;
BEGIN
    SELECT * INTO STRICT recipe FROM rest_recipe WHERE ref$ = pg_temp.ref('recipe/112');
    recipe := jsonb_populate_record(recipe, jsonb_build_object('ingredients$',
        jsonb_set(to_jsonb(recipe)->'ingredients$', '{2,quantity$}', '160')));
    refusal := pg_temp.refusal(recipe);
    INSERT INTO pg_temp.verify_result(name, expected, actual, ok)
    VALUES ('recipe.postedCost', pg_temp.expected('flatWhite.cost'),
        to_jsonb(pg_temp.output_cost(pg_temp.ref('output/bar2'))),
        pg_temp.output_cost(pg_temp.ref('output/bar2')) = (pg_temp.expected('flatWhite.cost'))::numeric);
END $recipe$;

-- Exercise the same typed object and register handlers as ordinary edits, outside setup load mode.
DO $write_contract$
DECLARE
    department rest_department;
    original_code text;
    actor a_ctx;
    access_request uuid := (SELECT (data->>'accessRequest')::uuid FROM pg_temp.verify_input);
    lot rest_series;
    rec rest_receipt;
    currency uuid;
    kind text;
    keys jsonb;
    saved jsonb;
    res a_result;
    refusal text;
BEGIN
    SELECT * INTO STRICT department FROM rest_department WHERE ref$ = pg_temp.ref('department/bar');
    department := jsonb_populate_record(department, '{"ref$":null,"version$":0,"code$":"","description$":"New department"}');
    department := pg_temp.save(department, 'Number department');
    PERFORM pg_temp.check('numbering.department', 'true', to_jsonb(department.code$ ~ '^QY[0-9]{7}$'));
    original_code := department.code$;
    department := pg_temp.save(department, 'Keep department number');
    PERFORM pg_temp.check('numbering.stable', to_jsonb(original_code), to_jsonb(department.code$));
    department.owner$ := pg_temp.ref('enterprise/market');
    department := pg_temp.save(department, 'Renumber department on owner change');
    PERFORM pg_temp.check('numbering.newOwner', 'true', to_jsonb(department.code$ ~ '^E2[0-9]{7}$'));

    SELECT * INTO STRICT lot FROM rest_series WHERE ref$ = pg_temp.ref('series/huila1');
    lot := jsonb_populate_record(lot, '{"ref$":null,"version$":0,"code$":0,"description$":"New lot"}');
    lot := pg_temp.save(lot, 'Number lot');
    PERFORM pg_temp.check('numbering.lot', 'true', to_jsonb(lot.code$ > 2));
    lot.owner$ := pg_temp.ref('sku/curd');
    lot := pg_temp.save(lot, 'Renumber lot on owner change');
    PERFORM pg_temp.check('numbering.newLotOwner', '1', to_jsonb(lot.code$));

    SELECT * INTO STRICT rec FROM rest_receipt WHERE ref$ = pg_temp.ref('receipt/AC-6012');
    currency := rec.currency$;
    rec.currency$ := NULL;
    rec := pg_temp.save(rec, 'Restore settlement currency on posting');
    PERFORM pg_temp.check('posting.receiptCurrency', to_jsonb(currency), to_jsonb(rec.currency$));

    SELECT id INTO STRICT kind FROM a_type_map WHERE type_name = 'rest_access_grant';
    SELECT jsonb_build_array(jsonb_build_object('1', access_group$, '3', permission$, '4', pg_temp.ref('enterprise/market')))
      INTO STRICT keys FROM rest_access_grant
     WHERE access_group$ = pg_temp.ref('access_group/reader') AND enterprise$ = pg_temp.ref('enterprise/quay');
    res.failed := false;
    actor := pg_temp.ctx('reader@example.invalid');
    actor.request_id := access_request;
    BEGIN
        CALL a_call_json_info_register(actor, res, kind, 'write', keys, '{}', saved);
        IF res.failed THEN refusal := res.msg::text; END IF;
    EXCEPTION WHEN raise_exception THEN
        refusal := SQLERRM;
    END;
    PERFORM pg_temp.limit_check('access.readerDenied', refusal, 'Administrator required');
    PERFORM pg_temp.check('access.deniedUnchanged', 'false', to_jsonb(EXISTS(SELECT FROM rest_access_grant
        WHERE access_group$ = pg_temp.ref('access_group/reader') AND enterprise$ = pg_temp.ref('enterprise/market'))));
    res.failed := false;
    actor := pg_temp.ctx();
    actor.request_id := access_request;
    CALL a_call_json_info_register(actor, res, kind, 'write', keys, '{}', saved);
    IF res.failed THEN RAISE EXCEPTION 'Grant access: %', res.msg; END IF;
    PERFORM pg_temp.check('access.grant', keys, saved);
    CALL a_call_json_info_register(actor, res, kind, 'delete', keys, '{}', saved);
    IF res.failed THEN RAISE EXCEPTION 'Revoke access: %', res.msg; END IF;
    PERFORM pg_temp.check('access.revoked', 'false', to_jsonb(EXISTS(SELECT FROM rest_access_grant
        WHERE access_group$ = pg_temp.ref('access_group/reader') AND enterprise$ = pg_temp.ref('enterprise/market'))));
END $write_contract$;

\t on
\pset format unaligned
SELECT 'VERIFY ' || coalesce(jsonb_agg(jsonb_build_object('name', name, 'expected', expected, 'actual', actual, 'ok', ok) ORDER BY seq), '[]'::jsonb)::text
FROM pg_temp.verify_result;
