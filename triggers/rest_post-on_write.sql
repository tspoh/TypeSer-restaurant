--<<MD
-- Trigger type: on_write
DROP PROCEDURE IF EXISTS event_rest_post CASCADE;
CREATE PROCEDURE event_rest_post(
    IN ctx a_ctx,
    INOUT result a_result,
    IN write_ctx a_on_write_ctx
) AS
--MD>>
$body$
DECLARE
    d jsonb; old_d jsonb; kind text; rec uuid:=write_ctx.ref;
    key text; previous_marker text:=current_setting('restaurant.posting',true);
    affected_partners uuid[]; affected_staff uuid[];
    accrued_days jsonb; dependent_code text;
    active_recipe_set rest_active_recipe[];
    advances_set rest_advances[];
    alcohol_movement_set rest_alcohol_movement[];
    currency_funds_set rest_currency_funds[];
    employee_set rest_employee[];
    employee_sales_set rest_employee_sales[];
    funds_set rest_funds[];
    inspection_history_set rest_inspection_history[];
    labor_norm_set rest_labor_norm[];
    menu_price_set rest_menu_price[];
    partner_balance_set rest_partner_balance[];
    payment_sales_set rest_payment_sales[];
    payroll_balance_set rest_payroll_balance[];
    sales_set rest_sales[];
    sales_cost_set rest_sales_cost[];
    series_cost_set rest_series_cost[];
    series_stock_set rest_series_stock[];
    sku_weight_set rest_sku_weight[];
    stock_cost_set rest_stock_cost[];
    supplier_price_set rest_supplier_price[];
    work_hours_set rest_work_hours[];
BEGIN
    IF result.failed THEN RETURN; END IF;
    SELECT type_name INTO STRICT kind FROM a_type_map WHERE id=write_ctx.type_id;
    EXECUTE format('SELECT to_jsonb(t) FROM %s t',write_ctx.stored_data_rel) INTO STRICT d;
    IF write_ctx.operation='update' THEN
        EXECUTE format('SELECT to_jsonb(t) FROM %s t',write_ctx.old_data_rel) INTO STRICT old_d;
    END IF;
    IF NOT (d->>'posted$')::boolean AND NOT coalesce((old_d->>'posted$')::boolean,false) THEN RETURN; END IF;
    -- Acquire both old and new scopes in the same order, before reading any balance.
    FOR key IN
        WITH versions(v) AS (VALUES (d),(old_d)), keys(k) AS (
            SELECT 'stock/'||coalesce(rest_id(line,'stock_sku$'),rest_id(line,'sku$'),rest_id(line->'part$','sku$'))
            FROM versions CROSS JOIN LATERAL rest_lines(v)
            UNION SELECT 'stock/'||rest_id(v,'sku$') FROM versions
            UNION SELECT 'document/'||rec
            UNION SELECT 'document/'||rest_id(v,f) FROM versions,unnest(ARRAY['sale$','shift$','inventory$','receipt$','basis$','transfer_from$','banquet$']) f
            UNION SELECT 'document/'||s.banquet$ FROM versions JOIN rest_sale s ON s.ref$=rest_id(v,'sale$')
                WHERE kind='rest_output' AND rest_id(to_jsonb(s),'banquet$') IS NOT NULL
            UNION SELECT 'document/'||rest_id(line,'receipt$') FROM versions CROSS JOIN LATERAL rest_lines(v)
            UNION SELECT 'partner/'||rest_id(v,'partner$') FROM versions
            UNION SELECT 'partner/'||rest_id(l,f) FROM versions,unnest(ARRAY['partners$','operations$','partner_balances$','accruals$']) t,
                LATERAL rest_rows(v,t) l,unnest(ARRAY['partner$','supplier$','founder$']) f
            UNION SELECT 'staff/'||rest_id(l,f) FROM versions,unnest(ARRAY['operations$','days$','employees$','payroll$']) t,
                LATERAL rest_rows(v,t) l,unnest(ARRAY['employee$','payee$','person$']) f
            UNION SELECT 'document/'||rest_id(l,'settlement_document$') FROM versions, LATERAL rest_rows(v,'payment_details$') l
            UNION SELECT 'recipe/graph' WHERE kind='rest_recipe'
            UNION SELECT 'cash/'||rest_id(v,f) FROM versions,unnest(ARRAY['cash_location$','offset_location$']) f
            UNION SELECT 'staff/'||rest_id(e,'person$') FROM versions CROSS JOIN LATERAL rest_rows(v,'employees$') e
            UNION SELECT 'staff/'||rest_id(e,'employee$') FROM versions CROSS JOIN LATERAL rest_rows(v,'payroll$') e
            UNION SELECT 'document/'||rest_id(v,'payment$') FROM versions
            UNION SELECT 'document/'||rest_id(p,'payment_document$') FROM versions, LATERAL rest_rows(v,'payments$') p
        ) SELECT k FROM keys WHERE k IS NOT NULL ORDER BY k
    LOOP PERFORM rest_lock(key); END LOOP;
    CREATE TEMP TABLE IF NOT EXISTS rest_entries_work(target text, data jsonb) ON COMMIT DROP;
    TRUNCATE pg_temp.rest_entries_work;
    IF (d->>'posted$')::boolean THEN
        IF kind='rest_output' THEN PERFORM rest_output_limit(d); END IF;
        IF kind='rest_write_off' AND rest_id(d,'banquet$') IS NOT NULL THEN
            PERFORM rest_require_banquet(rest_id(d,'banquet$'),d);
            IF rest_id(d,'inventory$') IS NOT NULL OR rest_id(d,'receipt$') IS NOT NULL THEN
                PERFORM a_raise_error('Banquet: use a single write-off basis');
            END IF;
        END IF;
        -- Repeat after taking the source locks. Posting alone requires chronology and posted status.
        IF kind IN ('rest_transfer','rest_supplier_return') THEN PERFORM rest_check_receipts(kind,d); END IF;
        IF kind='rest_transfer' AND rest_id(d,'receipt$') IS NOT NULL THEN
            PERFORM rest_require_basis(rest_id(d,'receipt$'),d);
        END IF;
        IF d ? 'allocations$' THEN PERFORM rest_stock(kind,d); END IF;
        IF kind IN ('rest_sale','rest_write_off','rest_output') THEN PERFORM rest_check_banquet_use(kind,d); END IF;
        IF kind IN ('rest_receipt','rest_supplier_return') THEN
            PERFORM rest_supplier_debt(kind,d,old_d);
        ELSE
            PERFORM rest_business(kind,d);
        END IF;
    END IF;
    IF (old_d->>'posted$')::boolean AND (d->>'posted$')::boolean THEN
        IF kind IN ('rest_receipt','rest_supplier_return') THEN
            -- Compare the prior effective currency, even for a pre-existing blank header.
            IF rest_id(old_d,'currency$') IS NULL THEN
                old_d:=jsonb_set(old_d,'{currency$}',to_jsonb(rest_recorded_currency(old_d)));
            END IF;
            PERFORM rest_check_supplier_repost(kind,d,old_d);
        END IF;
        IF (d-ARRAY['version$','comment$','editor$']) IS DISTINCT FROM (old_d-ARRAY['version$','comment$','editor$']) THEN
            PERFORM rest_referenced(kind,rec);
        END IF;
    END IF;
    IF d ? 'allocations$' THEN PERFORM rest_check_history(d,old_d);
    ELSIF NOT (d->>'posted$')::boolean THEN PERFORM rest_referenced(kind,rec); END IF;
    IF kind='rest_menu' THEN PERFORM rest_calendar('rest_menu_price',d,ARRAY['enterprise$','department$','sku$','vat_rate$']);
    ELSIF kind='rest_recipe' THEN PERFORM rest_calendar('rest_active_recipe',d,ARRAY['sku$']);
    ELSIF kind='rest_supplier_prices' THEN PERFORM rest_calendar('rest_supplier_price',d,ARRAY['supplier$','supplier_sku$','supplier_unit$']);
    ELSIF kind='rest_timesheet' THEN PERFORM rest_calendar('rest_labor_norm',d,ARRAY['enterprise$','department$','employee$','position$']);
    ELSIF kind='rest_inspection' THEN PERFORM rest_calendar('rest_inspection_history',d,ARRAY['inspection$','employee$']);
    ELSIF kind IN ('rest_hiring','rest_dismissal') THEN PERFORM rest_calendar('rest_employee',d,ARRAY['enterprise$','employee$','position$']); END IF;
    SELECT ARRAY(SELECT partner$ FROM rest_partner_balance WHERE recorder$=rec
        UNION SELECT rest_id(data,'partner$') FROM pg_temp.rest_entries_work WHERE target='rest_partner_balance'
        UNION SELECT rest_id(d,'partner$') WHERE kind='rest_banquet' AND jsonb_array_length(d->'payments$')>0) INTO affected_partners;
    SELECT ARRAY(SELECT employee$ FROM rest_payroll_balance WHERE recorder$=rec
        UNION SELECT rest_id(data,'employee$') FROM pg_temp.rest_entries_work WHERE target='rest_payroll_balance') INTO affected_staff;
    PERFORM set_config('restaurant.posting',rec::text,true);
    IF kind IN ('rest_recipe') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_active_recipe,entry) FROM rest_entries('rest_active_recipe',d))
            INTO active_recipe_set;
        CALL a_call_save_register_set(ctx,result,rec,active_recipe_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_cash_in','rest_cash_out','rest_expense_report','rest_opening','rest_shift') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_advances,entry) FROM rest_entries('rest_advances',d))
            INTO advances_set;
        CALL a_call_save_register_set(ctx,result,rec,advances_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_customer_return','rest_disassembly','rest_inventory','rest_opening','rest_output','rest_preparation','rest_receipt','rest_sale','rest_supplier_return','rest_surplus','rest_write_off') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_alcohol_movement,entry) FROM rest_entries('rest_alcohol_movement',d))
            INTO alcohol_movement_set;
        CALL a_call_save_register_set(ctx,result,rec,alcohol_movement_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_cash_in','rest_cash_out','rest_opening') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_currency_funds,entry) FROM rest_entries('rest_currency_funds',d))
            INTO currency_funds_set;
        CALL a_call_save_register_set(ctx,result,rec,currency_funds_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_dismissal','rest_hiring') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_employee,entry) FROM rest_entries('rest_employee',d))
            INTO employee_set;
        -- The same staff locks serialize this comparison with payroll and timesheets.
        SELECT jsonb_agg(to_jsonb(x)) INTO accrued_days FROM rest_accrued_days(d,old_d) x;
        CALL a_call_save_register_set(ctx,result,rec,employee_set,'replace');
        IF result.failed THEN RETURN; END IF;
        IF accrued_days IS NOT NULL THEN
            SELECT lost.day->>'payroll_code' INTO dependent_code FROM (
                SELECT value AS day FROM jsonb_array_elements(accrued_days)
                EXCEPT SELECT to_jsonb(x) FROM rest_accrued_days(d,old_d) x
            ) lost ORDER BY 1 LIMIT 1;
            IF FOUND THEN PERFORM a_raise_error(format('Cancel payroll %s before changing employment, then repost payroll',dependent_code)); END IF;
        END IF;
    END IF;
    IF kind IN ('rest_sale','rest_shift') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_employee_sales,entry) FROM rest_entries('rest_employee_sales',d))
            INTO employee_sales_set;
        CALL a_call_save_register_set(ctx,result,rec,employee_sales_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_cash_in','rest_cash_out','rest_opening') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_funds,entry) FROM rest_entries('rest_funds',d))
            INTO funds_set;
        CALL a_call_save_register_set(ctx,result,rec,funds_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_inspection') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_inspection_history,entry) FROM rest_entries('rest_inspection_history',d))
            INTO inspection_history_set;
        CALL a_call_save_register_set(ctx,result,rec,inspection_history_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_timesheet') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_labor_norm,entry) FROM rest_entries('rest_labor_norm',d))
            INTO labor_norm_set;
        CALL a_call_save_register_set(ctx,result,rec,labor_norm_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_menu') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_menu_price,entry) FROM rest_entries('rest_menu_price',d))
            INTO menu_price_set;
        CALL a_call_save_register_set(ctx,result,rec,menu_price_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_cash_in','rest_cash_out','rest_customer_return','rest_dividends','rest_expense_report','rest_offset','rest_opening','rest_payroll','rest_receipt','rest_sale','rest_service_receipt','rest_shift','rest_supplier_return') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_partner_balance,entry) FROM rest_entries('rest_partner_balance',d))
            INTO partner_balance_set;
        CALL a_call_save_register_set(ctx,result,rec,partner_balance_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_shift') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_payment_sales,entry) FROM rest_entries('rest_payment_sales',d))
            INTO payment_sales_set;
        CALL a_call_save_register_set(ctx,result,rec,payment_sales_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_cash_out','rest_expense_report','rest_opening','rest_payroll','rest_write_off') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_payroll_balance,entry) FROM rest_entries('rest_payroll_balance',d))
            INTO payroll_balance_set;
        CALL a_call_save_register_set(ctx,result,rec,payroll_balance_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_customer_return','rest_sale','rest_shift') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_sales,entry) FROM rest_entries('rest_sales',d))
            INTO sales_set;
        CALL a_call_save_register_set(ctx,result,rec,sales_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_output') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_sales_cost,entry) FROM rest_entries('rest_sales_cost',d))
            INTO sales_cost_set;
        CALL a_call_save_register_set(ctx,result,rec,sales_cost_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_customer_return','rest_disassembly','rest_inventory','rest_opening','rest_output','rest_preparation','rest_receipt','rest_sale','rest_shift','rest_supplier_return','rest_surplus','rest_transfer','rest_write_off') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_series_cost,entry) FROM rest_entries('rest_series_cost',d))
            INTO series_cost_set;
        CALL a_call_save_register_set(ctx,result,rec,series_cost_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_customer_return','rest_disassembly','rest_inventory','rest_opening','rest_output','rest_preparation','rest_receipt','rest_sale','rest_shift','rest_supplier_return','rest_surplus','rest_transfer','rest_write_off') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_series_stock,entry) FROM rest_entries('rest_series_stock',d))
            INTO series_stock_set;
        CALL a_call_save_register_set(ctx,result,rec,series_stock_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_recipe') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_sku_weight,entry) FROM rest_entries('rest_sku_weight',d))
            INTO sku_weight_set;
        CALL a_call_save_register_set(ctx,result,rec,sku_weight_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_customer_return','rest_disassembly','rest_inventory','rest_opening','rest_output','rest_preparation','rest_receipt','rest_sale','rest_shift','rest_supplier_return','rest_surplus','rest_transfer','rest_write_off') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_stock_cost,entry) FROM rest_entries('rest_stock_cost',d))
            INTO stock_cost_set;
        CALL a_call_save_register_set(ctx,result,rec,stock_cost_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_supplier_prices') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_supplier_price,entry) FROM rest_entries('rest_supplier_price',d))
            INTO supplier_price_set;
        CALL a_call_save_register_set(ctx,result,rec,supplier_price_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF kind IN ('rest_timesheet') THEN
        SELECT ARRAY(SELECT jsonb_populate_record(NULL::rest_work_hours,entry) FROM rest_entries('rest_work_hours',d))
            INTO work_hours_set;
        CALL a_call_save_register_set(ctx,result,rec,work_hours_set,'replace');
        IF result.failed THEN RETURN; END IF;
    END IF;
    IF cardinality(affected_partners)>0 OR cardinality(affected_staff)>0 THEN
        PERFORM rest_check_limits(affected_partners,affected_staff); END IF;
    IF kind IN ('rest_hiring','rest_dismissal') THEN PERFORM rest_check_days(d,old_d); END IF;
    IF kind='rest_recipe' THEN PERFORM rest_recipe_history(d,old_d); END IF;
    IF kind='rest_customer_return' THEN
        PERFORM rest_return_values(rest_id(d,'sale$'));
        IF rest_id(old_d,'sale$') IS DISTINCT FROM rest_id(d,'sale$') THEN PERFORM rest_return_values(rest_id(old_d,'sale$')); END IF;
    END IF;
    PERFORM set_config('restaurant.posting',coalesce(previous_marker,''),true);
END;
$body$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION rest_emit(target text, data jsonb) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
    INSERT INTO pg_temp.rest_entries_work VALUES(target,jsonb_strip_nulls(data));
END;
$$;

CREATE OR REPLACE FUNCTION rest_entries(reg text,d jsonb) RETURNS TABLE(entry jsonb) LANGUAGE plpgsql AS $$
DECLARE defaults jsonb;
BEGIN
    -- Totals tables have non-null dimensions even for an empty union.
    SELECT jsonb_object_agg(field_name,CASE
        WHEN field_type_t_typ='f' THEN to_jsonb('00000000-0000-0000-0000-00000000'||right(field_type_id,4))
        WHEN field_type_t_typ='u' THEN to_jsonb('00000000-0000-0000-0000-00000000'||right((SELECT min(x) FROM a_type_map tm,unnest(tm.reference_type_ids) x WHERE tm.id=field_type_id),4))
        WHEN field_type_typ='md_number' THEN to_jsonb(0)
        WHEN field_type_typ='md_boolean' THEN to_jsonb(false)
        WHEN field_type_name='sys_uuid' THEN to_jsonb('00000000-0000-0000-0000-000000000000'::text)
        WHEN field_type_typ='md_string' THEN to_jsonb(''::text) END)
        INTO defaults FROM a_type_field_map WHERE owner_name=reg;
    RETURN QUERY SELECT defaults||w.data||jsonb_build_object('period$',coalesce(w.data->>'period$',d->>'date$'),
        'active$',true,'recorder$',d->>'ref$','rn$',row_number() OVER (ORDER BY w.data))
    FROM pg_temp.rest_entries_work w WHERE w.target=reg ORDER BY w.data;
END;
$$;

-- Only the inputs used to build M13 matter here. Preserve repeated return lines
-- and ignore their presentation order, even for pooled settlements.
CREATE OR REPLACE FUNCTION rest_supplier_terms(kind text,d jsonb) RETURNS jsonb LANGUAGE sql IMMUTABLE AS $$
    SELECT jsonb_build_array(d->'date$',d->'enterprise$',d->'organization$',d->'partner$',d->'currency$',
        CASE WHEN kind='rest_receipt' THEN jsonb_build_array(d->'debt_item$',d->'total$')
             ELSE (SELECT jsonb_agg(jsonb_build_array(g->'receipt$',g->'gross_total$')
                        ORDER BY g->'receipt$',g->'gross_total$') FROM rest_rows(d,'goods$') g) END)
$$;

-- Compare both valuations under the posting locks, before replacing any register.
CREATE OR REPLACE FUNCTION rest_check_supplier_repost(kind text,d jsonb,old_d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE rec uuid:=rest_id(d,'ref$'); dependent rest_supplier_return; changed boolean; repriced boolean;
BEGIN
    WITH previous AS (
        SELECT enterprise$,organization$,partner_type$,partner$,basis$,item$,currency$,is_debit$,currency_amount$,amount$
        FROM rest_partner_balance WHERE recorder$=rec AND active$
    ), pending AS (
        SELECT enterprise$,organization$,partner_type$,partner$,basis$,item$,currency$,is_debit$,currency_amount$,amount$
        FROM rest_entries('rest_partner_balance',d) CROSS JOIN LATERAL jsonb_populate_record(NULL::rest_partner_balance,entry)
    ), removed AS (TABLE previous EXCEPT ALL TABLE pending),
       added AS (TABLE pending EXCEPT ALL TABLE previous)
    SELECT EXISTS(TABLE removed) OR EXISTS(TABLE added),
        -- A change in a different line cannot authorize repricing an unchanged amount.
        d->'date$'=old_d->'date$' AND EXISTS (
            SELECT FROM removed a JOIN added b USING(currency$,currency_amount$) WHERE a.amount$<>b.amount$)
    INTO changed,repriced;
    IF NOT changed THEN RETURN; END IF;
    IF kind='rest_receipt' THEN
        SELECT * INTO dependent FROM rest_supplier_return h WHERE h.posted$
            AND EXISTS (SELECT FROM unnest(h.goods$) g WHERE g.receipt$=rec)
            ORDER BY h.date$ DESC,h.ref$ DESC LIMIT 1;
        IF FOUND AND rest_doc_ref_allowed(a_current_user_ref(),dependent.ref$,false) THEN
            PERFORM a_raise_error(format('Receipt %s: settlement changes. Cancel supplier return %s first',d->>'code$',dependent.code$));
        END IF;
    END IF;
    IF repriced OR rest_supplier_terms(kind,d)=rest_supplier_terms(kind,old_d) THEN
        PERFORM a_raise_error(format('Document %s: settlement changes. Cancel posting before revaluation',d->>'code$'));
    END IF;
END;
$$;

CREATE OR REPLACE FUNCTION rest_check_history(d jsonb,old_d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE rec uuid:=rest_id(d,'ref$'); dep uuid;
BEGIN
    -- Replay old and new keys with the proposed replacement. A deficit must be
    -- fully covered by the very next positive movement at exactly its valuation.
    WITH proposed AS (
        SELECT enterprise$,warehouse$,sku$,period$,is_debit$,quantity$,cost$,rec AS recorder$
        FROM rest_entries('rest_stock_cost',d) CROSS JOIN LATERAL jsonb_populate_record(NULL::rest_stock_cost,entry)
    ), affected AS (
        SELECT enterprise$,warehouse$,sku$ FROM rest_stock_cost WHERE recorder$=rec
        UNION SELECT enterprise$,warehouse$,sku$ FROM proposed
    ), legs AS (
        SELECT enterprise$,warehouse$,sku$,period$,is_debit$,quantity$,cost$,recorder$ FROM rest_stock_cost
        JOIN affected USING(enterprise$,warehouse$,sku$) WHERE active$ AND recorder$<>rec
        UNION ALL TABLE proposed
    ), events AS (
        SELECT enterprise$,warehouse$,sku$,period$,recorder$,
            sum(CASE WHEN is_debit$ THEN quantity$ ELSE -quantity$ END) AS units,
            sum(CASE WHEN is_debit$ THEN cost$ ELSE -cost$ END) AS value
        FROM legs JOIN rest_sku s ON s.ref$=sku$ JOIN rest_series_mode m ON m.ref$=s.series_mode$
        WHERE m.predefined_name$='none$' GROUP BY enterprise$,warehouse$,sku$,period$,recorder$
    ), history AS (
        SELECT recorder$,sum(units) OVER w AS qty,sum(value) OVER w AS amount,
            lead(units) OVER w AS cover,lead(value) OVER w AS valuation
        FROM events WINDOW w AS (PARTITION BY enterprise$,warehouse$,sku$ ORDER BY period$,recorder$)
    )
    SELECT recorder$ INTO dep FROM history WHERE qty<0 AND
        (cover IS NULL OR cover< -qty OR valuation<=0 OR amount<>round(valuation*qty/nullif(cover,0),2)) LIMIT 1;
    IF dep IS NOT NULL THEN PERFORM a_raise_error('Deficit needs a covering receipt at the same cost'); END IF;
    -- A changed source affects later withdrawals even if the final quantity is positive.
    WITH previous AS (
        SELECT enterprise$,warehouse$,sku$,period$,is_debit$,quantity$,cost$ FROM rest_stock_cost WHERE recorder$=rec
    ), pending AS (
        SELECT enterprise$,warehouse$,sku$,period$,is_debit$,quantity$,cost$ FROM rest_entries('rest_stock_cost',d)
        CROSS JOIN LATERAL jsonb_populate_record(NULL::rest_stock_cost,entry)
    ), changed AS (
        (TABLE previous EXCEPT ALL TABLE pending) UNION ALL (TABLE pending EXCEPT ALL TABLE previous)
    )
    SELECT c.recorder$ INTO dep FROM changed a JOIN rest_stock_cost c USING(enterprise$,warehouse$,sku$)
    JOIN rest_sku s ON s.ref$=a.sku$ JOIN rest_series_mode mode ON mode.ref$=s.series_mode$
    WHERE c.active$ AND NOT c.is_debit$ AND c.recorder$<>rec AND (c.period$,c.recorder$)>(a.period$,rec)
      AND mode.predefined_name$<>'quantity_cost$' ORDER BY c.period$,c.recorder$ LIMIT 1;
    IF dep IS NULL THEN
        WITH prev AS (
            SELECT to_jsonb(r)-'rn$' x FROM rest_series_cost r WHERE recorder$=rec AND is_debit$
        ), pending AS (
            SELECT to_jsonb(r)-'rn$' x FROM rest_entries('rest_series_cost',d)
                CROSS JOIN LATERAL jsonb_populate_record(NULL::rest_series_cost,entry) r WHERE is_debit$
        )
        SELECT c.recorder$ INTO dep FROM (TABLE prev EXCEPT ALL TABLE pending) p
        JOIN rest_series_cost c ON c.source_document$=rec AND c.source_line$=rest_id(p.x,'line_key$')
            AND c.series$=rest_id(p.x,'series$') AND c.source_section$=rest_id(p.x,'section$')
        WHERE c.active$ AND NOT c.is_debit$ AND c.recorder$<>rec ORDER BY c.period$,c.recorder$ LIMIT 1;
    END IF;
    IF dep IS NULL THEN
        -- A backdated withdrawal changes the remaining quantity and rounding
        -- base of later expenses of exactly this source, even on another day.
        WITH prev AS (
            SELECT to_jsonb(r)-'rn$' x FROM rest_series_cost r WHERE recorder$=rec AND NOT is_debit$
        ), pending AS (
            SELECT to_jsonb(r)-'rn$' x FROM rest_entries('rest_series_cost',d)
                CROSS JOIN LATERAL jsonb_populate_record(NULL::rest_series_cost,entry) r WHERE NOT is_debit$
        ), changed AS (
            (TABLE prev EXCEPT ALL TABLE pending) UNION ALL (TABLE pending EXCEPT ALL TABLE prev)
        )
        SELECT c.recorder$ INTO dep FROM changed p JOIN rest_series_cost c
            ON c.source_document$=rest_id(p.x,'source_document$') AND c.source_line$=rest_id(p.x,'source_line$')
            AND c.series$=rest_id(p.x,'series$') AND c.source_section$=rest_id(p.x,'source_section$')
            AND c.warehouse$=rest_id(p.x,'warehouse$') AND c.enterprise$=rest_id(p.x,'enterprise$')
        WHERE c.active$ AND NOT c.is_debit$ AND c.recorder$<>rec AND (c.period$,c.recorder$)>((p.x->>'period$')::timestamp,rec)
        ORDER BY c.period$,c.recorder$ LIMIT 1;
    END IF;
    IF dep IS NOT NULL THEN
        PERFORM a_raise_error('Cancel dependent document first');
    END IF;
    IF (old_d->>'posted$')::boolean AND NOT (d->>'posted$')::boolean THEN PERFORM rest_referenced('Document',rec); END IF;
END;
$$;

-- Direct issue extends the original sales reversal. Value each returned part at
-- its position in the sale line, independently of the order in which it is reposted.
CREATE OR REPLACE FUNCTION rest_return_costs(sid uuid)
RETURNS TABLE(doc uuid,code text,row_id uuid,original uuid,lot uuid,units numeric,issued numeric,
    value_issued numeric,prior numeric,claimed numeric) LANGUAGE sql STABLE AS $$
    WITH stock AS (
        SELECT line_key$,sku$,sum(quantity$) qty,sum(cost$) amount FROM rest_stock_cost
        WHERE active$ AND NOT is_debit$ AND recorder$=sid GROUP BY line_key$,sku$
    ), lots AS (
        SELECT line_key$,sku$,series$,sum(quantity$) qty,
            sum(sum(quantity$)) OVER (PARTITION BY line_key$,sku$ ORDER BY series$) ending
        FROM rest_series_stock WHERE active$ AND NOT is_debit$ AND recorder$=sid
        GROUP BY line_key$,sku$,series$
    ), prices AS (
        SELECT line_key$,sku$,series$,sum(allocated_quantity$) qty,sum(cost$) amount
        FROM rest_series_cost WHERE active$ AND NOT is_debit$ AND recorder$=sid
        GROUP BY line_key$,sku$,series$
    ), parts AS (
        SELECT b.ref$,b.code$,b.date$,g.line_key$,g.stock_sku$,
            coalesce(rest_id(to_jsonb(g),'sale_line$'),a.source_line$) src,a.series$,
            sum(rest_qty(g.stock_sku$,coalesce(a.uom$,g.uom$),coalesce(a.quantity$,g.quantity$))) q
        FROM rest_customer_return b CROSS JOIN LATERAL unnest(b.goods$) g
        LEFT JOIN LATERAL unnest(b.allocations$) a ON a.line_key$=g.line_key$
        WHERE b.posted$ AND b.sale$=sid
        GROUP BY b.ref$,b.code$,b.date$,g.line_key$,g.stock_sku$,coalesce(rest_id(to_jsonb(g),'sale_line$'),a.source_line$),a.series$
    )
    SELECT p.ref$,p.code$::text,p.line_key$,p.src,p.series$,p.q,
        CASE m.predefined_name$ WHEN 'quantity_cost$' THEN c.qty WHEN 'quantity$' THEN l.qty ELSE t.qty END,
        CASE m.predefined_name$ WHEN 'quantity_cost$' THEN c.amount
          WHEN 'quantity$' THEN round(t.amount*l.ending/t.qty,2)-round(t.amount*(l.ending-l.qty)/t.qty,2)
          ELSE t.amount END,
        sum(p.q) OVER (key_ ORDER BY p.date$,p.ref$,p.line_key$)-p.q,sum(p.q) OVER key_
    FROM parts p JOIN rest_sku s ON s.ref$=p.stock_sku$ JOIN rest_series_mode m ON m.ref$=s.series_mode$
    LEFT JOIN stock t ON (t.line_key$,t.sku$)=(p.src,p.stock_sku$)
    LEFT JOIN lots l ON (l.line_key$,l.sku$,l.series$)=(p.src,p.stock_sku$,p.series$)
    LEFT JOIN prices c ON (c.line_key$,c.sku$,c.series$)=(p.src,p.stock_sku$,p.series$)
    WINDOW key_ AS (PARTITION BY p.src,p.series$)
$$;

-- A stock leg is always expressed in storage units. Positive and negative legs
-- of a transfer share a cost, but start different source histories.
CREATE OR REPLACE FUNCTION rest_stock(kind text,d jsonb) RETURNS void LANGUAGE plpgsql AS $$

#variable_conflict use_variable
DECLARE
    rec uuid:=rest_id(d,'ref$'); stamp timestamp:=(d->>'date$')::timestamp;
    ent uuid:=rest_id(d,'enterprise$'); src uuid:=rest_id(d,'source_warehouse$'); dst uuid:=rest_id(d,'destination_warehouse$');
    v record; l jsonb; part jsonb; lot jsonb; leg record; key uuid; sec uuid; product uuid; unit_id uuid;
    wh uuid; lot_id uuid; origin uuid; origin_line uuid; origin_section uuid; ref uuid;
    mode text; debit boolean; qty numeric; allocated numeric; q numeric; money numeric; part_cost numeric;
    available numeric; basis_cost numeric; used numeric; lot_available numeric; payload jsonb; origin_data jsonb;
    method text; returned numeric; basis jsonb; source_row jsonb; current_cost numeric;
BEGIN
    CREATE TEMP TABLE IF NOT EXISTS rest_flow(
        section uuid, line_id uuid, sku uuid, place uuid, unit_id uuid, series uuid,
        origin uuid, origin_line uuid, origin_section uuid, mode text, debit boolean,
        qty numeric, amount numeric, source jsonb
    ) ON COMMIT DROP;
    TRUNCATE pg_temp.rest_flow;
    FOR v IN SELECT * FROM rest_lines(d) ORDER BY section,line->>'line_key$' LOOP
        l:=v.line; part:=coalesce(nullif(l->'part$','null'::jsonb),l);
        key:=rest_id(l,'line_key$'); product:=coalesce(rest_id(part,'sku$'),rest_id(part,'stock_sku$'));
        SELECT s.ref$ INTO STRICT sec FROM rest_stock_section s WHERE predefined_name$=v.section;
        SELECT sm.predefined_name$,s.uom$ INTO STRICT mode,unit_id FROM rest_sku s JOIN rest_series_mode sm ON sm.ref$=s.series_mode$ WHERE s.ref$=product;
        wh:=coalesce(rest_id(l,'warehouse$'),CASE WHEN v.section='outputs$' THEN dst ELSE src END,rest_id(d,'warehouse$'));
        IF wh IS NULL THEN PERFORM a_raise_error(kind||': warehouse required'); END IF;
        IF kind IN ('rest_sale','rest_shift') THEN
            IF rest_id(l,'component_of$') IS NOT NULL THEN CONTINUE; END IF;
            SELECT predefined_name$ INTO method FROM rest_issue_method WHERE ref$=rest_id(l,'issue_method$');
            IF method IS NULL THEN
                SELECT CASE WHEN t.predefined_name$='bundle$' THEN 'production$'
                    WHEN t.predefined_name$='service$' THEN 'service$'
                    WHEN t.predefined_name$='intermediate$' THEN NULL ELSE 'direct$' END
                INTO method FROM rest_sku s JOIN rest_sku_type t ON t.ref$=s.sku_type$ WHERE s.ref$=product;
            END IF;
            IF method IS NULL THEN PERFORM a_raise_error(format('%s line %s: choose Direct issue or Through production',kind,key)); END IF;
            IF method<>'direct$' THEN
                IF EXISTS(SELECT FROM rest_rows(d,'allocations$') a WHERE rest_id(a,'line_key$')=key) THEN
                    PERFORM a_raise_error('Move ingredient allocations to production'); END IF;
                CONTINUE;
            END IF;
        END IF;
        IF kind='rest_receipt' AND (l->>'immediate_write_off$')::boolean THEN CONTINUE; END IF;
        IF kind='rest_output' AND v.section='outputs$' THEN CONTINUE; END IF;
        IF kind='rest_inventory' THEN
            IF NOT rest_counted_line(d,v.section,l) THEN CONTINUE; END IF;
            qty:=rest_qty(product,rest_id(part,'uom$'),(l->>'actual_quantity$')::numeric-(l->>'book_quantity$')::numeric);
            SELECT coalesce(sum(CASE WHEN is_debit$ THEN quantity$ ELSE -quantity$ END),0) INTO available
                FROM rest_stock_cost WHERE sku$=product AND warehouse$=wh AND enterprise$=ent AND active$
                AND recorder$<>rec AND (period$,recorder$)<(stamp,rec);
            IF available<>rest_qty(product,rest_id(part,'uom$'),(l->>'book_quantity$')::numeric) THEN
                PERFORM a_raise_error(format('Inventory %s line %s book quantity: expected %s',d->>'code$',key,available));
            END IF;
            IF (d->>'separate_acts$')::boolean OR qty=0 THEN CONTINUE; END IF;
            debit:=qty>0; qty:=abs(qty);
        ELSE
            qty:=rest_qty(product,rest_id(part,'uom$'),coalesce((l->>'book_quantity$')::numeric,(part->>'quantity$')::numeric));
            debit:=kind IN ('rest_receipt','rest_surplus','rest_customer_return','rest_opening') OR v.section='outputs$';
        END IF;
        IF qty<=0 THEN PERFORM a_raise_error(format('%s line %s: positive storage quantity required',kind,key)); END IF;
        money:=coalesce((l->>'book_cost$')::numeric,(l->>'amount$')::numeric,(l->>'cost$')::numeric,0);
        IF kind='rest_supplier_return' THEN
            basis:=rest_require_basis(rest_id(l,'receipt$'),d);
            IF rest_id(basis,'partner$') IS DISTINCT FROM rest_id(d,'partner$') THEN PERFORM a_raise_error('Supplier return: different supplier'); END IF;
            ref:=coalesce(rest_id(l,'receipt_line$'),(SELECT rest_id(a,'source_line$') FROM rest_rows(d,'allocations$') a WHERE rest_id(a,'line_key$')=key LIMIT 1));
            SELECT g INTO source_row FROM rest_rows(basis,'goods$') g WHERE rest_id(g,'line_key$')=ref AND rest_id(g,'stock_sku$')=product;
            IF source_row IS NULL THEN PERFORM a_raise_error('Supplier return: choose the original receipt line'); END IF;
            SELECT coalesce(sum(rest_qty(product,g.uom$,g.book_quantity$)),0) INTO used
              FROM rest_supplier_return b CROSS JOIN LATERAL unnest(b.goods$) g WHERE b.ref$<>rec AND b.posted$ AND g.receipt$=rest_id(l,'receipt$')
              AND (g.receipt_line$=ref OR EXISTS(SELECT FROM unnest(b.allocations$) a WHERE a.line_key$=g.line_key$ AND a.source_line$=ref));
            SELECT used+coalesce(sum(f.qty),0) INTO used FROM pg_temp.rest_flow f
                WHERE f.origin_line=ref OR rest_id(f.source,'receipt_line$')=ref;
            IF used+qty>rest_qty(product,rest_id(source_row,'uom$'),(source_row->>'book_quantity$')::numeric) THEN
                PERFORM a_raise_error('Supplier return exceeds original receipt line');
            END IF;
        END IF;
        allocated:=0;
        FOR lot IN SELECT a FROM rest_rows(d,'allocations$') a WHERE rest_id(a,'line_key$')=key
            UNION ALL SELECT '{}'::jsonb WHERE mode='none$' ORDER BY 1 LOOP
            lot_id:=rest_id(lot,'series$'); origin:=rest_id(lot,'source_document$');
            origin_line:=rest_id(lot,'source_line$'); origin_section:=rest_id(lot,'source_section$');
            IF mode='none$' THEN
                IF lot<>'{}'::jsonb THEN PERFORM a_raise_error('Item without series cannot have allocations'); END IF;
                q:=qty;
            ELSE
                IF lot_id IS NULL OR rest_id(lot,'warehouse$') IS DISTINCT FROM wh OR NOT EXISTS(
                    SELECT FROM rest_series WHERE ref$=lot_id AND owner$=product AND produced_at$<=stamp
                    AND (kind IN ('rest_write_off','rest_supplier_return','rest_customer_return','rest_inventory') OR
                        expires_at$<='0001-01-01' OR expires_at$>=stamp)) THEN
                    PERFORM a_raise_error(format('%s line %s: incompatible warehouse, series or date',kind,key));
                END IF;
                q:=rest_qty(product,rest_id(lot,'uom$'),coalesce((lot->>'quantity$')::numeric,abs((lot->>'actual_quantity$')::numeric-(lot->>'book_quantity$')::numeric)));
                IF q<=0 THEN PERFORM a_raise_error('Allocation quantity must be positive'); END IF;
                IF NOT debit AND mode='quantity_cost$' AND (origin IS NULL OR origin_line IS NULL OR origin_section IS NULL OR rest_id(lot,'source_series$') IS DISTINCT FROM lot_id)
                    THEN PERFORM a_raise_error(format('Line %s: choose a source for this series',key)); END IF;
                IF kind='rest_supplier_return' AND (origin IS DISTINCT FROM rest_id(l,'receipt$') OR origin_line IS DISTINCT FROM ref) THEN
                    PERFORM a_raise_error('Supplier return: receipt allocation mismatch'); END IF;
            END IF;
            part_cost:=round(money*(allocated+q)/qty,2)-round(money*allocated/qty,2);
            allocated:=allocated+q;
            IF NOT debit THEN
                IF lot_id IS NOT NULL THEN
                    SELECT coalesce(sum(CASE WHEN is_debit$ THEN quantity$ ELSE -quantity$ END),0) INTO lot_available
                    FROM rest_series_stock WHERE enterprise$=ent AND sku$=product AND warehouse$=wh AND series$=lot_id
                    AND active$ AND recorder$<>rec AND (period$,recorder$)<(stamp,rec);
                    SELECT lot_available-coalesce(sum(f.qty),0) INTO lot_available FROM pg_temp.rest_flow f WHERE f.series=lot_id AND f.place=wh AND NOT f.debit;
                    IF lot_available<q THEN PERFORM a_raise_error(format('%s series %s: available %s, required %s',d->>'code$',lot_id,lot_available,q)); END IF;
                END IF;
                IF mode='quantity_cost$' THEN
                    SELECT coalesce(sum(CASE WHEN is_debit$ THEN allocated_quantity$ ELSE -allocated_quantity$ END),0),
                        coalesce(sum(CASE WHEN is_debit$ THEN cost$ ELSE -cost$ END),0)
                    INTO available,basis_cost FROM rest_series_cost WHERE enterprise$=ent AND warehouse$=wh AND sku$=product AND series$=lot_id
                        AND active$ AND recorder$<>rec AND (period$,recorder$)<(stamp,rec) AND source_document$=origin AND source_line$=origin_line
                        AND source_section$=origin_section AND source_series$=lot_id;
                ELSE
                    SELECT coalesce(sum(CASE WHEN is_debit$ THEN quantity$ ELSE -quantity$ END),0),
                        coalesce(sum(CASE WHEN is_debit$ THEN cost$ ELSE -cost$ END),0)
                    INTO available,basis_cost FROM rest_stock_cost WHERE enterprise$=ent AND warehouse$=wh AND sku$=product AND active$
                        AND recorder$<>rec AND (period$,recorder$)<(stamp,rec);
                END IF;
                SELECT coalesce(sum(f.qty),0) INTO used FROM pg_temp.rest_flow f WHERE f.sku=product AND f.place=wh AND NOT f.debit AND
                  (mode<>'quantity_cost$' OR (f.series,f.origin,f.origin_line,f.origin_section)=(lot_id,origin,origin_line,origin_section));
                IF available<used+q THEN
                    IF mode<>'none$' OR available<0 OR (SELECT prevent_negative_stock$ FROM rest_settings WHERE predefined_name$='value$') IS NOT FALSE
                    THEN PERFORM a_raise_error(format('%s line %s: available %s, required %s',d->>'code$',key,available-used,q)); END IF;
                    -- Only an already posted, fully covering next receipt can value a shortfall.
                    SELECT sum(quantity$) AS units,sum(cost$) AS value INTO leg FROM rest_stock_cost
                    WHERE enterprise$=ent AND warehouse$=wh AND sku$=product AND active$ AND is_debit$
                      AND recorder$<>rec AND (period$,recorder$)>(stamp,rec)
                    GROUP BY period$,recorder$ ORDER BY period$,recorder$ LIMIT 1;
                    IF NOT FOUND OR leg.units<used+q-available OR leg.value<=0 THEN
                        PERFORM a_raise_error(format('%s line %s: available %s, required %s, no covering receipt',d->>'code$',key,available-used,q));
                    END IF;
                    -- Cost of the prefix after this row minus the prefix already issued.
                    part_cost:=CASE WHEN used<available THEN basis_cost-round(basis_cost*used/available,2)
                        ELSE -round(leg.value*(used-available)/leg.units,2) END
                        +round(leg.value*(used+q-available)/leg.units,2);
                ELSE
                    part_cost:=round(basis_cost*(used+q)/available,2)-round(basis_cost*used/available,2);
                END IF;
            ELSIF kind='rest_customer_return' THEN
                basis:=rest_require_basis(rest_id(d,'sale$'),d);
                IF origin_line IS NOT NULL AND rest_id(l,'sale_line$') IS NOT NULL AND origin_line<>rest_id(l,'sale_line$')
                    THEN PERFORM a_raise_error('Return: allocation differs from sale line'); END IF;
                origin_line:=coalesce(origin_line,rest_id(l,'sale_line$'));
                IF origin_line IS NULL OR rest_id(d,'partner$') IS DISTINCT FROM rest_id(basis,'partner$') OR
                    (origin IS NOT NULL AND origin<>rest_id(d,'sale$')) THEN PERFORM a_raise_error('Return: choose the original sale line and customer'); END IF;
                SELECT g INTO source_row FROM rest_rows(basis,'goods$') g WHERE rest_id(g,'line_key$')=origin_line AND rest_id(g,'stock_sku$')=product;
                IF source_row IS NULL THEN PERFORM a_raise_error('Return: original sale line mismatch'); END IF;
                SELECT x.issued,x.value_issued,x.prior,x.claimed INTO available,basis_cost,used,returned
                FROM rest_return_costs(rest_id(d,'sale$')) x
                WHERE x.doc=rec AND x.row_id=key AND x.original=origin_line AND x.lot IS NOT DISTINCT FROM lot_id;
                IF available IS NULL OR returned>available THEN PERFORM a_raise_error('Return exceeds quantity of original sale and series'); END IF;
                SELECT used+coalesce(sum(f.qty),0) INTO used FROM pg_temp.rest_flow f
                    WHERE f.line_id=key AND f.origin_line=origin_line AND f.series IS NOT DISTINCT FROM lot_id;
                part_cost:=round(basis_cost*(used+q)/available,2)-round(basis_cost*used/available,2);
            END IF;
            INSERT INTO pg_temp.rest_flow VALUES(sec,key,product,wh,unit_id,lot_id,origin,origin_line,origin_section,mode,debit,q,part_cost,l);
            IF kind='rest_transfer' THEN
                IF dst IS NULL THEN PERFORM a_raise_error('Transfer destination required'); END IF;
                INSERT INTO pg_temp.rest_flow VALUES(sec,key,product,dst,unit_id,lot_id,origin,origin_line,origin_section,mode,true,q,part_cost,l);
            END IF;
        END LOOP;
        IF allocated<>qty THEN PERFORM a_raise_error(format('%s line %s allocations: expected %s, got %s',kind,key,qty,allocated)); END IF;
        IF NOT debit AND (d->>'specify_cost$')::boolean AND l ? 'cost$' THEN
            SELECT sum(f.amount) INTO current_cost FROM pg_temp.rest_flow f WHERE f.line_id=key AND NOT f.debit;
            IF current_cost<>money THEN PERFORM a_raise_error(format('%s line %s cost: expected %s, got %s',kind,key,current_cost,money)); END IF;
        END IF;
    END LOOP;
    IF kind IN ('rest_preparation','rest_output','rest_disassembly') THEN PERFORM rest_produce(kind,d); END IF;
    IF kind='rest_customer_return' AND (d->>'write_off$')::boolean THEN RETURN; END IF;
    FOR leg IN SELECT * FROM pg_temp.rest_flow LOOP
        payload:=jsonb_build_object('enterprise$',ent,'warehouse$',leg.place,'sku$',leg.sku,'is_debit$',leg.debit);
        IF kind<>'rest_transfer' THEN PERFORM rest_alcohol(kind,d,leg.source,leg.sku,leg.qty,leg.debit,leg.origin); END IF;
        PERFORM rest_emit('rest_stock_cost',payload||jsonb_build_object('quantity$',leg.qty,'cost$',leg.amount,
            'line_key$',leg.line_id));
        IF leg.series IS NULL THEN CONTINUE; END IF;
        payload:=payload||jsonb_build_object('section$',leg.section,'line_key$',leg.line_id,'series$',leg.series,'uom$',leg.unit_id,'recipient$',rest_id(d,'partner$'));
        origin_data:=jsonb_build_object('source_document$',leg.origin,'source_section$',leg.origin_section,'source_line$',leg.origin_line,'source_series$',CASE WHEN leg.origin IS NOT NULL THEN leg.series END);
        PERFORM rest_emit('rest_series_stock',payload||origin_data||jsonb_build_object('quantity$',leg.qty));
        IF leg.mode='quantity_cost$' THEN
            IF leg.debit THEN origin_data:=jsonb_build_object('source_document$',rec,'source_section$',leg.section,'source_line$',leg.line_id,'source_series$',leg.series); END IF;
            PERFORM rest_emit('rest_series_cost',payload||origin_data||jsonb_build_object('allocated_quantity$',leg.qty,'cost$',leg.amount));
        END IF;
    END LOOP;
END;
$$;

-- M13. New obligations use the current partner setting. Reposts, settlements
-- and reversals use the key actually recorded by the original document.
CREATE OR REPLACE FUNCTION rest_by_document(party uuid,role_id uuid,src uuid)
RETURNS boolean LANGUAGE sql STABLE AS $$
    SELECT coalesce((SELECT bool_or(rest_id(to_jsonb(m),'basis$') IS NOT NULL)
        FROM rest_partner_balance m
        WHERE m.recorder$=src AND m.active$ AND m.partner$=party AND m.partner_type$=role_id
          AND (m.basis$=src OR rest_id(to_jsonb(m),'basis$') IS NULL)),p.by_document$)
    FROM rest_partner p WHERE p.ref$=party AND NOT p.is_deleted$ AND NOT p.is_group$
$$;

-- A recorded empty item is a legitimate dimension. No rows or conflicting
-- values must never be resolved using today's setting or the receipt header.
CREATE OR REPLACE FUNCTION rest_receipt_item(doc jsonb) RETURNS uuid LANGUAGE plpgsql STABLE AS $$
DECLARE items uuid[];
BEGIN
    SELECT ARRAY(SELECT DISTINCT rest_id(to_jsonb(m),'item$') FROM rest_partner_balance m
        WHERE m.recorder$=rest_id(doc,'ref$') AND m.enterprise$=rest_id(doc,'enterprise$') AND m.active$)
        INTO items;
    IF cardinality(items)<>1 THEN
        PERFORM a_raise_error(format('Receipt %s: missing or inconsistent settlement item history',doc->>'code$'));
    END IF;
    RETURN items[1];
END;
$$;

-- item is already resolved, including a deliberately empty historical item.
CREATE OR REPLACE FUNCTION rest_emit_debt(d jsonb,party uuid,role_name text,basis_id uuid,increase boolean,
    value numeric,item uuid) RETURNS void LANGUAGE plpgsql AS $$
DECLARE cur uuid:=rest_id(d,'currency$'); ratio numeric; role_id uuid; by_doc boolean; settings rest_settings;
BEGIN
    SELECT * INTO STRICT settings FROM rest_settings WHERE predefined_name$='value$';
    SELECT by_document$,rest_debt_currency(cur,party)
        INTO by_doc,cur FROM rest_partner p WHERE ref$=party AND NOT is_deleted$ AND NOT is_group$;
    IF by_doc IS NULL OR value IS NULL OR value<=0 THEN PERFORM a_raise_error('Settlement: partner and positive amount required'); END IF;
    SELECT ref$ INTO STRICT role_id FROM rest_partner_type WHERE predefined_name$=role_name;
    IF basis_id IS NOT NULL THEN by_doc:=rest_by_document(party,role_id,basis_id); END IF;
    IF by_doc AND basis_id IS NULL THEN PERFORM a_raise_error('Settlement: document required'); END IF;
    IF NOT by_doc THEN basis_id:=NULL; END IF;
    IF settings.currencies$ AND cur IS NULL THEN PERFORM a_raise_error('Settlement: currency required'); END IF;
    IF cur IS NOT NULL THEN
        SELECT exchange_rate$/nullif(multiplier$,0) INTO ratio FROM rest_exchange_rate
        WHERE currency$=cur AND period$<=(d->>'date$')::timestamp ORDER BY period$ DESC LIMIT 1;
        IF cur=settings.base_currency$ THEN ratio:=1; END IF;
        IF coalesce(ratio,0)<=0 THEN PERFORM a_raise_error('Settlement: missing exchange rate'); END IF;
    END IF;
    PERFORM rest_emit('rest_partner_balance',jsonb_build_object('enterprise$',rest_id(d,'enterprise$'),'partner_type$',role_id,
        'partner$',party,'basis$',basis_id,'item$',item,'currency$',cur,'organization$',rest_id(d,'organization$'),
        'amount$',round(value*coalesce(ratio,1),2),'currency_amount$',value,'is_debit$',increase));
END;
$$;

-- New obligations use the current item setting.
CREATE OR REPLACE FUNCTION rest_debt(d jsonb,party uuid,role_name text,basis_id uuid,increase boolean,
    value numeric,item uuid DEFAULT NULL) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
    IF NOT (SELECT debt_items$ FROM rest_settings WHERE predefined_name$='value$') THEN item:=NULL; END IF;
    PERFORM rest_emit_debt(d,party,role_name,basis_id,increase,value,item);
END;
$$;

CREATE OR REPLACE FUNCTION rest_supplier_debt(kind text,d jsonb,old_d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE rec uuid:=rest_id(d,'ref$'); party uuid:=rest_id(d,'partner$'); line jsonb; source_doc jsonb;
BEGIN
    IF kind='rest_receipt' THEN
        IF old_d->>'posted$'='true' AND rest_id(d,'debt_item$') IS NOT DISTINCT FROM rest_id(old_d,'debt_item$') THEN
            PERFORM rest_emit_debt(d,party,'supplier$',rec,true,(d->>'total$')::numeric,rest_receipt_item(old_d));
        ELSE
            PERFORM rest_debt(d,party,'supplier$',rec,true,(d->>'total$')::numeric,rest_id(d,'debt_item$'));
        END IF;
    ELSE
        FOR line IN SELECT * FROM rest_rows(d,'goods$') LOOP
            source_doc:=rest_require_basis(rest_id(line,'receipt$'),d);
            PERFORM rest_emit_debt(d,party,'supplier$',rest_id(line,'receipt$'),false,
                (line->>'gross_total$')::numeric,rest_receipt_item(source_doc));
        END LOOP;
    END IF;
END;
$$;

CREATE OR REPLACE FUNCTION rest_business(kind text,d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE rec uuid:=rest_id(d,'ref$'); party uuid:=rest_id(d,'partner$'); basis jsonb;
BEGIN
    IF kind IN ('rest_sale','rest_customer_return','rest_shift') THEN
        PERFORM rest_sell(kind,d);
    ELSIF kind IN ('rest_recipe','rest_supplier_prices','rest_menu') THEN
        PERFORM rest_prices(kind,d);
    ELSIF kind IN ('rest_cash_in','rest_cash_out') THEN
        PERFORM rest_cash(kind,d);
    ELSIF kind IN ('rest_hiring','rest_dismissal','rest_timesheet','rest_payroll','rest_inspection') THEN
        PERFORM rest_staff(kind,d);
    ELSIF kind='rest_service_receipt' THEN
        IF (SELECT sum((l->>'amount$')::numeric) FROM rest_rows(d,'services$') l) IS DISTINCT FROM (d->>'total$')::numeric THEN
            PERFORM a_raise_error('Service receipt: check service amounts'); END IF;
        IF rest_id(d,'payment$') IS NOT NULL THEN
            basis:=rest_require_basis(rest_id(d,'payment$'),d);
            IF rest_id(basis,'partner$') IS DISTINCT FROM party OR rest_id(basis,'organization$') IS DISTINCT FROM rest_id(d,'organization$')
                OR NOT EXISTS(SELECT FROM rest_expense_operation WHERE ref$=rest_id(basis,'operation$') AND predefined_name$='pay_supplier$')
                OR EXISTS(SELECT FROM rest_service_receipt WHERE payment$=rest_id(d,'payment$') AND ref$<>rec AND posted$)
                OR EXISTS(SELECT FROM rest_rows(basis,'payment_details$') p WHERE rest_id(p,'settlement_document$') IS NOT NULL)
                OR (d->>'total$')::numeric<>(basis->>'total$')::numeric THEN
                PERFORM a_raise_error('Service receipt: choose an unused supplier advance for this amount'); END IF;
        END IF;
        PERFORM rest_debt(d,party,'supplier$',rec,true,(d->>'total$')::numeric,rest_id(d,'debt_item$'));
    ELSIF kind IN ('rest_opening','rest_dividends','rest_offset','rest_expense_report','rest_cash_plan','rest_profit_plan','rest_banquet','rest_write_off','rest_surplus') THEN
        PERFORM rest_other(kind,d);
    END IF;
END;
$$;

-- Allocate each physical input once. Round cumulative amounts so the last share
-- receives the exact remainder, independently of the ordering of form rows.
CREATE OR REPLACE FUNCTION rest_produce(kind text,d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE i record; o record; c jsonb; outkey uuid;
    taken numeric; q numeric; share numeric; denominator numeric; value numeric; total numeric:=0;
    manual boolean:=(d->>'specify_cost$')::boolean; reverse boolean:=kind='rest_disassembly';
    pool boolean:=(d->>'pooled$')::boolean;
BEGIN
    IF NOT EXISTS(SELECT FROM pg_temp.rest_flow WHERE NOT debit) THEN PERFORM a_raise_error('Production: inputs required'); END IF;
    CREATE TEMP TABLE IF NOT EXISTS rest_products(k uuid,lot uuid,sku uuid,weight numeric,net numeric,src jsonb,parent uuid) ON COMMIT DROP;
    TRUNCATE pg_temp.rest_products;
    IF kind='rest_output' THEN
        INSERT INTO pg_temp.rest_products
            SELECT rest_id(v,'line_key$'),NULL,rest_id(v,'sku$'),rest_qty(rest_id(v,'sku$'),rest_id(v,'uom$'),(v->>'quantity$')::numeric),NULL,v,NULL
            FROM rest_rows(d,'outputs$') v;
    ELSE
        INSERT INTO pg_temp.rest_products
            SELECT f.line_id,f.series,f.sku,f.qty,NULL,f.source,rest_id(v.container,'line_key$')
            FROM pg_temp.rest_flow f JOIN rest_lines(d) v ON rest_id(v.line,'line_key$')=f.line_id WHERE f.debit;
    END IF;
    IF NOT EXISTS(TABLE pg_temp.rest_products) OR EXISTS(
        SELECT FROM rest_rows(d,'conversions$') v WHERE NOT EXISTS(SELECT FROM pg_temp.rest_flow f WHERE NOT f.debit AND
        f.line_id=rest_id(v,'input_line$') AND f.series IS NOT DISTINCT FROM rest_id(v,'input_series$'))) THEN
        PERFORM a_raise_error('Production: missing outputs or invalid input series');
    END IF;
    FOR i IN SELECT f.line_id,f.series,f.sku,sum(f.qty) qty,sum(f.amount) cost,rest_id(v.container,'line_key$') parent
        FROM pg_temp.rest_flow f JOIN rest_lines(d) v ON rest_id(v.line,'line_key$')=f.line_id
        WHERE NOT f.debit GROUP BY 1,2,3,6 LOOP
        taken:=0;
        IF EXISTS(SELECT FROM rest_rows(d,'conversions$') v WHERE rest_id(v,'input_line$')=i.line_id) THEN
            FOR c IN SELECT v FROM rest_rows(d,'conversions$') v WHERE rest_id(v,'input_line$')=i.line_id
                AND rest_id(v,'input_series$') IS NOT DISTINCT FROM i.series ORDER BY v LOOP
                outkey:=rest_id(c,'output_line$');
                q:=rest_qty(i.sku,rest_id(c,'input_uom$'),(c->>'input_quantity$')::numeric);
                IF NOT pool AND NOT reverse AND outkey IS DISTINCT FROM i.parent THEN PERFORM a_raise_error('Production: input belongs to another output'); END IF;
                UPDATE pg_temp.rest_products SET net=coalesce(net,0)+round(i.cost*(taken+q)/i.qty,2)-round(i.cost*taken/i.qty,2)
                    WHERE k=outkey AND lot IS NOT DISTINCT FROM rest_id(c,'output_series$') AND (NOT reverse OR parent=i.line_id);
                IF NOT FOUND THEN PERFORM a_raise_error('Production: unknown output series or wrong input'); END IF;
                taken:=taken+q;
            END LOOP;
            IF taken<>i.qty THEN PERFORM a_raise_error(format('Conversion %s expected %s got %s',i.line_id,i.qty,taken)); END IF;
            IF NOT reverse THEN CONTINUE; END IF;
        ELSIF i.series IS NOT NULL AND (SELECT count(*) FROM pg_temp.rest_products WHERE pool OR k=i.parent OR parent=i.line_id)>1 THEN
            PERFORM a_raise_error('Production: specify individual series conversions');
        END IF;
        IF reverse THEN
            SELECT sum(pct) INTO denominator FROM (SELECT DISTINCT k,(src->>'cost_percent$')::numeric pct FROM pg_temp.rest_products WHERE parent=i.line_id) a;
            IF denominator IS DISTINCT FROM 100 THEN PERFORM a_raise_error(format('Disassembly %s: expected 100 percent',i.line_id)); END IF;
            IF taken>0 THEN CONTINUE; END IF;
        ELSE
            SELECT sum(weight) INTO denominator FROM pg_temp.rest_products WHERE pool OR k=i.parent;
            IF pool AND (SELECT count(DISTINCT standard_unit$) FROM pg_temp.rest_products p JOIN rest_sku s ON s.ref$=p.sku JOIN rest_uom u ON u.ref$=s.uom$)>1 THEN
                PERFORM a_raise_error('Production: explicit allocation required for different units');
            END IF;
        END IF;
        IF coalesce(denominator,0)<=0 THEN PERFORM a_raise_error('Production: no corresponding output'); END IF;
        FOR o IN SELECT *,sum(weight) OVER(PARTITION BY k) w FROM pg_temp.rest_products
            WHERE parent=i.line_id OR pool OR k=i.parent ORDER BY k,lot LOOP
            share:=CASE WHEN reverse THEN (o.src->>'cost_percent$')::numeric*o.weight/o.w ELSE o.weight END;
            UPDATE pg_temp.rest_products SET net=coalesce(net,0)+round(i.cost*(taken+share)/denominator,2)-round(i.cost*taken/denominator,2)
                WHERE k=o.k AND lot IS NOT DISTINCT FROM o.lot;
            taken:=taken+share;
        END LOOP;
    END LOOP;
    IF EXISTS(SELECT FROM pg_temp.rest_products WHERE net IS NULL OR net<0) THEN PERFORM a_raise_error('Output has no cost allocation'); END IF;
    UPDATE pg_temp.rest_flow f SET amount=p.net FROM pg_temp.rest_products p WHERE f.debit AND f.line_id=p.k AND f.series IS NOT DISTINCT FROM p.lot;
    FOR o IN SELECT k,sku,src,sum(net) cost,sum(weight) qty FROM pg_temp.rest_products GROUP BY k,sku,src LOOP
        total:=total+o.cost;
        IF manual AND o.cost<>(o.src->>'cost$')::numeric THEN PERFORM a_raise_error(format('Output %s: expected cost %s',o.k,o.cost)); END IF;
        IF kind='rest_output' THEN
            PERFORM rest_emit('rest_sales_cost',jsonb_build_object('enterprise$',rest_id(d,'enterprise$'),'department$',rest_id(d,'department$'),
                'sku$',o.sku,'cost$',o.cost,'quantity$',o.qty));
        END IF;
    END LOOP;
    IF total<>(SELECT sum(amount) FROM pg_temp.rest_flow WHERE NOT debit) OR manual AND total<>(d->>'total$')::numeric THEN
        PERFORM a_raise_error(format('Production: expected total cost %s',total)); END IF;
END;
$$;

-- A banquet payment row references the whole advance, with no editable amount.
-- Reservation is exclusive until cancellation of the banquet. Only the sale
-- transfers the existing credit; no new cash or additional credit is created.
CREATE OR REPLACE FUNCTION rest_require_banquet(bid uuid,d jsonb) RETURNS jsonb LANGUAGE plpgsql AS $$
DECLARE b jsonb:=rest_require_basis(bid,d);
BEGIN
    IF NOT EXISTS(SELECT FROM rest_banquet_status WHERE ref$=rest_id(b,'status$') AND predefined_name$ IN ('approved$','posted$'))
    THEN PERFORM a_raise_error('Banquet: approve the order before posting'); END IF;
    IF (d ? 'organization$' AND rest_id(b,'organization$') IS DISTINCT FROM rest_id(d,'organization$'))
       OR (rest_id(d,'department$') IS NOT NULL AND rest_id(b,'department$') IS DISTINCT FROM rest_id(d,'department$'))
    THEN PERFORM a_raise_error('Banquet: legal entity or department differs from order'); END IF;
    RETURN b;
END $$;

-- The order itself makes no register movements. Hold the pooled part of M13
-- from order to sale. The invoice releases it and consumes it at the same key.
CREATE OR REPLACE FUNCTION rest_check_pooled_advances(parties uuid[],until_date timestamp DEFAULT 'infinity')
RETURNS void LANGUAGE plpgsql AS $$
DECLARE conflict uuid;
BEGIN
    WITH pool AS (
        SELECT m.period$,m.recorder$,m.partner$,m.enterprise$,m.organization$,m.currency$,
            CASE WHEN m.is_debit$ THEN m.currency_amount$ ELSE -m.currency_amount$ END delta
        FROM rest_partner_balance m JOIN rest_partner_type t ON t.ref$=m.partner_type$
        WHERE m.active$ AND m.partner$=ANY(parties) AND t.predefined_name$='customer$'
          AND rest_id(to_jsonb(m),'basis$') IS NULL AND rest_id(to_jsonb(m),'item$') IS NULL
    ), holds AS (
        SELECT b.date$,b.ref$,m.partner$,m.enterprise$,m.organization$,m.currency$,m.delta,
            s.date$ billed,s.ref$ invoice
        FROM rest_banquet b CROSS JOIN LATERAL unnest(b.payments$) p
        JOIN pool m ON m.recorder$=p.payment_document$
        LEFT JOIN rest_sale s ON s.banquet$=b.ref$ AND s.posted$
        WHERE b.posted$ AND b.partner$=ANY(parties)
          AND b.status$<>(SELECT ref$ FROM rest_banquet_status WHERE predefined_name$='cancelled$')
    ), events AS (
        SELECT *,0::numeric reserved FROM pool
        UNION ALL SELECT date$,ref$,partner$,enterprise$,organization$,currency$,0,delta FROM holds
        UNION ALL SELECT billed,invoice,partner$,enterprise$,organization$,currency$,0,-delta FROM holds WHERE invoice IS NOT NULL
    ), ledger AS (
        SELECT period$,recorder$,sum(delta) OVER w available,sum(reserved) OVER w booked
        FROM events WHERE period$<=until_date
        WINDOW w AS (PARTITION BY partner$,enterprise$,organization$,currency$ ORDER BY period$,recorder$)
    )
    SELECT recorder$ INTO conflict FROM ledger WHERE booked>0 AND booked>available ORDER BY period$,recorder$ LIMIT 1;
    IF conflict IS NOT NULL THEN
        PERFORM a_raise_error('Banquet: insufficient pooled advance');
    END IF;
END $$;

-- Write off ingredients in the stock unit. M17 already contains
-- converted quantities for direct sales, issues and production inputs.
CREATE OR REPLACE FUNCTION rest_banquet_need(bid uuid,skip_id uuid)
RETURNS TABLE(wh uuid,product uuid,unit_id uuid,need numeric,used numeric,amount numeric) LANGUAGE sql STABLE AS $$
    WITH demand AS (
        SELECT i.warehouse$,i.sku$,sum(i.quantity$) qty,sum(i.cost$) cost
        FROM rest_banquet b,unnest(b.inputs$) i WHERE b.ref$=bid
        GROUP BY i.warehouse$,i.sku$
    ), consumers AS (
        SELECT ref$ FROM rest_write_off WHERE posted$ AND banquet$=bid
        UNION ALL SELECT ref$ FROM rest_sale WHERE posted$ AND banquet$=bid
        UNION ALL SELECT o.ref$ FROM rest_output o JOIN rest_sale s ON s.ref$=o.sale$
            WHERE o.posted$ AND s.posted$ AND s.banquet$=bid
    ), spent AS (
        SELECT m.warehouse$,m.sku$,sum(m.quantity$) qty FROM rest_stock_cost m JOIN consumers c ON c.ref$=m.recorder$
        WHERE m.active$ AND NOT m.is_debit$ AND m.recorder$ IS DISTINCT FROM skip_id GROUP BY m.warehouse$,m.sku$
    )
    SELECT i.warehouse$,i.sku$,s.uom$,i.qty,coalesce(m.qty,0),i.cost
    FROM demand i JOIN rest_sku s ON s.ref$=i.sku$ LEFT JOIN spent m USING(warehouse$,sku$)
$$;

CREATE OR REPLACE FUNCTION rest_check_banquet_use(kind text,d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE bid uuid:=rest_id(d,'banquet$');
BEGIN
    IF kind='rest_output' THEN
        SELECT rest_id(to_jsonb(s),'banquet$') INTO bid FROM rest_sale s WHERE s.ref$=rest_id(d,'sale$');
    END IF;
    IF bid IS NULL THEN RETURN; END IF;
    -- Exclude the old recorder and add the proposed M17 withdrawals once.
    IF EXISTS(
        WITH proposed AS (
            SELECT f.place,f.sku,sum(f.qty) qty FROM pg_temp.rest_flow f WHERE NOT f.debit GROUP BY f.place,f.sku
        )
        SELECT FROM proposed p LEFT JOIN rest_banquet_need(bid,rest_id(d,'ref$')) n ON n.wh=p.place AND n.product=p.sku
        WHERE n.used+p.qty>n.need OR (kind='rest_write_off' AND n.product IS NULL)
    ) THEN PERFORM a_raise_error('Banquet: issue exceeds remaining ingredient quantity for this warehouse'); END IF;
END $$;

CREATE OR REPLACE FUNCTION rest_banquet_advance(b jsonb,invoice jsonb) RETURNS numeric LANGUAGE plpgsql AS $$
DECLARE row_data jsonb; pay_id uuid; payment rest_cash_in; reserved uuid[]:='{}'; total numeric:=0;
    amount numeric; base numeric; open_amount numeric; by_doc boolean; enterprise uuid:=rest_id(b,'enterprise$');
    party uuid:=rest_id(b,'partner$'); source_id uuid:=rest_id(b,'ref$'); invoice_id uuid:=rest_id(invoice,'ref$');
    role_id uuid; dims jsonb;
BEGIN
    IF invoice_id IS NULL THEN
        SELECT ref$ INTO invoice_id FROM rest_sale WHERE posted$ AND banquet$=source_id;
    END IF;
    IF EXISTS(SELECT FROM rest_banquet_status WHERE ref$=rest_id(b,'status$') AND predefined_name$='cancelled$') THEN RETURN 0; END IF;
    SELECT ref$ INTO STRICT role_id FROM rest_partner_type WHERE predefined_name$='customer$';
    FOR row_data IN SELECT * FROM rest_rows(b,'payments$') LOOP
        pay_id:=rest_id(row_data,'payment_document$');
        IF pay_id IS NULL OR pay_id=ANY(reserved) OR EXISTS(
            SELECT FROM rest_banquet h,unnest(h.payments$) p WHERE h.posted$ AND h.ref$<>source_id AND p.payment_document$=pay_id
              AND h.status$<>(SELECT ref$ FROM rest_banquet_status WHERE predefined_name$='cancelled$'))
        THEN PERFORM a_raise_error('Banquet: missing or already reserved advance'); END IF;
        reserved:=array_append(reserved,pay_id);
        SELECT c.* INTO payment FROM rest_cash_in c JOIN rest_income_operation op ON op.ref$=c.operation$
        WHERE c.ref$=pay_id AND c.posted$ AND NOT c.is_deleted$ AND op.predefined_name$='customer_receipt$'
            AND (c.date$,c.ref$)<((b->>'date$')::timestamp,source_id)
            AND c.enterprise$=enterprise AND c.organization$=rest_id(b,'organization$')
            AND c.partner$=party AND c.currency$=rest_id(b,'currency$')
            AND rest_id(to_jsonb(c),'basis$') IS NULL AND NOT EXISTS(
                SELECT FROM unnest(c.payment_details$) x WHERE rest_id(to_jsonb(x),'settlement_document$') IS NOT NULL);
        IF NOT FOUND THEN PERFORM a_raise_error('Banquet: choose an earlier customer advance for the same legal entity and currency'); END IF;
        by_doc:=rest_by_document(party,role_id,pay_id);
        SELECT sum(m.currency_amount$),sum(m.amount$) INTO amount,base FROM rest_partner_balance m
        WHERE m.recorder$=pay_id AND m.active$ AND m.is_debit$ AND m.partner$=party AND m.partner_type$=role_id
            AND m.enterprise$=enterprise AND m.currency$=payment.currency$ AND m.organization$=payment.organization$
            AND rest_id(to_jsonb(m),'item$') IS NULL AND rest_id(to_jsonb(m),'basis$') IS NOT DISTINCT FROM CASE WHEN by_doc THEN pay_id END;
        IF amount IS DISTINCT FROM payment.total$ THEN PERFORM a_raise_error('Banquet: advance dimensions do not match'); END IF;
        IF by_doc THEN
            SELECT sum(CASE WHEN m.is_debit$ THEN m.currency_amount$ ELSE -m.currency_amount$ END) INTO open_amount
            FROM rest_partner_balance m WHERE m.active$ AND m.basis$=pay_id AND m.recorder$ IS DISTINCT FROM invoice_id
                AND m.enterprise$=enterprise AND m.partner$=party AND m.partner_type$=role_id
                AND m.currency$=payment.currency$ AND m.organization$=payment.organization$ AND rest_id(to_jsonb(m),'item$') IS NULL;
            IF open_amount IS DISTINCT FROM amount THEN PERFORM a_raise_error('Banquet: advance already applied'); END IF;
        END IF;
        IF invoice IS NOT NULL AND (by_doc OR rest_by_document(party,role_id,invoice_id)) THEN
            dims:=jsonb_build_object('enterprise$',enterprise,'partner$',party,'partner_type$',role_id,
                'organization$',payment.organization$,'currency$',payment.currency$,'currency_amount$',amount,'amount$',base);
            PERFORM rest_emit('rest_partner_balance',dims||jsonb_build_object('basis$',CASE WHEN by_doc THEN pay_id END,'is_debit$',false));
            PERFORM rest_emit('rest_partner_balance',dims||jsonb_build_object('basis$',CASE WHEN rest_by_document(party,role_id,invoice_id) THEN invoice_id END,'is_debit$',true));
        END IF;
        total:=total+amount;
    END LOOP;
    IF total>(b->>'total$')::numeric THEN PERFORM a_raise_error('Banquet: advance exceeds order amount'); END IF;
    RETURN total;
END $$;

-- Reverse the sale expense using the original M13 dimensions. A full
-- advance transfer can have the same amount as the invoice but a different key.
-- Round the cumulative share once per recorder, independently of its goods rows.
CREATE OR REPLACE FUNCTION rest_return_debts(sid uuid)
RETURNS TABLE(doc uuid,movement jsonb) LANGUAGE sql STABLE AS $$
    WITH invoice AS (
        SELECT m.* FROM rest_partner_balance m JOIN rest_partner_type r ON r.ref$=m.partner_type$
        JOIN rest_sale s ON s.ref$=m.recorder$
        WHERE s.ref$=sid AND m.active$ AND NOT m.is_debit$ AND r.predefined_name$='customer$'
            AND m.currency_amount$=s.total$ AND rest_id(to_jsonb(m),'basis$') IS NOT DISTINCT FROM
                CASE WHEN rest_by_document(m.partner$,m.partner_type$,sid) THEN sid END
    ), returns AS (
        SELECT ref$,total$,sum(total$) OVER (ORDER BY date$,ref$) cumulative
        FROM rest_customer_return WHERE posted$ AND sale$=sid
    )
    SELECT h.ref$,jsonb_build_object('enterprise$',m.enterprise$,'partner$',m.partner$,'partner_type$',m.partner_type$,
        'basis$',m.basis$,'item$',m.item$,'currency$',m.currency$,'organization$',m.organization$,
        'is_debit$',true,'currency_amount$',h.total$,'amount$',
        round(h.cumulative*m.amount$/m.currency_amount$,2)-round((h.cumulative-h.total$)*m.amount$/m.currency_amount$,2))
    FROM returns h CROSS JOIN invoice m
$$;

CREATE OR REPLACE FUNCTION rest_sell(kind text,d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE v record; l jsonb; p jsonb; data jsonb; enterprise uuid:=rest_id(d,'enterprise$'); employee uuid;
    sku uuid; department uuid; amount numeric; value numeric; units numeric; op text; method text; sale_id uuid;
    cash numeric:=0; card numeric:=0; credit numeric:=0; other numeric:=0; direction int:=CASE WHEN kind='rest_customer_return' THEN -1 ELSE 1 END;
BEGIN
    IF kind='rest_sale' THEN
        SELECT predefined_name$ INTO op FROM rest_sale_operation WHERE ref$=rest_id(d,'operation$');
        IF op IS NULL THEN PERFORM a_raise_error('Sale operation required'); END IF;
        IF op<>'customer_sale$' AND rest_id(d,'banquet$') IS NOT NULL THEN PERFORM a_raise_error('Banquet: customer sale required'); END IF;
        IF op='customer_sale$' THEN
            amount:=0;
            IF rest_id(d,'banquet$') IS NOT NULL THEN
                data:=rest_require_banquet(rest_id(d,'banquet$'),d);
                IF rest_id(data,'partner$') IS DISTINCT FROM rest_id(d,'partner$')
                    OR rest_id(data,'currency$') IS DISTINCT FROM rest_id(d,'currency$')
                    OR EXISTS(SELECT FROM rest_sale x WHERE x.posted$ AND x.banquet$=rest_id(d,'banquet$') AND x.ref$<>rest_id(d,'ref$'))
                THEN PERFORM a_raise_error('Sale: incompatible or already invoiced banquet'); END IF;
                amount:=rest_banquet_advance(data,d);
            END IF;
            IF (d->>'payable$')::numeric<>(d->>'total$')::numeric-amount OR amount>(d->>'total$')::numeric
                THEN PERFORM a_raise_error('Sale: payable mismatch'); END IF;
            PERFORM rest_debt(d,rest_id(d,'partner$'),'customer$',rest_id(d,'ref$'),false,(d->>'total$')::numeric);

        END IF;
    ELSIF kind='rest_customer_return' THEN
        sale_id:=rest_id(d,'sale$');
        data:=rest_require_basis(sale_id,d);
        IF rest_id(data,'organization$') IS DISTINCT FROM rest_id(d,'organization$')
            OR rest_id(data,'currency$') IS DISTINCT FROM rest_id(d,'currency$')
            OR rest_id(data,'partner$') IS DISTINCT FROM rest_id(d,'partner$') THEN
            PERFORM a_raise_error('Return: legal entity, currency and customer must match the sale');
        END IF;
        SELECT r.movement INTO data FROM rest_return_debts(sale_id) r WHERE r.doc=rest_id(d,'ref$');
        IF data IS NULL THEN PERFORM a_raise_error('Return: original customer debt is missing'); END IF;
        PERFORM rest_emit('rest_partner_balance',data);
    ELSE
        FOR p IN SELECT * FROM rest_rows(d,'payment_types$') UNION ALL
            SELECT t FROM rest_rows(d,'operations$') h CROSS JOIN LATERAL rest_rows(h,'payment_types$') t LOOP
            SELECT m.predefined_name$ INTO method FROM rest_payment_type t JOIN rest_settlement_method m ON m.ref$=t.payment_method$
                WHERE t.ref$=rest_id(p,'payment_type$') AND NOT t.is_deleted$;
            amount:=(p->>'amount$')::numeric;
            IF method IS NULL OR amount<=0 THEN PERFORM a_raise_error('Shift: invalid payment'); END IF;
            CASE method
                WHEN 'cash_payment$' THEN cash:=cash+amount;
                WHEN 'card_payment$' THEN card:=card+amount;
                WHEN 'credit$' THEN
                    credit:=credit+amount;
                    PERFORM rest_debt(d,coalesce(rest_id(p,'partner$'),rest_id(d,'customer$')),'customer$',rest_id(d,'ref$'),false,amount);
                ELSE other:=other+amount;
            END CASE;
            PERFORM rest_emit('rest_payment_sales',jsonb_build_object('enterprise$',enterprise,'payment_type$',rest_id(p,'payment_type$'),
                'income_item$',rest_id(d,'income_item$'),'amount$',amount));
        END LOOP;
        IF (cash,card,credit,other) IS DISTINCT FROM ((d->>'cash_total$')::numeric,(d->>'card_total$')::numeric,(d->>'credit_total$')::numeric,(d->>'unpaid$')::numeric)
        THEN PERFORM a_raise_error('Shift: payment method totals mismatch'); END IF;
        IF (d->>'accepted$')::boolean AND cash<>(d->>'cash_received$')::numeric THEN
            IF rest_id(d,'responsible$') IS NULL THEN PERFORM a_raise_error('Shift: responsible person required'); END IF;
            PERFORM rest_emit('rest_advances',jsonb_build_object('enterprise$',enterprise,'person$',rest_id(d,'responsible$'),
                'amount$',abs(cash-(d->>'cash_received$')::numeric),'is_debit$',cash>(d->>'cash_received$')::numeric));
        END IF;
    END IF;
    FOR v IN SELECT * FROM rest_lines(d) WHERE rest_id(line,'component_of$') IS NULL LOOP
        l:=v.line;
        sku:=coalesce(rest_id(l,'stock_sku$'),rest_id(l,'sku$'));
        units:=rest_qty(sku,rest_id(l,'uom$'),(l->>'quantity$')::numeric);
        department:=coalesce(rest_id(l,'department$'),rest_id(v.container,'department$'),rest_id(d,'department$'));
        employee:=coalesce(rest_id(v.container,'waiter$'),rest_id(d,'seller$'));
        amount:=(l->>'gross_total$')::numeric;
        SELECT coalesce(sum(f.amount),0) INTO value FROM pg_temp.rest_flow f WHERE f.line_id=rest_id(l,'line_key$');
        data:=jsonb_build_object('enterprise$',enterprise,'department$',department,'sku$',sku,'income_item$',rest_id(d,'income_item$'),
            'discount$',rest_id(l,'discount$'),'discount_amount$',coalesce((l->>'discount_amount$')::numeric,0),
            'expense_item$',rest_id(d,'expense_item$'),'quantity$',direction*units,'amount$',direction*amount,'cost$',direction*value);
        PERFORM rest_emit('rest_sales',data);
        IF direction<0 AND (d->>'write_off$')::boolean THEN
            IF rest_id(d,'expense_item$') IS NULL THEN PERFORM a_raise_error('Return loss: expense item required'); END IF;
            PERFORM rest_emit('rest_sales',data||jsonb_build_object('amount$',0,'quantity$',units,'cost$',value));
        END IF;
        IF employee IS NOT NULL AND direction>0 AND amount>0 AND coalesce(op,'customer_sale$')='customer_sale$' THEN
            PERFORM rest_emit('rest_employee_sales',jsonb_build_object('enterprise$',enterprise,'department$',department,'employee$',employee,'amount$',amount));
        END IF;
    END LOOP;
END;
$$;

-- Single calendar value per dimension tuple. Reject collisions before replacing
-- any register. Lock both the previous and next tuple, including on cancellation.
CREATE OR REPLACE FUNCTION rest_calendar(reg text,d jsonb,keys text[]) RETURNS void LANGUAGE plpgsql AS $$
DECLARE x record; other uuid; old_data jsonb; new_data jsonb; matches int; rec uuid:=rest_id(d,'ref$');
BEGIN
    FOR x IN EXECUTE format($q$
        WITH existing AS (SELECT to_jsonb(e) j,false pending FROM %1$I e WHERE recorder$=$1),
        incoming AS (SELECT entry,true FROM rest_entries($2,$3)),
        versions AS (TABLE existing UNION ALL TABLE incoming)
        SELECT (SELECT jsonb_object_agg(k,j->k) FROM unnest($4) k) key,count(*) FILTER (WHERE pending) n
        FROM versions GROUP BY 1 ORDER BY 1$q$,reg) USING rec,reg,d,keys||ARRAY['period$'] LOOP
        PERFORM rest_lock(reg||'/'||x.key::text);
        IF x.n>1 THEN PERFORM a_raise_error(format('%s duplicate rows for %s',reg,x.key)); END IF;
        IF x.n=0 THEN CONTINUE; END IF;
        EXECUTE format('SELECT recorder$ FROM %I t WHERE active$ AND recorder$<>$1 AND period$=$2 AND to_jsonb(t) @> $3 LIMIT 1',reg)
            INTO other USING rec,(x.key->>'period$')::timestamp,x.key;
        IF other IS NOT NULL THEN PERFORM a_raise_error(format('%s already recorded by %s',reg,other)); END IF;
    END LOOP;
END;
$$;

CREATE OR REPLACE FUNCTION rest_prices(kind text,d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE item uuid:=rest_id(d,'sku$'); l jsonb; sub jsonb; day timestamp:=date_trunc('day',(d->>'date$')::timestamp);
    partner uuid:=rest_id(d,'partner$'); enterprise uuid:=rest_id(d,'enterprise$'); mapped uuid; info jsonb; step numeric;
BEGIN
    IF kind='rest_recipe' THEN
        step:=(d->>'input_norm$')::numeric;
        IF step<=0 OR NOT EXISTS(SELECT FROM rest_rows(d,'ingredients$')) THEN PERFORM a_raise_error('Recipe: norm and ingredients required'); END IF;
        PERFORM rest_qty(item,rest_id(d,'uom$'),step);
        FOR l IN SELECT * FROM rest_rows(d,'ingredients$') LOOP
            IF rest_qty(rest_id(l,'sku$'),rest_id(l,'uom$'),(l->>'quantity$')::numeric)<=0 THEN PERFORM a_raise_error('Recipe: positive ingredient quantity required'); END IF;
        END LOOP;
        IF EXISTS(WITH RECURSIVE children(sku) AS (
            SELECT rest_id(g,'sku$') FROM rest_rows(d,'ingredients$') g
            UNION SELECT g.sku$ FROM children c
            CROSS JOIN LATERAL (SELECT recipe$ FROM rest_active_recipe WHERE sku$=c.sku AND active$ AND period$<=day
                AND recorder$<>rest_id(d,'ref$') ORDER BY period$ DESC LIMIT 1) r
            JOIN rest_recipe h ON h.ref$=r.recipe$ CROSS JOIN LATERAL unnest(h.ingredients$) g
        ) SELECT FROM children WHERE sku=item) THEN PERFORM a_raise_error('Recipe cycle'); END IF;
        info:=jsonb_build_object('period$',day,'sku$',item);
        PERFORM rest_emit('rest_active_recipe',info||jsonb_build_object('recipe$',rest_id(d,'ref$')));
        PERFORM rest_emit('rest_sku_weight',info||jsonb_build_object('weight$',round((d->>'input_weight$')::numeric/step,3)));
    ELSIF kind='rest_menu' THEN
        FOR l IN SELECT * FROM rest_rows(d,'list$') LOOP
            item:=rest_id(l,'sku$');
            IF NOT EXISTS(SELECT FROM rest_sku WHERE ref$=item AND NOT is_group$ AND NOT is_deleted$) THEN PERFORM a_raise_error('Menu: invalid SKU'); END IF;
            info:=jsonb_build_object('period$',day,'enterprise$',enterprise,'sku$',item);
            PERFORM rest_emit('rest_menu_price',info||jsonb_build_object('price$',l->'price$','vat_rate$',rest_id(l,'vat_rate$')));
            FOR sub IN SELECT * FROM rest_rows(l,'departments$') LOOP
                IF NOT EXISTS(SELECT FROM rest_department WHERE owner$=enterprise AND ref$=rest_id(sub,'department$') AND NOT is_deleted$)
                    THEN PERFORM a_raise_error('Menu: invalid department'); END IF;
                PERFORM rest_emit('rest_menu_price',info||jsonb_build_object('price$',sub->'price$','vat_rate$',rest_id(sub,'vat_rate$'),'department$',rest_id(sub,'department$')));
            END LOOP;
        END LOOP;
    ELSE
        FOR l IN SELECT * FROM rest_rows(d,'goods$') LOOP
            item:=rest_id(l,'partner_sku$');
            IF partner IS NULL THEN PERFORM a_raise_error('Supplier required'); END IF;
            SELECT sku$ INTO mapped FROM rest_partner_sku WHERE ref$=item AND NOT is_deleted$ AND NOT is_group$;
            PERFORM rest_qty(coalesce(mapped,item),rest_id(l,'partner_unit$'),1);
            PERFORM rest_emit('rest_supplier_price',jsonb_build_object('period$',day,'supplier$',partner,'supplier_sku$',item,
                'supplier_unit$',rest_id(l,'partner_unit$'),'price$',l->'net_price$','gross_price$',l->'gross_price$','price_includes_vat$',d->'price_includes_vat$'));
        END LOOP;
    END IF;
    IF NOT EXISTS(TABLE pg_temp.rest_entries_work) THEN PERFORM a_raise_error(kind||': rows required'); END IF;
END;
$$;

CREATE OR REPLACE FUNCTION rest_payment(d jsonb,party uuid,role_name text,src uuid,positive boolean,value numeric,item uuid) RETURNS void LANGUAGE plpgsql AS $$
DECLARE origin jsonb; available numeric; prior numeric; ent uuid:=rest_id(d,'enterprise$'); cur uuid:=rest_id(d,'currency$');
    by_doc boolean; role_id uuid; rec uuid:=rest_id(d,'ref$'); recorded_item uuid;
BEGIN
    IF src IS NOT NULL THEN
        origin:=rest_require_basis(src,d);
        IF EXISTS(SELECT FROM rest_banquet b,unnest(b.payments$) a WHERE b.posted$ AND a.payment_document$=src
            AND b.status$<>(SELECT ref$ FROM rest_banquet_status WHERE predefined_name$='cancelled$')) THEN
            PERFORM a_raise_error('Payment: advance reserved for a banquet');
        END IF;
        IF rest_id(origin,'partner$') IS NOT NULL AND rest_id(origin,'partner$')<>party THEN PERFORM a_raise_error('Payment: wrong partner'); END IF;
        IF rest_id(origin,'organization$') IS NOT NULL AND rest_id(origin,'organization$') IS DISTINCT FROM rest_id(d,'organization$') THEN
            PERFORM a_raise_error('Payment: wrong legal entity'); END IF;
        cur:=coalesce(cur,rest_id(origin,'currency$'));
        IF rest_id(origin,'currency$') IS NOT NULL AND cur<>rest_id(origin,'currency$') THEN PERFORM a_raise_error('Payment: wrong currency'); END IF;
        SELECT ref$ INTO STRICT role_id FROM rest_partner_type WHERE predefined_name$=role_name;
        by_doc:=rest_by_document(party,role_id,src);
        IF role_name='supplier$' AND EXISTS(SELECT FROM rest_receipt WHERE ref$=src) THEN
            recorded_item:=rest_receipt_item(origin);
            -- A payment can carry an expense classification even when the
            -- obligation has no item. Only two explicit items can conflict.
            IF recorded_item IS NOT NULL AND item IS NOT NULL AND item<>recorded_item THEN
                PERFORM a_raise_error(format('Payment: settlement item differs from receipt %s',origin->>'code$'));
            END IF;
            item:=recorded_item;
        ELSIF NOT (SELECT debt_items$ FROM rest_settings WHERE predefined_name$='value$') THEN
            item:=NULL;
        END IF;
        SELECT coalesce(sum(CASE WHEN is_debit$=positive THEN -currency_amount$ ELSE currency_amount$ END),0) INTO available
        FROM rest_partner_balance p WHERE active$ AND recorder$<>rec AND enterprise$=ent AND partner$=party AND partner_type$=role_id
            AND rest_id(to_jsonb(p),'basis$') IS NOT DISTINCT FROM CASE WHEN by_doc THEN src END AND rest_id(to_jsonb(p),'item$') IS NOT DISTINCT FROM item
            AND (cur IS NULL OR currency$=cur) AND rest_id(to_jsonb(p),'organization$') IS NOT DISTINCT FROM rest_id(d,'organization$')
            AND (period$,recorder$)<((d->>'date$')::timestamp,rec);
        SELECT coalesce(sum((data->>'currency_amount$')::numeric),0) INTO prior FROM pg_temp.rest_entries_work
            WHERE target='rest_partner_balance' AND rest_id(data,'partner$')=party AND rest_id(data,'basis$') IS NOT DISTINCT FROM CASE WHEN by_doc THEN src END
            AND rest_id(data,'item$') IS NOT DISTINCT FROM item AND (data->>'is_debit$')::boolean=positive;
        IF rest_source_limit(rest_id(d,'basis$'),CASE WHEN by_doc THEN src END,item,rec)<value+prior THEN
            PERFORM a_raise_error('Refund exceeds remaining return amount'); END IF;
        IF available<value+prior THEN PERFORM a_raise_error(format('Payment exceeds open debt %s',available-prior)); END IF;
        PERFORM rest_emit_debt(d||jsonb_build_object('currency$',cur),party,role_name,src,positive,value,item);
    ELSE
        PERFORM rest_debt(d,party,role_name,rec,positive,value,item);
    END IF;
END;
$$;

CREATE OR REPLACE FUNCTION rest_money(d jsonb,loc uuid,cur uuid,positive boolean,amount numeric,foreign_amount numeric) RETURNS void LANGUAGE plpgsql AS $$
DECLARE ent uuid:=rest_id(d,'enterprise$'); is_cash boolean; info jsonb;
BEGIN
    SELECT EXISTS(SELECT FROM rest_till WHERE ref$=loc AND owner$=ent AND NOT is_deleted$
        AND organization$=rest_id(d,'organization$') AND currency$=cur) INTO is_cash;
    IF NOT is_cash AND NOT EXISTS(SELECT FROM rest_bank_account WHERE ref$=loc AND owner$=rest_id(d,'organization$') AND currency$=cur AND NOT is_deleted$)
        OR d ? 'cash$' AND is_cash<>(d->>'cash$')::boolean OR amount<=0 OR foreign_amount<=0 THEN
        PERFORM a_raise_error('Cash: location, currency, legal entity or amount mismatch'); END IF;
    info:=jsonb_build_object('enterprise$',ent,'cash_location$',loc,'cash$',is_cash,'cash_item$',rest_id(d,'cash_item$'),'is_debit$',positive,'amount$',amount);
    PERFORM rest_emit('rest_funds',info);
    PERFORM rest_emit('rest_currency_funds',info||jsonb_build_object('currency$',cur,'currency_amount$',foreign_amount));
END;
$$;

CREATE OR REPLACE FUNCTION rest_cash(kind text,d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE incoming boolean:=kind='rest_cash_in'; op text; ent uuid:=rest_id(d,'enterprise$'); cur uuid:=rest_id(d,'currency$');
    loc uuid:=rest_id(d,'cash_location$'); dest uuid:=rest_id(d,'offset_location$'); src uuid:=rest_id(d,'transfer_from$');
    party uuid:=rest_id(d,'partner$'); role_name text; l jsonb; matched jsonb; total numeric:=(d->>'total$')::numeric;
    rate numeric:=(d->>'exchange_rate$')::numeric; amount numeric; paid numeric:=0; commission numeric; expected numeric;
BEGIN
    IF incoming THEN SELECT predefined_name$ INTO op FROM rest_income_operation WHERE ref$=rest_id(d,'operation$');
    ELSE SELECT predefined_name$ INTO op FROM rest_expense_operation WHERE ref$=rest_id(d,'operation$'); END IF;
    SELECT exchange_rate$/nullif(multiplier$,0) INTO expected FROM rest_exchange_rate WHERE currency$=cur AND period$<=(d->>'date$')::timestamp ORDER BY period$ DESC LIMIT 1;
    IF op IS NULL OR total<=0 OR rate<=0 OR rate IS DISTINCT FROM round(expected,4) THEN PERFORM a_raise_error('Cash: operation, amount or exchange rate invalid'); END IF;
    commission:=0;
    FOR l IN SELECT * FROM rest_rows(d,'commissions$') LOOP
        IF (d->>'commission$')::boolean IS NOT TRUE OR (l->>'amount$')::numeric<=0 THEN
            PERFORM a_raise_error('Invalid commission: enable commission and specify positive amounts');
        END IF;
        commission:=commission+(l->>'amount$')::numeric;
    END LOOP;
    IF commission>=total OR ((d->>'commission$')::boolean AND commission=0) THEN PERFORM a_raise_error('Invalid commission total'); END IF;
    PERFORM rest_money(d,loc,cur,incoming,round((total-commission)*rate,2),total-commission);
    IF incoming AND op='other$' AND rest_id(d,'basis$') IS NOT NULL THEN
        matched:=rest_require_basis(rest_id(d,'basis$'),d);
        IF matched ? 'accepted$' THEN
            IF NOT (matched->>'accepted$')::boolean OR loc IS DISTINCT FROM rest_id(matched,'till$') THEN
                PERFORM a_raise_error('Shift: use the till of an accepted shift'); END IF;
            SELECT sum(total$) INTO amount FROM rest_cash_in
                WHERE basis$=rest_id(d,'basis$') AND posted$ AND operation$=rest_id(d,'operation$');
            IF amount>(matched->>'cash_received$')::numeric THEN
                PERFORM a_raise_error('Shift: cash already handed over'); END IF;
        END IF;
    END IF;
    IF src IS NOT NULL AND op<>'transfer$' THEN PERFORM a_raise_error('Select the transfer operation'); END IF;
    IF op IN ('customer_receipt$','supplier_refund$','pay_supplier$','customer_refund$','dividends$') THEN
        IF rest_id(d,'basis$') IS NOT NULL AND op IN ('supplier_refund$','customer_refund$') THEN
            matched:=rest_require_basis(rest_id(d,'basis$'),d);
            IF rest_id(matched,'partner$') IS DISTINCT FROM party OR rest_id(matched,'organization$') IS DISTINCT FROM rest_id(d,'organization$') OR
                rest_id(matched,'currency$') IS DISTINCT FROM cur OR
                (incoming AND NOT EXISTS(SELECT FROM rest_supplier_return WHERE ref$=rest_id(d,'basis$'))) OR
                (NOT incoming AND NOT EXISTS(SELECT FROM rest_customer_return WHERE ref$=rest_id(d,'basis$')))
            THEN PERFORM a_raise_error('Refund: choose a matching return'); END IF;
        END IF;
        role_name:=CASE WHEN op='dividends$' THEN 'founder$' WHEN op IN ('customer_receipt$','customer_refund$') THEN 'customer$' ELSE 'supplier$' END;
        FOR l IN SELECT * FROM rest_rows(d,'payment_details$') LOOP
            amount:=(l->>'payment_amount$')::numeric;
            IF (l->>'multiplier$')::numeric<=0 OR (l->>'exchange_rate$')::numeric<>rate*(l->>'multiplier$')::numeric THEN
                PERFORM a_raise_error('Payment: invalid rate or multiplier'); END IF;
            IF op IN ('supplier_refund$','customer_refund$') AND rest_id(d,'basis$') IS NOT NULL AND rest_id(l,'settlement_document$') IS NULL THEN
                PERFORM a_raise_error('Refund: original settlement required'); END IF;
            PERFORM rest_payment(d,party,role_name,CASE WHEN op='dividends$' THEN rest_id(d,'basis$') ELSE rest_id(l,'settlement_document$') END,incoming,amount,rest_id(l,'item$'));
            paid:=paid+amount;
        END LOOP;
        IF paid<>total THEN PERFORM a_raise_error('Payment breakdown must equal total'); END IF;
    ELSIF op IN ('advance$','advance_refund$') THEN
        IF rest_id(d,'person$') IS NULL THEN PERFORM a_raise_error('Advance: person required'); END IF;
        PERFORM rest_emit('rest_advances',jsonb_build_object('enterprise$',ent,'person$',rest_id(d,'person$'),'is_debit$',NOT incoming,'amount$',total));
    ELSIF op='payroll$' THEN
        IF rest_id(d,'basis$') IS NOT NULL THEN matched:=rest_require_basis(rest_id(d,'basis$'),d); END IF;
        FOR l IN SELECT * FROM rest_rows(d,'payroll$') LOOP
            PERFORM rest_wage(d,l,rest_id(l,'employee$'),false);
            paid:=paid+(l->>'amount$')::numeric;
        END LOOP;
        IF paid<>total THEN PERFORM a_raise_error('Payroll breakdown must equal total'); END IF;
    ELSIF op='transfer$' THEN
        IF dest IS NULL OR dest=loc THEN PERFORM a_raise_error('Transfer: second location required'); END IF;
        IF src IS NOT NULL THEN
            matched:=rest_require_basis(src,d);
            IF rest_id(matched,'transfer_from$') IS NOT NULL OR NOT EXISTS (
                SELECT FROM rest_income_operation WHERE NOT incoming AND ref$=rest_id(matched,'operation$') AND predefined_name$='transfer$'
                UNION ALL SELECT FROM rest_expense_operation WHERE incoming AND ref$=rest_id(matched,'operation$') AND predefined_name$='transfer$')
                OR rest_id(matched,'cash_location$') IS DISTINCT FROM dest OR rest_id(matched,'offset_location$') IS DISTINCT FROM loc
                OR rest_id(matched,'currency$')<>cur OR (matched->>'total$')::numeric<>total OR
                EXISTS(SELECT FROM rest_cash_in WHERE posted$ AND transfer_from$=src AND ref$<>rest_id(d,'ref$')) OR
                EXISTS(SELECT FROM rest_cash_out WHERE posted$ AND transfer_from$=src AND ref$<>rest_id(d,'ref$'))
            THEN PERFORM a_raise_error('Unmatched or duplicate transfer'); END IF;
        END IF;
    ELSIF op IN ('currency_sale$','currency_purchase$') THEN
        amount:=(d->>'purchase_amount$')::numeric;
        IF rest_id(d,'purchase_currency$')=cur OR round(amount*(d->>'purchase_rate$')::numeric,2)<>round(total*rate,2) THEN PERFORM a_raise_error('Currency amounts mismatch'); END IF;
        PERFORM rest_money(d||jsonb_build_object('cash$',d->'offset_cash$'),dest,rest_id(d,'purchase_currency$'),NOT incoming,round(total*rate,2),amount);
    ELSIF op='other$' AND (SELECT sum((v->>'amount$')::numeric) FROM rest_rows(d,CASE WHEN incoming THEN 'other_income$' ELSE 'other_expenses$' END) v) IS DISTINCT FROM total THEN
        PERFORM a_raise_error('Other cash items must equal total');
    END IF;
END;
$$;

CREATE OR REPLACE FUNCTION rest_wage(d jsonb,l jsonb,person uuid,positive boolean) RETURNS void LANGUAGE plpgsql AS $$
DECLARE month_start timestamp:=date_trunc('month',coalesce((l->>'accrual_period$')::timestamp,(d->>'accrual_period$')::timestamp));
    amt numeric:=(l->>'amount$')::numeric;
BEGIN
    IF NOT (SELECT payroll_period$ FROM rest_settings WHERE predefined_name$='value$') THEN
        month_start:='0001-01-01';
    ELSIF month_start IS NULL OR month_start<='0001-01-01' THEN PERFORM a_raise_error('Payroll month required');
    END IF;
    IF person IS NULL OR amt<=0 THEN PERFORM a_raise_error('Payroll: employee, period and positive amount required'); END IF;
    PERFORM rest_emit('rest_payroll_balance',jsonb_build_object('enterprise$',rest_id(d,'enterprise$'),'department$',coalesce(rest_id(l,'department$'),rest_id(d,'department$')),
        'employee$',person,'accrual_period$',month_start,'is_debit$',positive,'amount$',amt,'accrual_type$',rest_id(l,'accrual_type$')));
END;
$$;

CREATE OR REPLACE FUNCTION rest_staff(kind text,d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE ent uuid:=rest_id(d,'enterprise$'); dep uuid:=rest_id(d,'department$'); rec uuid:=rest_id(d,'ref$');
    person uuid; pos uuid; day timestamp; started timestamp:=(d->>'date$')::timestamp;
    l jsonb; h jsonb; info jsonb; last_reason text; reason uuid; hire boolean:=kind='rest_hiring';
    hours numeric; paid numeric:=0; amount numeric; external boolean:=(d->>'external_payment$')::boolean;
BEGIN
    IF kind='rest_payroll' AND rest_id(d,'basis$') IS NOT NULL THEN PERFORM rest_check_earnings(d); END IF;
    FOR l IN SELECT * FROM rest_rows(d,CASE WHEN kind='rest_timesheet' THEN 'days$' ELSE 'employees$' END) LOOP
        person:=coalesce(rest_id(l,'person$'),rest_id(l,'employee$')); pos:=rest_id(l,'position$');
        IF person IS NULL OR (kind<>'rest_inspection' AND pos IS NULL) THEN PERFORM a_raise_error('Staff: person and position required'); END IF;
        info:=jsonb_build_object('enterprise$',ent,'department$',dep,'employee$',person,'position$',pos);
        IF kind='rest_inspection' THEN
            day:=(l->>'inspection_date$')::date;
            IF day<='0001-01-01' OR (l->>'expiration$')::timestamp<day OR rest_id(l,'inspection$') IS NULL THEN PERFORM a_raise_error('Invalid inspection dates or type'); END IF;
            PERFORM rest_emit('rest_inspection_history',info||jsonb_build_object('inspection$',rest_id(l,'inspection$'),'period$',day,'expiration$',l->'expiration$'));
        ELSIF kind IN ('rest_hiring','rest_dismissal') THEN
            day:=(d->>CASE WHEN hire THEN 'hire_date$' ELSE 'dismissal_date$' END)::date;
            IF day<='0001-01-01' THEN PERFORM a_raise_error('Employment date required'); END IF;
            SELECT r.predefined_name$ INTO last_reason FROM rest_employee e JOIN rest_change_reason r ON r.ref$=e.reason$
                WHERE enterprise$=ent AND employee$=person AND position$=pos AND period$<=day AND active$ AND recorder$<>rec ORDER BY period$ DESC LIMIT 1;
            IF hire=coalesce(last_reason='hiring$',false) THEN PERFORM a_raise_error('Position already occupied or employee not hired'); END IF;
            SELECT ref$ INTO STRICT reason FROM rest_change_reason WHERE predefined_name$=CASE WHEN hire THEN 'hiring$' ELSE 'dismissal$' END;
            IF hire AND (d->>'external_staff$')::boolean AND rest_id(d,'partner$') IS NULL THEN PERFORM a_raise_error('External employer required'); END IF;
            PERFORM rest_emit('rest_employee',info||l||jsonb_build_object('reason$',reason,'period$',day,'external_partner$',rest_id(d,'partner$')));
        ELSIF kind='rest_timesheet' THEN
            IF (l->>'norm$')::numeric<=0 THEN PERFORM a_raise_error('Monthly norm required'); END IF;
            PERFORM rest_emit('rest_labor_norm',info||jsonb_build_object('period$',date_trunc('month',started),'norm$',l->'norm$'));
            FOR h IN SELECT * FROM rest_rows(l,'hours$') LOOP
                day:=(h->>'date$')::date; hours:=(h->>'hours$')::numeric;
                IF hours=0 THEN CONTINUE; END IF;
                SELECT r.predefined_name$ INTO last_reason FROM rest_employee e JOIN rest_change_reason r ON r.ref$=e.reason$
                    WHERE enterprise$=ent AND employee$=person AND position$=pos AND period$<=day AND active$ ORDER BY period$ DESC LIMIT 1;
                IF last_reason IS DISTINCT FROM 'hiring$' OR date_trunc('month',day)<>date_trunc('month',started) OR hours<0 OR hours>24 OR
                    EXISTS(SELECT FROM pg_temp.rest_entries_work WHERE target='rest_work_hours' AND rest_id(data,'employee$')=person
                        AND rest_id(data,'position$')=pos AND (data->>'period$')::date=day)
                THEN PERFORM a_raise_error('Timesheet: invalid day, employment or duplicate hours'); END IF;
                PERFORM rest_emit('rest_work_hours',info||jsonb_build_object('period$',day,'hours_worked$',hours));
            END LOOP;
        ELSE
            amount:=(l->>'amount$')::numeric;
            IF rest_id(l,'accrual_type$') IS NULL OR rest_id(d,'basis$') IS NULL AND round((l->>'quantity$')::numeric*(l->>'rate$')::numeric,2)<>amount THEN PERFORM a_raise_error('Payroll rate mismatch'); END IF;
            PERFORM rest_wage(d,l,person,true);
            IF external THEN PERFORM rest_wage(d,l,person,false); END IF;
            paid:=paid+amount;
        END IF;
    END LOOP;
    IF NOT EXISTS(TABLE pg_temp.rest_entries_work) THEN PERFORM a_raise_error(kind||': employees required'); END IF;
    IF kind='rest_payroll' THEN
        SELECT paid+coalesce(sum((v->>'amount$')::numeric),0) INTO paid FROM rest_rows(d,'commissions$') v;
        IF paid<>(d->>'total$')::numeric THEN PERFORM a_raise_error('Payroll total mismatch'); END IF;
        IF external THEN PERFORM rest_debt(d,rest_id(d,'partner$'),'supplier$',rec,true,paid,rest_id(d,'expense_item$')); END IF;
    END IF;
END;
$$;

CREATE OR REPLACE FUNCTION rest_other(kind text,d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE rec uuid:=rest_id(d,'ref$'); ent uuid:=rest_id(d,'enterprise$'); op text; role_name text;
    l jsonb; section text; amount numeric; value numeric:=0; total numeric:=(d->>'total$')::numeric; source_doc jsonb;
BEGIN
    CASE kind
    WHEN 'rest_opening' THEN
        SELECT predefined_name$ INTO op FROM rest_opening_operation WHERE ref$=rest_id(d,'operation$');
        IF op IS NULL THEN PERFORM a_raise_error('Opening operation required'); END IF;
        section:=CASE WHEN op='advance_balances$' THEN 'employee_balances$' ELSE op END;
        IF EXISTS(SELECT FROM unnest(ARRAY['goods$','partner_balances$','cash_balances$','employee_balances$']) k
            WHERE k<>section AND EXISTS(SELECT FROM rest_rows(d,k))) THEN PERFORM a_raise_error('Opening: only one operation per document'); END IF;
        FOR l IN SELECT * FROM rest_rows(d,section) LOOP
            amount:=(l->>'amount$')::numeric; value:=value+amount;
            CASE op
            WHEN 'partner_balances$' THEN
                SELECT predefined_name$ INTO role_name FROM rest_partner_type WHERE ref$=rest_id(d,'partner_type$');
                IF role_name IS NULL THEN PERFORM a_raise_error('Opening: partner type required'); END IF;
                PERFORM rest_debt(d,rest_id(l,'partner$'),role_name,rec,(amount>0)<>(role_name='customer$'),abs(amount),rest_id(l,'item$'));
            WHEN 'cash_balances$' THEN
                PERFORM rest_money(d,rest_id(l,'cash_location$'),rest_id(l,'currency$'),amount>0,abs(amount),abs((l->>'currency_amount$')::numeric));
            WHEN 'employee_balances$' THEN PERFORM rest_wage(d,l||jsonb_build_object('amount$',abs(amount)),rest_id(l,'employee$'),amount>0);
            WHEN 'advance_balances$' THEN
                PERFORM rest_emit('rest_advances',jsonb_build_object('enterprise$',ent,'person$',rest_id(l,'employee$'),'amount$',abs(amount),'is_debit$',amount>0));
            ELSE NULL;
            END CASE;
        END LOOP;
        IF NOT EXISTS(SELECT FROM rest_rows(d,section)) THEN PERFORM a_raise_error('Opening: empty section'); END IF;
    WHEN 'rest_dividends' THEN
        FOR l IN SELECT * FROM rest_rows(d,'accruals$') LOOP
            amount:=(l->>'amount$')::numeric; value:=value+amount;
            PERFORM rest_debt(d,rest_id(l,'founder$'),'founder$',rec,true,amount);
        END LOOP;
    WHEN 'rest_expense_report' THEN
        IF rest_id(d,'employee$') IS NULL THEN PERFORM a_raise_error('Accountable person required'); END IF;
        FOR l IN SELECT * FROM rest_rows(d,'operations$') LOOP
            amount:=(l->>'amount$')::numeric; value:=value+amount;
            SELECT predefined_name$ INTO op FROM rest_advance_operation WHERE ref$=rest_id(l,'operation$');
            IF op IS NULL OR amount<=0 THEN PERFORM a_raise_error('Invalid expense report operation'); END IF;
            IF op<>'supplier_payment$' AND rest_id(l,'supplier$') IS NOT NULL OR
               op NOT IN ('receipt$','supplier_payment$') AND rest_id(l,'basis$') IS NOT NULL OR
               op NOT IN ('expense$','supplier_payment$') AND rest_id(l,'item$') IS NOT NULL OR
               op<>'payroll$' AND (rest_id(l,'payee$') IS NOT NULL OR (l->>'accrual_period$')::date>'0001-01-01')
                THEN PERFORM a_raise_error('Expense report: fields conflict with operation'); END IF;
            IF op='supplier_payment$' THEN
                IF NOT EXISTS(SELECT FROM rest_partner WHERE ref$=rest_id(l,'supplier$') AND supplier$ AND NOT is_deleted$)
                THEN PERFORM a_raise_error('Choose an active supplier'); END IF;
                IF rest_id(l,'basis$') IS NOT NULL THEN
                    source_doc:=rest_require_basis(rest_id(l,'basis$'),d);
                    IF source_doc ? 'partner_balances$' AND NOT EXISTS(SELECT FROM rest_rows(source_doc,'partner_balances$') x
                        WHERE rest_id(x,'partner$')=rest_id(l,'supplier$') AND (rest_id(l,'item$') IS NULL OR rest_id(x,'item$')=rest_id(l,'item$')))
                    THEN PERFORM a_raise_error('Opening balance: supplier or item mismatch'); END IF;
                END IF;
                PERFORM rest_payment(d,rest_id(l,'supplier$'),'supplier$',rest_id(l,'basis$'),false,amount,rest_id(l,'item$'));
            ELSIF op='payroll$' THEN PERFORM rest_wage(d,l,rest_id(l,'payee$'),false);
            ELSIF op='receipt$' THEN
                source_doc:=rest_require_basis(rest_id(l,'basis$'),d);
                IF NOT EXISTS(SELECT FROM rest_receipt WHERE ref$=rest_id(l,'basis$') AND organization$=rest_id(d,'organization$'))
                THEN PERFORM a_raise_error('Choose a goods receipt of this legal entity'); END IF;
            ELSIF NOT EXISTS(SELECT FROM rest_expense_item WHERE ref$=rest_id(l,'item$') AND NOT is_group$ AND NOT is_deleted$) THEN PERFORM a_raise_error('Expense item required'); END IF;
        END LOOP;
        PERFORM rest_emit('rest_advances',jsonb_build_object('enterprise$',ent,'person$',rest_id(d,'employee$'),'amount$',value,'is_debit$',false));
    WHEN 'rest_offset' THEN
        SELECT predefined_name$ INTO role_name FROM rest_partner_type WHERE ref$=rest_id(d,'partner_type$');
        PERFORM rest_payment(d,rest_id(d,'partner$'),role_name,rest_id(d,'basis$'),role_name='customer$',total,rest_id(d,'item$'));
        FOR l IN SELECT * FROM rest_rows(d,'partners$') LOOP
            SELECT predefined_name$ INTO role_name FROM rest_partner_type WHERE ref$=rest_id(l,'partner_type$');
            amount:=(l->>'amount$')::numeric; value:=value+amount;
            PERFORM rest_payment(d,rest_id(l,'partner$'),role_name,rest_id(l,'basis$'),role_name='customer$',amount,rest_id(l,'item$'));
        END LOOP;
        SELECT value+coalesce(sum((x->>'amount$')::numeric),0) INTO value FROM rest_rows(d,'costs$') x;
    WHEN 'rest_cash_plan','rest_profit_plan' THEN
        IF rest_id(d,'interval$') IS NULL OR (d->>'plan_start$')::timestamp<='0001-01-01' THEN PERFORM a_raise_error('Plan interval and start date required'); END IF;
        FOREACH section IN ARRAY ARRAY['income$','expenditure$'] LOOP
            FOR l IN SELECT * FROM rest_rows(d,section) LOOP
                IF coalesce(rest_id(l,'income_item$'),rest_id(l,'expense_item$'),rest_id(l,'cash_flow_item$')) IS NULL THEN PERFORM a_raise_error('Missing plan item'); END IF;
                value:=value+(l->>'amount$')::numeric;
            END LOOP;
        END LOOP;
    WHEN 'rest_banquet' THEN
        PERFORM rest_banquet_advance(d,NULL);
        IF (d->>'guests$')::numeric<=0 OR (d->>'event_date$')::timestamp<='0001-01-01' THEN PERFORM a_raise_error('Banquet: date and guests required'); END IF;
        FOR l IN SELECT * FROM rest_rows(d,'goods$') LOOP
            amount:=round((l->>'quantity$')::numeric*(l->>'gross_price$')::numeric,2);
            IF amount<>(l->>'gross_total$')::numeric THEN PERFORM a_raise_error('Banquet: invalid price or quantity'); END IF;
            value:=value+amount;
        END LOOP;
    WHEN 'rest_write_off','rest_surplus' THEN
        SELECT sum(amount_) INTO value FROM (SELECT f.amount amount_ FROM pg_temp.rest_flow f) a;
        IF rest_id(d,'inventory$') IS NOT NULL THEN
            source_doc:=rest_require_basis(rest_id(d,'inventory$'),d);
            IF NOT (source_doc->>'separate_acts$')::boolean OR rest_id(source_doc,'warehouse$')<>rest_id(d,'warehouse$') THEN
                PERFORM a_raise_error('Inventory already adjusted or different warehouse'); END IF;
            FOR l IN SELECT * FROM rest_rows(d,'goods$') LOOP
                SELECT ((x.line->>'actual_quantity$')::numeric-(x.line->>'book_quantity$')::numeric)*
                    CASE WHEN kind='rest_surplus' THEN 1 ELSE -1 END INTO amount FROM rest_lines(source_doc) x
                    WHERE rest_id(x.line,'line_key$')=rest_id(l,'source_line$') AND rest_id(x.line,'sku$')=rest_id(l,'sku$')
                    AND rest_id(x.line,'uom$')=rest_id(l,'uom$') AND rest_counted_line(source_doc,x.section,x.line);
                EXECUTE format('SELECT sum(g.quantity$) FROM %I t,unnest(t.goods$) g WHERE posted$ AND inventory$=$1 AND g.source_line$=$2',kind)
                    INTO total USING rest_id(d,'inventory$'),rest_id(l,'source_line$');
                IF amount IS NULL OR total>amount THEN PERFORM a_raise_error('Act exceeds inventory difference'); END IF;
            END LOOP;
            total:=(d->>'total$')::numeric;
        END IF;
        IF (d->>'charge_employee$')::boolean THEN PERFORM rest_wage(d,jsonb_build_object('amount$',value),rest_id(d,'employee$'),false); END IF;
        IF NOT (d->>'specify_cost$')::boolean THEN RETURN; END IF;
    END CASE;
    IF total IS DISTINCT FROM value OR value=0 THEN PERFORM a_raise_error(format('%s total expected %s',kind,value)); END IF;
END;
$$;

CREATE OR REPLACE FUNCTION rest_alcohol(kind text,d jsonb,l jsonb,product uuid,units numeric,positive boolean,source_id uuid)
RETURNS void LANGUAGE plpgsql AS $$
DECLARE options rest_settings; a uuid; info jsonb; batch uuid; supplier uuid; ent uuid:=rest_id(d,'enterprise$'); candidates int;
BEGIN
    SELECT rest_id(to_jsonb(s),'alcohol_type$') INTO a FROM rest_sku s WHERE ref$=product;
    IF a IS NULL THEN RETURN; END IF;
    SELECT * INTO STRICT options FROM rest_settings WHERE predefined_name$='value$';
    IF NOT options.alcohol_declaration$ THEN RETURN; END IF;
    IF kind='rest_shift' THEN PERFORM a_raise_error('Direct alcohol issue is not available for a shift'); END IF;
    IF positive AND kind<>'rest_customer_return' THEN
        supplier:=coalesce(rest_id(l,'supplier$'),rest_id(d,'partner$'));
        IF supplier IS NULL OR rest_id(d,'organization$') IS NULL THEN PERFORM a_raise_error('Alcohol declaration: supplier and legal entity required'); END IF;
        info:=jsonb_build_object('enterprise$',ent,'organization$',rest_id(d,'organization$'),'supplier$',supplier,'manufacturer$',l->'manufacturer$',
            'importer$',rest_id(l,'importer$'),'batch$',rest_id(d,'ref$'),'alcohol_type$',a,'sku$',CASE WHEN options.alcohol_by_sku$ THEN product END,
            'customs_number$',l->'customs_number$','source_number$',d->'source_number$');
    ELSE
        SELECT count(*),jsonb_agg(v)->0 INTO candidates,info FROM (
            SELECT DISTINCT to_jsonb(m)-ARRAY['recorder$','active$','is_debit$','period$','rn$','quantity$'] v
            FROM rest_alcohol_movement m WHERE m.active$ AND m.enterprise$=ent AND m.organization$=rest_id(d,'organization$') AND m.alcohol_type$=a
                AND (NOT options.alcohol_by_sku$ OR m.sku$=product) AND m.is_debit$<>positive
                AND (source_id IS NULL OR m.recorder$=source_id) AND m.recorder$<>rest_id(d,'ref$')
                AND (m.period$,m.recorder$)<((d->>'date$')::timestamp,rest_id(d,'ref$'))
        ) a1;
        IF candidates<>1 THEN PERFORM a_raise_error('Alcohol declaration: choose a single source batch'); END IF;
    END IF;
    PERFORM rest_emit('rest_alcohol_movement',info||jsonb_build_object('is_debit$',positive,'quantity$',units));
END;
$$;

-- Lock on the sale/shift is already held. Validate fulfilment before stock, so
-- competing outputs cannot consume the second check's ingredients.
-- The picker and the write path must agree about implicit direct issues.
CREATE OR REPLACE FUNCTION rest_needs_output(sold jsonb) RETURNS boolean LANGUAGE sql STABLE AS $$
    SELECT rest_id(sold,'component_of$') IS NULL AND coalesce(
        (SELECT predefined_name$='production$' FROM rest_issue_method WHERE ref$=rest_id(sold,'issue_method$')),
        (SELECT t.predefined_name$='bundle$' FROM rest_sku s JOIN rest_sku_type t ON s.sku_type$=t.ref$
         WHERE s.ref$=coalesce(rest_id(sold,'sku$'),rest_id(sold,'stock_sku$'))),false)
$$;

CREATE OR REPLACE FUNCTION rest_output_reserved(sid uuid, sale_key uuid, product uuid, skip_id uuid)
RETURNS numeric LANGUAGE sql STABLE AS $$
    SELECT coalesce(sum(rest_qty(product,u,q)),0) FROM (
        SELECT x.uom$ u,x.quantity$ q FROM rest_output h,unnest(h.outputs$) x
        WHERE h.posted$ AND h.ref$ IS DISTINCT FROM skip_id AND (h.sale$=sid OR h.shift$=sid) AND x.sale_line$=sale_key
        UNION ALL
        SELECT g.uom$,g.quantity$ FROM rest_customer_return h,unnest(h.goods$) g
        WHERE h.posted$ AND h.ref$ IS DISTINCT FROM skip_id AND h.sale$=sid AND g.sale_line$=sale_key
    ) reservations
$$;

CREATE OR REPLACE FUNCTION rest_output_limit(d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE sid uuid:=coalesce(rest_id(d,'sale$'),rest_id(d,'shift$')); basis jsonb; row_data jsonb; sold jsonb;
    product uuid; sale_key uuid; used numeric;
BEGIN
    IF num_nonnulls(rest_id(d,'sale$'),rest_id(d,'shift$'))<>1 THEN PERFORM a_raise_error('Output: select one sale or shift'); END IF;
    basis:=rest_require_basis(sid,d);
    FOR row_data IN SELECT * FROM rest_rows(d,'outputs$') LOOP
        sale_key:=rest_id(row_data,'sale_line$');
        product:=rest_id(row_data,'sku$');
        SELECT line INTO sold FROM rest_lines(basis) WHERE rest_id(line,'line_key$')=sale_key;
        IF sold IS NULL OR coalesce(rest_id(sold,'sku$'),rest_id(sold,'stock_sku$')) IS DISTINCT FROM product OR
            NOT rest_needs_output(sold)
        THEN PERFORM a_raise_error('Output: choose a production line of the source sale'); END IF;
        used:=rest_output_reserved(sid,sale_key,product,NULL);
        IF used>rest_qty(product,rest_id(sold,'uom$'),(sold->>'quantity$')::numeric) THEN PERFORM a_raise_error('Output exceeds sold quantity'); END IF;
    END LOOP;
END;
$$;

-- Both the direct variance and the separate acts consume the same physical rows.
CREATE OR REPLACE FUNCTION rest_counted_line(d jsonb,section text,l jsonb) RETURNS boolean LANGUAGE sql IMMUTABLE AS $$
    SELECT section='components$' OR (section='stock$' AND l->>'parent_id$' IS NULL AND NOT EXISTS(
        SELECT FROM rest_rows(d,'stock$') n WHERE (n->>'parent_id$')::int=(
            SELECT ordinality FROM rest_rows(d,'stock$') WITH ORDINALITY a(val,ordinality) WHERE val=l)))
$$;

-- Validate the complete affected ledgers after replacement, including the old dimensions.
-- An advance is a separate operation. Only settlements must stop at zero.
CREATE OR REPLACE FUNCTION rest_check_limits(parties uuid[],people uuid[]) RETURNS void LANGUAGE plpgsql AS $$
DECLARE conflict uuid; label text;
BEGIN
    IF cardinality(parties)>0 THEN
        PERFORM rest_check_pooled_advances(parties);
        WITH ledger AS (
            SELECT b.*,sum(CASE WHEN is_debit$ THEN currency_amount$ ELSE -currency_amount$ END)
            OVER (PARTITION BY enterprise$,organization$,currency$,partner$,partner_type$,basis$,item$
                  ORDER BY period$,recorder$) AS balance
            FROM rest_partner_balance b WHERE active$ AND partner$=ANY(parties)
        )
        SELECT recorder$ INTO conflict FROM ledger b WHERE
          (CASE WHEN is_debit$ THEN balance>0 ELSE balance<0 END) AND (
            EXISTS(SELECT FROM rest_offset WHERE ref$=b.recorder$) OR
            EXISTS(SELECT FROM rest_expense_report WHERE ref$=b.recorder$) OR
            EXISTS(SELECT FROM rest_cash_out c,unnest(c.payment_details$) p
                WHERE c.ref$=b.recorder$ AND (rest_id(to_jsonb(p),'settlement_document$') IS NOT NULL OR rest_id(to_jsonb(c),'basis$') IS NOT NULL)) OR
            EXISTS(SELECT FROM rest_cash_in c,unnest(c.payment_details$) p
                WHERE c.ref$=b.recorder$ AND (rest_id(to_jsonb(p),'settlement_document$') IS NOT NULL OR rest_id(to_jsonb(c),'basis$') IS NOT NULL))
          ) ORDER BY period$,recorder$ LIMIT 1;
        IF conflict IS NOT NULL THEN
            PERFORM a_raise_error('Payment exceeds open debt');
        END IF;
    END IF;
    IF cardinality(people)>0 THEN
        WITH ledger AS (
            SELECT b.*,sum(CASE WHEN is_debit$ THEN amount$ ELSE -amount$ END)
            OVER (PARTITION BY enterprise$,department$,employee$,accrual_period$ ORDER BY period$,recorder$) AS balance
            FROM rest_payroll_balance b WHERE active$ AND employee$=ANY(people)
        ) SELECT recorder$ INTO conflict FROM ledger b WHERE NOT is_debit$ AND balance<0 AND (
            EXISTS(SELECT FROM rest_cash_out c WHERE c.ref$=b.recorder$) OR
            EXISTS(SELECT FROM rest_expense_report e WHERE e.ref$=b.recorder$))
            ORDER BY period$,recorder$ LIMIT 1;
        IF conflict IS NOT NULL THEN PERFORM a_raise_error('Payment exceeds accrued payroll'); END IF;
    END IF;
END $$;

CREATE OR REPLACE FUNCTION rest_check_days(d jsonb,previous jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE dep uuid; work_day date;
BEGIN
    WITH affected AS (
        SELECT rest_id(obj,'enterprise$') ent,rest_id(e,'person$') person,rest_id(e,'position$') pos
        FROM (VALUES (d),(previous)) versions(obj),LATERAL rest_rows(obj,'employees$') e
    )
    SELECT w.recorder$,w.period$ INTO dep,work_day FROM rest_work_hours w
    JOIN affected ON (w.enterprise$,w.employee$,w.position$)=(ent,person,pos)
    LEFT JOIN LATERAL (SELECT e.reason$,e.department$ FROM rest_employee e WHERE e.active$ AND
        (e.enterprise$,e.employee$,e.position$)=(ent,person,pos) AND e.period$<=w.period$
        ORDER BY e.period$ DESC,e.recorder$ DESC LIMIT 1) actual ON true
    LEFT JOIN rest_change_reason r ON r.ref$=actual.reason$
    WHERE w.active$ AND (r.predefined_name$ IS DISTINCT FROM 'hiring$' OR actual.department$ IS DISTINCT FROM w.department$)
    ORDER BY w.period$ LIMIT 1;
    IF dep IS NOT NULL THEN PERFORM a_raise_error(format('Timesheet %s (%s) requires employment on %s',rest_document(dep)->>'code$',dep,work_day)); END IF;
END $$;

CREATE OR REPLACE FUNCTION rest_recipe_history(d jsonb,previous jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE cycle_day timestamp; product uuid;
BEGIN
    -- Only a cycle containing the changed SKU can be new. Include restoration of a prior version.
    WITH RECURSIVE walk(dt,root,sku) AS (
        SELECT DISTINCT r.period$,k,k FROM rest_active_recipe r CROSS JOIN unnest(ARRAY[rest_id(d,'sku$'),rest_id(previous,'sku$')]) k
        WHERE r.active$ AND k IS NOT NULL AND r.period$>=date_trunc('day',least((d->>'date$')::timestamp,(previous->>'date$')::timestamp))
        UNION
        SELECT w.dt,w.root,g.sku$ FROM walk w
        CROSS JOIN LATERAL (SELECT recipe$ FROM rest_active_recipe WHERE active$ AND sku$=w.sku AND period$<=w.dt ORDER BY period$ DESC LIMIT 1) v
        JOIN rest_recipe h ON h.ref$=v.recipe$ CROSS JOIN LATERAL unnest(h.ingredients$) g
    )
    SELECT dt,root INTO cycle_day,product FROM walk w
    CROSS JOIN LATERAL (SELECT recipe$ FROM rest_active_recipe WHERE active$ AND sku$=w.sku AND period$<=w.dt ORDER BY period$ DESC LIMIT 1) v
    JOIN rest_recipe h ON h.ref$=v.recipe$ CROSS JOIN LATERAL unnest(h.ingredients$) g
    WHERE g.sku$=w.root ORDER BY dt LIMIT 1;
    IF product IS NOT NULL THEN PERFORM a_raise_error(format('Recipe cycle for %s on %s',product,cycle_day)); END IF;
END $$;

-- Unit prices remain those of the sale. Gross and net amounts carry the
-- residual cents from discounts and tax, even when unit price * units cannot.
CREATE OR REPLACE FUNCTION rest_return_values(sid uuid) RETURNS void LANGUAGE plpgsql AS $$
DECLARE bad record;
BEGIN
    IF sid IS NULL THEN RETURN; END IF;
    -- Reject a backdated change instead of silently repricing another recorder.
    WITH parts AS (
        SELECT doc,code,row_id,lot,round(value_issued*(prior+units)/issued,2)-round(value_issued*prior/issued,2) cost
        FROM rest_return_costs(sid)
    ), expected AS (
        SELECT doc,code,row_id,sum(cost) cost FROM parts GROUP BY doc,code,row_id
    ), losses AS (
        -- A write-off has no M17. Compare both M11 legs as multisets: there
        -- is no line key and identical SKUs can occur more than once.
        SELECT e.doc,b.enterprise$,b.department$,g.stock_sku$,b.expense_item$,
            sign_*rest_qty(g.stock_sku$,g.uom$,g.quantity$) qty,
            CASE WHEN sign_<0 THEN -g.gross_total$ ELSE 0 END amount,sign_*e.cost cost
        FROM expected e JOIN rest_customer_return b ON b.ref$=e.doc CROSS JOIN LATERAL unnest(b.goods$) g
        CROSS JOIN (VALUES (-1),(1)) signs(sign_) WHERE b.write_off$ AND g.line_key$=e.row_id
    ), posted_losses AS (
        SELECT m.recorder$,m.enterprise$,m.department$,m.sku$,m.expense_item$,m.quantity$,m.amount$,m.cost$
        FROM rest_sales m JOIN rest_customer_return b ON b.ref$=m.recorder$
        WHERE m.active$ AND b.sale$=sid AND b.write_off$ AND b.posted$
    ), changed AS (
        (TABLE losses EXCEPT ALL TABLE posted_losses) UNION ALL (TABLE posted_losses EXCEPT ALL TABLE losses)
    )
    SELECT e.doc,e.code,CASE WHEN NOT b.write_off$ THEN e.row_id END AS row_id
    INTO bad FROM expected e JOIN rest_customer_return b ON b.ref$=e.doc
    WHERE (b.write_off$ AND EXISTS(SELECT FROM changed WHERE doc=e.doc))
       OR (NOT b.write_off$ AND (e.cost IS DISTINCT FROM
        (SELECT sum(c.cost$) FROM rest_stock_cost c WHERE c.recorder$=e.doc AND c.line_key$=e.row_id AND c.active$)
        OR EXISTS(SELECT FROM parts p JOIN rest_series_cost c
            ON c.recorder$=p.doc AND c.line_key$=p.row_id AND c.series$=p.lot AND c.active$
            WHERE p.doc=e.doc AND p.row_id=e.row_id GROUP BY p.lot,p.cost HAVING sum(c.cost$) IS DISTINCT FROM p.cost)))
    ORDER BY b.date$,b.ref$,e.row_id LIMIT 1;
    IF FOUND THEN
        IF rest_doc_ref_allowed(a_current_user_ref(),bad.doc,false) THEN
            -- M11 has no line key. A mismatch identifies the document only.
            PERFORM a_raise_error(format('Cancel dependent return %s first: cost changes%s',bad.code,
                CASE WHEN bad.row_id IS NULL THEN ' on write-off' ELSE ' on line '||bad.row_id END));
        END IF;
        PERFORM a_raise_error('Cancel dependent return first');
    END IF;
    SELECT e.doc,h.code$ INTO bad FROM rest_return_debts(sid) e JOIN rest_customer_return h ON h.ref$=e.doc
    WHERE NOT EXISTS (SELECT FROM rest_partner_balance m WHERE m.active$ AND m.recorder$=e.doc AND to_jsonb(m) @> e.movement)
    ORDER BY h.date$,h.ref$ LIMIT 1;
    IF FOUND THEN
        IF rest_doc_ref_allowed(a_current_user_ref(),bad.doc,false) THEN
            PERFORM a_raise_error(format('Cancel dependent return %s first: accounting amount changes',bad.code$));
        END IF;
        PERFORM a_raise_error('Cancel dependent return first');
    END IF;
    WITH parts AS (
        SELECT h.ref$,h.date$,h.code$,g.line_key$,g.stock_sku$,g.gross_total$,g.net_total$,g.vat$,g.vat_rate$,
            rest_qty(g.stock_sku$,g.uom$,g.quantity$) q, g.gross_price$,g.net_price$,g.uom$,
            coalesce(rest_id(to_jsonb(g),'sale_line$'),(SELECT a.source_line$ FROM unnest(h.allocations$) a
                WHERE a.line_key$=g.line_key$ LIMIT 1)) AS original
        FROM rest_customer_return h,unnest(h.goods$) g WHERE h.posted$ AND h.sale$=sid
    ), totals AS (
        SELECT p.*,sum(q) OVER(PARTITION BY original ORDER BY date$,ref$,line_key$) cumulative
        FROM parts p
    ), sold AS (
        SELECT g.*,rest_qty(g.stock_sku$,g.uom$,g.quantity$) units FROM rest_sale s,unnest(s.goods$) g
        WHERE s.ref$=sid AND s.posted$
    )
    SELECT t.code$,t.line_key$ INTO bad FROM totals t LEFT JOIN sold s ON t.original=s.line_key$ AND t.stock_sku$=s.stock_sku$
    WHERE s.line_key$ IS NULL OR cumulative>units OR t.vat_rate$<>s.vat_rate$
        OR t.vat$<>t.gross_total$-t.net_total$
        OR t.gross_total$<>round(s.gross_total$*cumulative/units,2)-round(s.gross_total$*(cumulative-q)/units,2)
        OR t.net_total$<>round(s.net_total$*cumulative/units,2)-round(s.net_total$*(cumulative-q)/units,2)
        OR t.gross_price$<>round(s.gross_price$*rest_qty(t.stock_sku$,t.uom$,1)/rest_qty(s.stock_sku$,s.uom$,1),2)
        OR t.net_price$<>round(s.net_price$*rest_qty(t.stock_sku$,t.uom$,1)/rest_qty(s.stock_sku$,s.uom$,1),2)
    ORDER BY t.date$,t.ref$,t.line_key$ LIMIT 1;
    IF FOUND THEN PERFORM a_raise_error('Return: sale amount, quantity or VAT mismatch'); END IF;
END $$;

-- Only protect worked days in an already used rate band. The payroll row does
-- not allocate its partial hours to individual dates within that band.
CREATE OR REPLACE FUNCTION rest_accrued_days(d jsonb,previous jsonb)
RETURNS TABLE(payroll_code text,payroll_id uuid,work_day timestamp,employee uuid,job uuid,unit_rate numeric,method uuid)
LANGUAGE sql STABLE AS $$
    WITH affected AS (
        SELECT DISTINCT rest_id(v,'enterprise$') ent,rest_id(g,'person$') person,rest_id(g,'position$') pos
        FROM (VALUES(d),(previous)) docs(v),LATERAL rest_rows(v,'employees$') g
    )
    SELECT p.code$::text,p.ref$,w.period$,w.employee$,w.position$,r.unit,a.ref$
    FROM affected k JOIN rest_work_hours w ON (w.enterprise$,w.employee$,w.position$)=(k.ent,k.person,k.pos)
    JOIN rest_labor_norm n ON n.active$ AND n.recorder$=w.recorder$ AND n.employee$=k.person AND n.position$=k.pos
    JOIN rest_payroll p ON p.posted$ AND p.basis$=w.recorder$
    JOIN LATERAL unnest(p.employees$) g ON g.person$=k.person AND g.position$=k.pos
    CROSS JOIN LATERAL (SELECT e.* FROM rest_employee e WHERE e.active$ AND
        (e.enterprise$,e.employee$,e.position$)=(k.ent,k.person,k.pos) AND e.period$<=w.period$
        ORDER BY e.period$ DESC,e.recorder$ DESC LIMIT 1) effective
    JOIN rest_change_reason why ON why.ref$=effective.reason$ AND why.predefined_name$='hiring$'
    CROSS JOIN LATERAL (SELECT CASE WHEN effective.hourly_rate$>0 THEN effective.hourly_rate$ ELSE effective.salary$/n.norm$ END AS unit) r
    JOIN rest_accrual_type a ON a.ref$=g.accrual_type$ AND a.predefined_name$=
        CASE WHEN effective.hourly_rate$>0 THEN 'hourly_rate$' ELSE 'salary$' END
    WHERE w.active$ AND effective.department$=w.department$ AND g.rate$=round(r.unit,6)
$$;

-- One rate band per assignment and effective pay rate. Days before dismissal
-- retain their own conditions; do not use the closing date of the timesheet.
CREATE OR REPLACE FUNCTION rest_earned(sid uuid)
RETURNS TABLE(person uuid,pos uuid,department uuid,method uuid,rate numeric,hours numeric,raw_rate numeric)
LANGUAGE sql STABLE AS $$
    WITH worked AS (
        SELECT w.employee$,w.position$,w.department$,w.hours_worked$,
            CASE WHEN e.hourly_rate$>0 THEN 'hourly_rate$' ELSE 'salary$' END AS kind,
            CASE WHEN e.hourly_rate$>0 THEN e.hourly_rate$ ELSE e.salary$/n.norm$ END AS unit
        FROM rest_work_hours w
        JOIN rest_labor_norm n ON n.recorder$=w.recorder$ AND n.active$ AND n.employee$=w.employee$ AND n.position$=w.position$
        CROSS JOIN LATERAL (SELECT e.* FROM rest_employee e WHERE e.enterprise$=w.enterprise$ AND e.active$
            AND e.employee$=w.employee$ AND e.position$=w.position$ AND e.period$<=w.period$
            ORDER BY e.period$ DESC,e.recorder$ DESC LIMIT 1) e
        JOIN rest_change_reason r ON r.ref$=e.reason$ AND r.predefined_name$='hiring$'
        WHERE w.recorder$=sid AND w.active$ AND w.department$=e.department$
    )
    SELECT w.employee$,w.position$,w.department$,a.ref$,round(w.unit,6),sum(w.hours_worked$),w.unit
    FROM worked w JOIN rest_accrual_type a ON a.predefined_name$=w.kind
    GROUP BY w.employee$,w.position$,w.department$,a.ref$,w.unit
$$;

CREATE OR REPLACE FUNCTION rest_check_earnings(d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE sid uuid:=rest_id(d,'basis$'); src jsonb:=rest_require_basis(sid,d); l jsonb; emp uuid; pos_id uuid;
    qty numeric; earned numeric; typ uuid; rate_in numeric; used numeric; prior numeric; band record; staffing jsonb;
BEGIN
    IF src ? 'staff$' THEN PERFORM rest_require_banquet(sid,d); END IF;
    IF rest_id(d,'department$') IS DISTINCT FROM rest_id(src,'department$') OR
       date_trunc('month',(d->>'accrual_period$')::timestamp) IS DISTINCT FROM
       date_trunc('month',(src->>CASE WHEN src ? 'days$' THEN 'date$' ELSE 'event_date$' END)::timestamp)
    THEN PERFORM a_raise_error('Payroll: department or period differs from basis'); END IF;
    FOR l IN SELECT * FROM rest_rows(d,'employees$') LOOP
        emp:=rest_id(l,'person$');pos_id:=rest_id(l,'position$');typ:=rest_id(l,'accrual_type$');
        rate_in:=(l->>'rate$')::numeric; qty:=(l->>'quantity$')::numeric; earned:=(l->>'amount$')::numeric;
        IF qty<=0 OR (SELECT count(*) FROM rest_rows(d,'employees$') x WHERE rest_id(x,'person$')=emp
            AND rest_id(x,'position$')=pos_id AND rest_id(x,'accrual_type$')=typ AND (x->>'rate$')::numeric=rate_in)<>1
        THEN PERFORM a_raise_error('Payroll: duplicate or empty assignment'); END IF;
        SELECT coalesce(sum(g.quantity$),0),coalesce(sum(g.amount$),0) INTO used,prior
        FROM rest_payroll h,unnest(h.employees$) g WHERE h.posted$ AND h.basis$=sid AND h.ref$<>rest_id(d,'ref$')
            AND g.person$=emp AND g.position$=pos_id AND g.accrual_type$=typ AND g.rate$=rate_in;
        IF src ? 'days$' THEN
            SELECT * INTO band FROM rest_earned(sid) e WHERE e.person=emp AND e.pos=pos_id AND e.method=typ AND e.rate=rate_in;
            IF NOT FOUND OR used+qty>band.hours THEN PERFORM a_raise_error('Payroll: hours exceed timesheet or wrong rate'); END IF;
            IF earned<>round((used+qty)*band.raw_rate,2)-prior THEN PERFORM a_raise_error('Payroll: accrued amount differs from timesheet'); END IF;
        ELSE
            SELECT x INTO staffing FROM rest_rows(src,'staff$') x WHERE rest_id(x,'employee$')=emp AND rest_id(x,'position$')=pos_id;
            IF staffing IS NULL OR used<>0 OR NOT EXISTS(SELECT FROM rest_accrual_type WHERE ref$=typ AND predefined_name$='hourly_rate$')
                OR rate_in<>(staffing->>'rate$')::numeric
                OR qty<>round(extract(epoch from (src->>'duration$')::timestamp::time)/3600,2)
                OR earned<>round(qty*rate_in+(src->>'banquet_total$')::numeric*(staffing->>'banquet_percent$')::numeric/100,2)
            THEN PERFORM a_raise_error('Payroll: verify banquet hours, rate and share'); END IF;
        END IF;
    END LOOP;
END $$;

-- The header identifies the return, whereas the payment detail closes the
-- original sales/purchase key. Never attribute another return's balance to it.
CREATE OR REPLACE FUNCTION rest_source_limit(src uuid,origin uuid,article uuid,skip_ref uuid)
RETURNS numeric LANGUAGE plpgsql STABLE AS $$
DECLARE cap numeric; spent numeric;
BEGIN
    IF src IS NULL THEN RETURN NULL; END IF;
    IF EXISTS(SELECT FROM rest_customer_return WHERE ref$=src UNION ALL SELECT FROM rest_supplier_return WHERE ref$=src) THEN
        SELECT sum(currency_amount$) INTO cap FROM rest_partner_balance b WHERE b.active$ AND recorder$=src
            AND rest_id(to_jsonb(b),'basis$') IS NOT DISTINCT FROM origin AND rest_id(to_jsonb(b),'item$') IS NOT DISTINCT FROM article;
        IF cap IS NULL THEN RETURN 0; END IF;
        SELECT coalesce(sum(b.currency_amount$),0) INTO spent FROM rest_partner_balance b
        WHERE b.active$ AND b.recorder$ IS DISTINCT FROM skip_ref
            AND rest_id(to_jsonb(b),'basis$') IS NOT DISTINCT FROM origin AND rest_id(to_jsonb(b),'item$') IS NOT DISTINCT FROM article
            AND (EXISTS(SELECT FROM rest_cash_in c WHERE c.ref$=b.recorder$ AND c.basis$=src)
              OR EXISTS(SELECT FROM rest_cash_out c WHERE c.ref$=b.recorder$ AND c.basis$=src));
        RETURN greatest(0,cap-spent);
    END IF;
    RETURN NULL;
END $$;
