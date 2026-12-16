--<<MD
-- Trigger type: custom_trigger
DROP PROCEDURE IF EXISTS event_rest_report CASCADE;
CREATE PROCEDURE event_rest_report(
    IN ctx a_ctx,
    IN input_value rest_report_request,
    INOUT result a_result,
    OUT output_value rest_report_result
) AS
--MD>>
$body$
DECLARE
    args jsonb;
    kind text;
    statement text;
    mark timestamp;
    lookup_request rest_lookup;
    balance rest_lookup;
BEGIN
    IF result.failed THEN RETURN; END IF;
    SELECT predefined_name$ INTO STRICT kind FROM rest_report_variant WHERE ref$ = input_value.variant$;
    IF input_value.since$ > input_value.until$ THEN PERFORM a_raise_error('Check the report period.'); END IF;
    SELECT jsonb_object_agg(rtrim(key,'$'),value) INTO args FROM jsonb_each(to_jsonb(input_value));
    CASE kind
        WHEN 'profit$', 'cost_trace$' THEN
            -- Both screens use the same posted sales, returns and cost movements.
            statement:=$tree$
            WITH facts AS (
                WITH sales AS (
                        SELECT CASE WHEN r.ref$ IS NULL THEN 'Sales'
                                    WHEN m.quantity$ > 0 THEN 'Return loss' ELSE 'Return' END AS source$,
                               m.recorder$, m.rn$, m.period$, m.enterprise$, m.department$, m.sku$, m.modified_dish$,
                               CASE WHEN r.ref$ IS NOT NULL AND m.quantity$ > 0 THEN 0 ELSE m.quantity$ END AS sold$,
                               0 AS produced$, CASE WHEN r.ref$ IS NOT NULL AND m.quantity$ > 0 THEN m.quantity$ ELSE 0 END AS loss$,
                               m.amount$, m.cost$
                        FROM rest_sales m
                        LEFT JOIN rest_customer_return r ON r.ref$=m.recorder$
                        WHERE m.active$ AND (r.ref$ IS NOT NULL OR EXISTS (SELECT FROM rest_sale s WHERE s.ref$=m.recorder$)
                            OR EXISTS (SELECT FROM rest_shift h WHERE h.ref$=m.recorder$))
                        UNION ALL
                        SELECT 'Production', m.recorder$, m.rn$, m.period$, m.enterprise$, m.department$, m.sku$, m.modified_dish$,
                               0, m.quantity$, 0, 0, m.cost$
                        FROM rest_sales_cost m JOIN rest_output h ON h.ref$=m.recorder$
                        WHERE m.active$
                    )
                    SELECT m.source$,m.recorder$ AS document$,m.rn$::integer AS line$,m.period$ AS moment$,m.enterprise$,m.department$,m.sku$,s.uom$ AS units$,m.modified_dish$,
                           m.sold$,m.produced$,m.loss$,m.amount$ AS revenue$,m.cost$,m.amount$-m.cost$ AS profit$
                    FROM sales m JOIN rest_sku s ON s.ref$=m.sku$
                    WHERE m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
                      AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
                      AND ((CASE WHEN ($2->>'sku')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'sku')::uuid END) IS NULL OR m.sku$=(CASE WHEN ($2->>'sku')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'sku')::uuid END))
            )
            $tree$;
            IF kind='profit$' THEN
                statement:=statement||$tree$
            , totals AS (
                SELECT enterprise$, department$, sku$, source$,
                       CASE WHEN grouping(source$)=0 THEN 4 WHEN grouping(sku$)=0 THEN 3 WHEN grouping(department$)=0 THEN 2 WHEN grouping(enterprise$)=0 THEN 1 END AS depth$,
                       sum(revenue$) AS revenue$, sum(cost$) AS cost$, sum(profit$) AS profit$,
                       CASE WHEN grouping(sku$)=0 THEN sum(sold$) END AS sold$,
                       CASE WHEN grouping(sku$)=0 THEN sum(produced$) END AS produced$,
                       CASE WHEN grouping(sku$)=0 THEN sum(loss$) END AS loss$
                FROM facts
                GROUP BY GROUPING SETS ((enterprise$), (enterprise$, department$), (enterprise$, department$, sku$), (enterprise$, department$, sku$, source$))
            ), paths AS (
                SELECT t.*, (ARRAY[coalesce(enterprise$::text,''),coalesce(department$::text,''),coalesce(sku$::text,''),coalesce(source$::text,'')])[1:depth$] AS route FROM totals t
            ), numbered AS (
                SELECT *, row_number() OVER (ORDER BY route) AS pos FROM paths ORDER BY route LIMIT 2001
            )
            SELECT ARRAY(
                SELECT jsonb_populate_record(NULL::rest_report_node, to_jsonb(n) || jsonb_build_object(
                    'parent_id$', parent.pos, 'path_key$',($2->>'variant')||'/'||n.route::text,
                    'caption$', coalesce(CASE n.depth$ WHEN 1 THEN e.description$ WHEN 2 THEN d.description$ WHEN 3 THEN s.description$ WHEN 4 THEN n.source$ END,'(Unassigned)'), 'units$', s.uom$
                ))
                FROM numbered n LEFT JOIN numbered parent ON parent.route=n.route[1:n.depth$-1]
                JOIN rest_enterprise e ON e.ref$=n.enterprise$
                LEFT JOIN rest_department d ON d.ref$=n.department$
                LEFT JOIN rest_sku s ON s.ref$=n.sku$
                ORDER BY n.pos
            )
            $tree$;
            ELSE
                statement:=statement||$tree$
            , movements AS (
                SELECT f.enterprise$, f.department$, f.sku$, f.document$,
                       CASE WHEN f.source$='Production' THEN 'Output'
                            WHEN f.source$='Sales' THEN CASE WHEN h.ref$ IS NULL THEN 'Sale' ELSE 'Shift' END
                            ELSE f.source$ END AS source$,
                       sum(f.sold$) AS sold$, sum(f.produced$) AS produced$,
                       sum(f.revenue$) AS revenue$, sum(f.cost$) AS cost$
                FROM facts f LEFT JOIN rest_shift h ON h.ref$=f.document$
                GROUP BY f.enterprise$, f.department$, f.sku$, f.document$, f.source$, h.ref$
            ), stock AS (
                SELECT m.enterprise$, m.sku$, m.recorder$ AS document$, m.is_debit$,
                       sum(m.quantity$) AS qty, sum(m.cost$) AS cost$
                FROM rest_stock_cost m
                WHERE m.active$ AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
                GROUP BY m.enterprise$,m.sku$,m.recorder$,m.is_debit$
            ), batches AS (
                SELECT * FROM movements WHERE source$='Output'
                UNION ALL
                SELECT s.enterprise$, NULL::uuid, s.sku$, s.document$, 'Prep', 0, s.qty, 0, s.cost$
                FROM stock s JOIN rest_preparation p ON p.ref$=s.document$ WHERE s.is_debit$
            ), activity AS (
                SELECT * FROM movements WHERE source$<>'Output'
                UNION ALL
                SELECT * FROM batches
                UNION ALL
                -- Inputs belong to a document, even when several dishes share a batch.
                SELECT s.enterprise$, NULL::uuid, s.sku$, s.document$, 'Input', 0, s.qty, 0, s.cost$
                FROM stock s WHERE NOT s.is_debit$ AND EXISTS (
                    SELECT FROM batches b WHERE b.document$=s.document$ AND b.enterprise$=s.enterprise$)
                UNION ALL
                SELECT s.enterprise$, NULL::uuid, s.sku$, s.document$, 'Write-off', 0, s.qty, 0, s.cost$
                FROM stock s JOIN rest_write_off w ON w.ref$=s.document$ WHERE NOT s.is_debit$
                UNION ALL
                SELECT s.enterprise$, NULL::uuid, s.sku$, NULL::uuid, 'Balance', 0,
                       sum(CASE WHEN s.is_debit$ THEN s.qty ELSE -s.qty END), 0,
                       sum(CASE WHEN s.is_debit$ THEN s.cost$ ELSE -s.cost$ END)
                FROM stock s WHERE EXISTS (
                    SELECT FROM movements m WHERE m.sku$=s.sku$ AND m.enterprise$=s.enterprise$)
                GROUP BY s.enterprise$,s.sku$
            ), lines AS (
                SELECT a.*, CASE WHEN a.source$='Input'
                           THEN concat_ws(' ',trim_scale(a.produced$),nullif(u.symbol$,''),'·',s.description$)
                           ELSE s.description$ END AS caption$
                FROM activity a JOIN rest_sku s ON s.ref$=a.sku$
                LEFT JOIN rest_uom u ON u.ref$=s.uom$
                UNION ALL
                SELECT e.ref$, NULL::uuid, NULL::uuid, NULL::uuid, 'Branch', 0, 0, 0, 0, e.description$
                FROM rest_enterprise e WHERE EXISTS (
                    SELECT FROM activity a WHERE a.enterprise$=e.ref$ AND a.source$ NOT IN ('Write-off','Balance','Input'))
            )
            SELECT ARRAY(
                SELECT jsonb_populate_record(NULL::rest_report_node,to_jsonb(n) || jsonb_build_object(
                    'depth$',1, 'profit$',n.revenue$-n.cost$,
                    'path_key$',concat_ws('/',n.enterprise$,n.department$,n.document$,n.sku$,n.source$)))
                FROM lines n ORDER BY n.caption$,n.source$,n.document$,n.department$ LIMIT 2001
            )
                $tree$;
            END IF;
        WHEN 'advances$' THEN statement:=$tree$
            WITH totals AS (
                SELECT enterprise$, person$,
                       CASE WHEN grouping(person$)=0 THEN 2 WHEN grouping(enterprise$)=0 THEN 1 END AS depth$,
                       sum(opening$) AS opening$, sum(inflow$) AS inflow$, sum(outflow$) AS outflow$, sum(closing$) AS closing$
                FROM (
    SELECT CASE WHEN m.is_debit$ THEN 'In' ELSE 'Out' END AS source$,m.recorder$ AS document$,m.rn$ AS line$,m.period$ AS moment$,m.enterprise$,
           m.person$,
           CASE WHEN m.period$<($2->>'since')::timestamp THEN CASE WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END ELSE 0 END AS opening$,
           CASE WHEN NOT (m.period$<($2->>'since')::timestamp) AND m.is_debit$ THEN m.amount$ ELSE 0 END AS inflow$,
           CASE WHEN NOT (m.period$<($2->>'since')::timestamp) AND NOT m.is_debit$ THEN m.amount$ ELSE 0 END AS outflow$,
           CASE WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END AS closing$
    FROM rest_advances m 
    WHERE m.active$ AND m.period$<=($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
                ) facts
                GROUP BY GROUPING SETS ((enterprise$), (enterprise$, person$))
            ), paths AS (
                SELECT t.*, (ARRAY[coalesce(enterprise$::text,''),coalesce(person$::text,'')])[1:depth$] AS route FROM totals t
            ), numbered AS (
                SELECT *, row_number() OVER (ORDER BY route) AS pos FROM paths ORDER BY route LIMIT 2001
            )
            SELECT ARRAY(
                SELECT jsonb_populate_record(NULL::rest_report_node, to_jsonb(n) || jsonb_build_object(
                    'parent_id$', parent.pos, 'path_key$',($2->>'variant')||'/'||n.route::text,
                    'caption$', coalesce(CASE n.depth$ WHEN 1 THEN e.description$ WHEN 2 THEN p.description$ END,'(Unassigned)')
                ))
                FROM numbered n LEFT JOIN numbered parent ON parent.route=n.route[1:n.depth$-1]
                JOIN rest_enterprise e ON e.ref$=n.enterprise$
                LEFT JOIN rest_person p ON p.ref$=n.person$
                ORDER BY n.pos
            )
        $tree$;
        WHEN 'cash$' THEN statement:=$tree$
            WITH totals AS (
                SELECT enterprise$, location$, currency$,
                       CASE WHEN grouping(currency$)=0 THEN 3 WHEN grouping(location$)=0 THEN 2 WHEN grouping(enterprise$)=0 THEN 1 END AS depth$,
                       sum(opening$) AS opening$, sum(inflow$) AS inflow$, sum(outflow$) AS outflow$, sum(closing$) AS closing$
                FROM (
    SELECT CASE WHEN op.internal THEN 'Transfer' WHEN m.is_debit$ THEN 'Receipt' ELSE 'Payment' END AS source$,m.recorder$ AS document$,m.rn$ AS line$,m.period$ AS moment$,m.enterprise$,
           m.cash_location$ AS location$,m.currency$,m.cash_item$,CASE WHEN m.is_debit$ THEN m.currency_amount$ ELSE -m.currency_amount$ END AS foreign_amount$,
           CASE WHEN op.internal THEN 0 WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END AS external_flow$,
           CASE WHEN m.period$<($2->>'since')::timestamp THEN CASE WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END ELSE 0 END AS opening$,
           CASE WHEN NOT (m.period$<($2->>'since')::timestamp) AND m.is_debit$ THEN m.amount$ ELSE 0 END AS inflow$,
           CASE WHEN NOT (m.period$<($2->>'since')::timestamp) AND NOT m.is_debit$ THEN m.amount$ ELSE 0 END AS outflow$,
           CASE WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END AS closing$
    FROM rest_currency_funds m LEFT JOIN (
        SELECT h.ref$,o.predefined_name$='transfer$' AS internal FROM rest_cash_out h JOIN rest_expense_operation o ON o.ref$=h.operation$
        UNION ALL
        SELECT h.ref$,o.predefined_name$='transfer$' FROM rest_cash_in h JOIN rest_income_operation o ON o.ref$=h.operation$
    ) op ON op.ref$=m.recorder$
    WHERE m.active$ AND m.period$<=($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
                ) facts
                GROUP BY GROUPING SETS ((enterprise$), (enterprise$, location$), (enterprise$, location$, currency$))
            ), paths AS (
                SELECT t.*, (ARRAY[coalesce(enterprise$::text,''),coalesce(location$::text,''),coalesce(currency$::text,'')])[1:depth$] AS route FROM totals t
            ), numbered AS (
                SELECT *, row_number() OVER (ORDER BY route) AS pos FROM paths ORDER BY route LIMIT 2001
            )
            SELECT ARRAY(
                SELECT jsonb_populate_record(NULL::rest_report_node, to_jsonb(n) || jsonb_build_object(
                    'parent_id$', parent.pos, 'path_key$',($2->>'variant')||'/'||n.route::text,
                    'caption$', coalesce(CASE n.depth$ WHEN 1 THEN e.description$ WHEN 2 THEN coalesce(t.description$,b.description$) WHEN 3 THEN c.description$ END,'(Unassigned)')
                ))
                FROM numbered n LEFT JOIN numbered parent ON parent.route=n.route[1:n.depth$-1]
                JOIN rest_enterprise e ON e.ref$=n.enterprise$
                LEFT JOIN rest_till t ON t.ref$=n.location$
                LEFT JOIN rest_bank_account b ON b.ref$=n.location$
                LEFT JOIN rest_currency c ON c.ref$=n.currency$
                ORDER BY n.pos
            )
        $tree$;
        WHEN 'customer$', 'supplier$', 'founder$' THEN statement:=$tree$
            WITH totals AS (
                SELECT enterprise$, partner$, basis$, item$, currency$,
                       CASE WHEN grouping(currency$)=0 THEN 5 WHEN grouping(item$)=0 THEN 4 WHEN grouping(basis$)=0 THEN 3 WHEN grouping(partner$)=0 THEN 2 WHEN grouping(enterprise$)=0 THEN 1 END AS depth$,
                       sum(opening$) AS opening$, sum(inflow$) AS inflow$, sum(outflow$) AS outflow$, sum(closing$) AS closing$
                FROM (
    SELECT CASE WHEN m.is_debit$ THEN 'In' ELSE 'Out' END AS source$,m.recorder$ AS document$,m.rn$ AS line$,m.period$ AS moment$,m.enterprise$,
           m.partner$,b.ref$ AS basis$,m.item$,m.currency$,m.organization$,CASE WHEN m.is_debit$ THEN m.currency_amount$ ELSE -m.currency_amount$ END AS foreign_amount$,
           CASE WHEN m.period$<($2->>'since')::timestamp THEN CASE WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END ELSE 0 END AS opening$,
           CASE WHEN NOT (m.period$<($2->>'since')::timestamp) AND m.is_debit$ THEN m.amount$ ELSE 0 END AS inflow$,
           CASE WHEN NOT (m.period$<($2->>'since')::timestamp) AND NOT m.is_debit$ THEN m.amount$ ELSE 0 END AS outflow$,
           CASE WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END AS closing$
    FROM rest_partner_balance m JOIN rest_partner_type t ON t.ref$=m.partner_type$
    JOIN rest_report_variant v ON v.ref$=($2->>'variant')::uuid AND v.predefined_name$=t.predefined_name$
    LEFT JOIN (SELECT ref$ FROM rest_opening UNION ALL SELECT ref$ FROM rest_sale UNION ALL SELECT ref$ FROM rest_shift UNION ALL SELECT ref$ FROM rest_supplier_return UNION ALL SELECT ref$ FROM rest_receipt UNION ALL SELECT ref$ FROM rest_service_receipt UNION ALL SELECT ref$ FROM rest_customer_return UNION ALL SELECT ref$ FROM rest_cash_in UNION ALL SELECT ref$ FROM rest_cash_out UNION ALL SELECT ref$ FROM rest_payroll UNION ALL SELECT ref$ FROM rest_dividends) b ON b.ref$=m.basis$
    WHERE m.active$ AND m.period$<=($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
                ) facts
                GROUP BY GROUPING SETS ((enterprise$), (enterprise$, partner$), (enterprise$, partner$, basis$), (enterprise$, partner$, basis$, item$), (enterprise$, partner$, basis$, item$, currency$))
            ), paths AS (
                SELECT t.*, (ARRAY[coalesce(enterprise$::text,''),coalesce(partner$::text,''),coalesce(basis$::text,''),coalesce(item$::text,''),coalesce(currency$::text,'')])[1:depth$] AS route FROM totals t
            ), numbered AS (
                SELECT *, row_number() OVER (ORDER BY route) AS pos FROM paths ORDER BY route LIMIT 2001
            )
            SELECT ARRAY(
                SELECT jsonb_populate_record(NULL::rest_report_node, to_jsonb(n) || jsonb_build_object(
                    'parent_id$', parent.pos, 'path_key$',($2->>'variant')||'/'||n.route::text,
                    'caption$', coalesce(CASE n.depth$ WHEN 1 THEN e.description$ WHEN 2 THEN a.description$ WHEN 3 THEN b.label WHEN 4 THEN coalesce(si.description$,sc.description$,se.description$) WHEN 5 THEN c.description$ END,'(Unassigned)')
                ))
                FROM numbered n LEFT JOIN numbered parent ON parent.route=n.route[1:n.depth$-1]
                JOIN rest_enterprise e ON e.ref$=n.enterprise$
                LEFT JOIN rest_partner a ON a.ref$=n.partner$
                LEFT JOIN (SELECT ref$,'Opening '||code$ AS label FROM rest_opening UNION ALL SELECT ref$,'Sale '||code$ AS label FROM rest_sale UNION ALL SELECT ref$,'Shift '||code$ AS label FROM rest_shift UNION ALL SELECT ref$,'Supplier return '||code$ AS label FROM rest_supplier_return UNION ALL SELECT ref$,'Receipt '||code$ AS label FROM rest_receipt UNION ALL SELECT ref$,'Service receipt '||code$ AS label FROM rest_service_receipt UNION ALL SELECT ref$,'Customer return '||code$ AS label FROM rest_customer_return UNION ALL SELECT ref$,'Cash in '||code$ AS label FROM rest_cash_in UNION ALL SELECT ref$,'Cash out '||code$ AS label FROM rest_cash_out UNION ALL SELECT ref$,'Payroll '||code$ AS label FROM rest_payroll UNION ALL SELECT ref$,'Dividends '||code$ AS label FROM rest_dividends) b ON b.ref$=n.basis$
                LEFT JOIN rest_income_item si ON si.ref$=n.item$
                LEFT JOIN rest_sku_category sc ON sc.ref$=n.item$
                LEFT JOIN rest_expense_item se ON se.ref$=n.item$
                LEFT JOIN rest_currency c ON c.ref$=n.currency$
                ORDER BY n.pos
            )
        $tree$;
        WHEN 'payable$', 'months$', 'payroll$', 'slip$', 'staff$' THEN statement:=$tree$
            WITH totals AS (
                SELECT enterprise$, department$, person$, month$, accrual$, source$,
                       CASE WHEN grouping(source$)=0 THEN 6 WHEN grouping(accrual$)=0 THEN 5 WHEN grouping(month$)=0 THEN 4 WHEN grouping(person$)=0 THEN 3 WHEN grouping(department$)=0 THEN 2 WHEN grouping(enterprise$)=0 THEN 1 END AS depth$,
                       sum(opening$) AS opening$, sum(inflow$) AS inflow$, sum(outflow$) AS outflow$, sum(closing$) AS closing$, sum(hours$) AS hours$
                FROM (
    SELECT CASE WHEN m.is_debit$ THEN 'Accrual' WHEN EXISTS (SELECT FROM rest_write_off d WHERE d.ref$=m.recorder$) THEN 'Deduction' ELSE 'Payment' END AS source$,m.recorder$ AS document$,m.rn$ AS line$,m.period$ AS moment$,m.enterprise$,
           m.department$,m.employee$ AS person$,m.accrual_period$ AS month$,m.accrual_type$ AS accrual$,jobs.positions$,
           CASE WHEN row_number() OVER (PARTITION BY m.enterprise$,m.department$,m.employee$,m.accrual_period$ ORDER BY m.period$,m.recorder$,m.rn$)=1 THEN wh.hours$ ELSE 0 END AS hours$,
           CASE WHEN m.period$<($2->>'since')::timestamp AND v.predefined_name$ NOT IN ('months$','payable$') THEN CASE WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END ELSE 0 END AS opening$,
           CASE WHEN NOT (m.period$<($2->>'since')::timestamp AND v.predefined_name$ NOT IN ('months$','payable$')) AND m.is_debit$ THEN m.amount$ ELSE 0 END AS inflow$,
           CASE WHEN NOT (m.period$<($2->>'since')::timestamp AND v.predefined_name$ NOT IN ('months$','payable$')) AND NOT m.is_debit$ THEN m.amount$ ELSE 0 END AS outflow$,
           CASE WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END AS closing$
    FROM rest_payroll_balance m JOIN rest_report_variant v ON v.ref$=($2->>'variant')::uuid
    LEFT JOIN LATERAL (
        SELECT string_agg(pos.description$,', ' ORDER BY pos.description$) AS positions$ FROM (
            SELECT DISTINCT ON (a.position$) a.position$,a.reason$ FROM rest_employee a
            WHERE a.active$ AND a.enterprise$=m.enterprise$ AND a.employee$=m.employee$ AND a.period$<=($2->>'until')::timestamp
            ORDER BY a.position$,a.period$ DESC,a.recorder$ DESC
        ) x JOIN rest_change_reason r ON x.reason$=r.ref$ AND r.predefined_name$='hiring$'
        JOIN rest_position pos ON pos.ref$=x.position$
    ) jobs ON true
    LEFT JOIN LATERAL (
        SELECT sum(h.hours_worked$) AS hours$ FROM rest_work_hours h WHERE h.active$ AND h.enterprise$=m.enterprise$
          AND h.department$=m.department$ AND h.employee$=m.employee$ AND date_trunc('month',h.period$)=m.accrual_period$
          AND h.period$<=($2->>'until')::timestamp
    ) wh ON true
    WHERE m.active$ AND m.period$<=($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END)) AND ((CASE WHEN ($2->>'person')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'person')::uuid END) IS NULL OR m.employee$=(CASE WHEN ($2->>'person')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'person')::uuid END)) AND (v.predefined_name$<>'months$' OR m.accrual_period$ BETWEEN date_trunc('month',($2->>'since')::timestamp) AND ($2->>'until')::timestamp)
                ) facts
                GROUP BY GROUPING SETS ((enterprise$), (enterprise$, department$), (enterprise$, department$, person$), (enterprise$, department$, person$, month$), (enterprise$, department$, person$, month$, accrual$), (enterprise$, department$, person$, month$, accrual$, source$))
            ), paths AS (
                SELECT t.*, (ARRAY[coalesce(enterprise$::text,''),coalesce(department$::text,''),coalesce(person$::text,''),coalesce(month$::text,''),coalesce(accrual$::text,''),coalesce(source$::text,'')])[1:depth$] AS route FROM totals t
            ), numbered AS (
                SELECT *, row_number() OVER (ORDER BY route) AS pos FROM paths ORDER BY route LIMIT 2001
            )
            SELECT ARRAY(
                SELECT jsonb_populate_record(NULL::rest_report_node, to_jsonb(n) || jsonb_build_object(
                    'parent_id$', parent.pos, 'path_key$',($2->>'variant')||'/'||n.route::text,
                    'caption$', coalesce(CASE n.depth$ WHEN 1 THEN e.description$ WHEN 2 THEN d.description$ WHEN 3 THEN p.description$ WHEN 4 THEN to_char(n.month$,'YYYY-MM') WHEN 5 THEN a.description$ WHEN 6 THEN n.source$ END,'(Unassigned)')
                ))
                FROM numbered n LEFT JOIN numbered parent ON parent.route=n.route[1:n.depth$-1]
                JOIN rest_enterprise e ON e.ref$=n.enterprise$
                LEFT JOIN rest_person p ON p.ref$=n.person$
                LEFT JOIN rest_department d ON d.ref$=n.department$
                LEFT JOIN rest_accrual_type a ON a.ref$=n.accrual$
                ORDER BY n.pos
            )
        $tree$;
        WHEN 'recipe$' THEN
            -- Both snapshots use the enterprise checks in rest_lookup. The client never supplies prices.
            -- An open start is a range sentinel, not a stock valuation date.
            FOR mark IN SELECT DISTINCT d FROM (VALUES (input_value.since$),(input_value.until$)) t(d)
                WHERE d>'0001-01-01'::timestamp LOOP
                lookup_request.request$:=jsonb_build_object('action','stock','enterprise',input_value.enterprise$,
                    'warehouse',input_value.warehouse$,'date',mark)::text;
                CALL event_rest_lookup(ctx,lookup_request,result,balance);
                IF result.failed THEN RETURN; END IF;
                args:=args||jsonb_build_object(mark::text,coalesce((
                    SELECT jsonb_object_agg(v->>'sku',(v->>'cost')::numeric/(v->>'qty')::numeric)
                    FROM jsonb_array_elements(balance.answer$::jsonb) v WHERE (v->>'qty')::numeric>0
                ),'{}'::jsonb));
            END LOOP;
            statement:=$tree$
            WITH totals AS (
                SELECT enterprise$, sku$, month$, recipe$, ingredient$,
                       CASE WHEN grouping(ingredient$)=0 THEN 5 WHEN grouping(recipe$)=0 THEN 4 WHEN grouping(month$)=0 THEN 3 WHEN grouping(sku$)=0 THEN 2 WHEN grouping(enterprise$)=0 THEN 1 END AS depth$,
                       CASE WHEN grouping(month$)=0 AND count(cost$)=count(*) THEN sum(cost$) END AS cost$,
                       CASE WHEN grouping(month$)=0 AND count(stock_cost)=count(*) THEN sum(stock_cost) END AS stock_estimate$,
                       bool_or(stock_cost IS NULL) missing_stock,bool_or(cost$ IS NULL) missing_price
                FROM (
    WITH marks AS (SELECT DISTINCT d FROM (VALUES (($2->>'since')::timestamp),(($2->>'until')::timestamp)) x(d)),
    versions AS (
        SELECT DISTINCT ON (d,m.sku$) d,m.sku$,m.recipe$
        FROM marks JOIN rest_active_recipe m ON m.period$<=d AND m.active$ WHERE ((CASE WHEN ($2->>'sku')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'sku')::uuid END) IS NULL OR m.sku$=(CASE WHEN ($2->>'sku')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'sku')::uuid END))
        ORDER BY d,m.sku$,m.period$ DESC,m.recorder$ DESC
    )
    SELECT 'Estimated' AS source$,r.ref$ AS document$,g.ordinality AS line$,v.d AS moment$,e.ref$ AS enterprise$,v.sku$,
           v.d AS month$,r.ref$ AS recipe$,g.sku$ AS ingredient$,g.uom$ AS units$,g.quantity$ AS sold$,r.input_norm$ AS yield_qty$,
           CASE WHEN b.price IS NULL THEN 'No compatible list price' ELSE 'Latest supplier price' END AS status$,
           b.price AS average$,
           g.quantity$*u.factor$/nullif(base.factor$,0)*(($2->(v.d::text))->>(g.sku$::text))::numeric/nullif(r.input_norm$,0) AS stock_cost,
           g.quantity$*u.factor$/nullif(base.factor$,0)*b.price/nullif(r.input_norm$,0) AS cost$
    FROM versions v JOIN rest_recipe r ON r.ref$=v.recipe$
    CROSS JOIN LATERAL unnest(r.ingredients$) WITH ORDINALITY g
    JOIN rest_sku s ON s.ref$=g.sku$ JOIN rest_uom base ON base.ref$=s.uom$ JOIN rest_uom u ON u.ref$=g.uom$
    JOIN rest_enterprise e ON e.ref$=($2->>'enterprise')::uuid
    LEFT JOIN LATERAL (
        SELECT x.gross_price$ AS price
        FROM rest_supplier_price x LEFT JOIN rest_partner_sku ps ON ps.ref$=x.supplier_sku$
        WHERE x.active$ AND x.period$<=v.d AND x.supplier_unit$=s.uom$
          AND (x.supplier_sku$=s.ref$ OR ps.sku$=s.ref$)
        ORDER BY x.period$ DESC,x.recorder$ DESC,x.rn$ DESC LIMIT 1
    ) b ON true
                ) facts
                GROUP BY GROUPING SETS ((enterprise$), (enterprise$, sku$), (enterprise$, sku$, month$), (enterprise$, sku$, month$, recipe$), (enterprise$, sku$, month$, recipe$, ingredient$))
            ), paths AS (
                SELECT t.*, (ARRAY[coalesce(enterprise$::text,''),coalesce(sku$::text,''),coalesce(month$::text,''),coalesce(recipe$::text,''),coalesce(ingredient$::text,'')])[1:depth$] AS route FROM totals t
            ), numbered AS (
                SELECT *, row_number() OVER (ORDER BY route) AS pos FROM paths ORDER BY route LIMIT 2001
            )
            SELECT ARRAY(
                SELECT jsonb_populate_record(NULL::rest_report_node, to_jsonb(n) || jsonb_build_object(
                    'parent_id$', parent.pos, 'path_key$',($2->>'variant')||'/'||n.route::text,
                    'caption$', coalesce(CASE n.depth$ WHEN 1 THEN e.description$ WHEN 2 THEN s.description$ WHEN 3 THEN to_char(n.month$,'YYYY-MM-DD') WHEN 4 THEN 'Recipe '||r.code$ WHEN 5 THEN ing.description$ END,'(Unassigned)')
                        ||CASE WHEN n.depth$>=3 AND n.missing_stock THEN ' · no stock price' ELSE '' END
                        ||CASE WHEN n.depth$>=3 AND n.missing_price THEN ' · missing list price' ELSE '' END
                ))
                FROM numbered n LEFT JOIN numbered parent ON parent.route=n.route[1:n.depth$-1]
                JOIN rest_enterprise e ON e.ref$=n.enterprise$
                LEFT JOIN rest_sku s ON s.ref$=n.sku$
                LEFT JOIN rest_recipe r ON r.ref$=n.recipe$
                LEFT JOIN rest_sku ing ON ing.ref$=n.ingredient$
                ORDER BY n.pos
            )
        $tree$;
        WHEN 'origins$', 'uses$' THEN
            IF input_value.series$ IS NULL OR input_value.series$::uuid<='00000000-0000-0000-0000-00000000ffff' THEN
                PERFORM a_raise_error('Choose a series to trace.');
            END IF;
            statement:=$tree$
            WITH numbered AS (
                SELECT *,row_number() OVER(ORDER BY route) AS pos FROM (
                    WITH RECURSIVE movements AS MATERIALIZED (
    SELECT m.recorder$ AS document$,m.rn$ AS line$,m.period$ AS moment$,m.enterprise$,m.warehouse$,m.sku$,m.series$,m.recipient$,m.section$,
           m.line_key$,m.is_debit$,m.quantity$ AS sold$,s.uom$ AS units$,
           m.source_document$,m.source_section$,m.source_line$,m.source_series$,
           CASE WHEN m.is_debit$ THEN 'Receipt' ELSE 'Issue' END AS source$,
           m.recorder$::text||'/'||m.rn$::text AS id,
           row_number() OVER(PARTITION BY m.recorder$,m.line_key$,m.series$,m.warehouse$,m.is_debit$ ORDER BY m.rn$) AS part
    FROM rest_series_stock m JOIN rest_sku s ON s.ref$=m.sku$
    WHERE m.active$ AND m.period$<=($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
), costs AS (
    SELECT m.*,row_number() OVER(PARTITION BY m.recorder$,m.line_key$,m.series$,m.warehouse$,m.is_debit$ ORDER BY m.rn$) AS part
    FROM rest_series_cost m WHERE m.active$ AND m.period$<=($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
), conversion AS (
    SELECT h.ref$,c.input_line$,c.input_series$,c.output_line$,c.output_series$,c.input_quantity$,c.input_uom$
    FROM rest_preparation h CROSS JOIN LATERAL unnest(h.conversions$) c WHERE h.posted$
    UNION ALL
    SELECT h.ref$,c.input_line$,c.input_series$,c.output_line$,c.output_series$,c.input_quantity$,c.input_uom$
    FROM rest_disassembly h CROSS JOIN LATERAL unnest(h.conversions$) c WHERE h.posted$
), edges AS (
    SELECT a.id AS src,b.id AS dst,'Allocation' AS evidence
    FROM movements a JOIN movements b ON (a.document$,a.section$,a.line_key$,a.series$)=(b.source_document$,b.source_section$,b.source_line$,b.source_series$)
    WHERE a.id<>b.id AND a.sku$=b.sku$ AND a.enterprise$=b.enterprise$ AND
        ((a.is_debit$ AND NOT b.is_debit$ AND a.warehouse$=b.warehouse$)
        OR (NOT a.is_debit$ AND b.is_debit$ AND EXISTS (SELECT FROM rest_customer_return h WHERE h.ref$=b.document$ AND h.sale$=a.document$)))
    UNION
    SELECT a.id,b.id,'Transfer' FROM rest_transfer h JOIN movements a ON a.document$=h.ref$ AND NOT a.is_debit$
    JOIN movements b ON b.document$=h.ref$ AND b.is_debit$ AND a.line_key$=b.line_key$ AND a.series$=b.series$ AND a.part=b.part
    UNION
    SELECT a.id,b.id,'Conversion' FROM conversion c
    JOIN movements a ON a.document$=c.ref$ AND NOT a.is_debit$ AND a.line_key$=c.input_line$ AND a.series$=c.input_series$
    JOIN movements b ON b.document$=c.ref$ AND b.is_debit$ AND b.line_key$=c.output_line$ AND b.series$=c.output_series$
), directed AS (
    SELECT CASE WHEN v.predefined_name$='uses$' THEN src ELSE dst END AS prev,
           CASE WHEN v.predefined_name$='uses$' THEN dst ELSE src END AS next_id,evidence
    FROM edges JOIN rest_report_variant v ON v.ref$=($2->>'variant')::uuid
), walk AS (
    SELECT m.id,ARRAY[m.id] AS route,'Selected series' AS evidence
    FROM movements m JOIN rest_report_variant v ON v.ref$=($2->>'variant')::uuid
    WHERE m.series$=($2->>'series')::uuid AND m.moment$>=($2->>'since')::timestamp
      AND NOT EXISTS(SELECT FROM directed d JOIN movements z ON z.id=d.prev
                     WHERE d.next_id=m.id AND z.series$=m.series$ AND z.moment$>=($2->>'since')::timestamp)
    UNION ALL
    SELECT d.next_id,w.route||d.next_id,d.evidence FROM walk w JOIN directed d ON d.prev=w.id
    WHERE NOT d.next_id=ANY(w.route)
)
SELECT m.document$,m.line$,m.moment$,m.enterprise$,m.sku$,m.warehouse$,m.series$,m.section$,m.line_key$::text,m.recipient$,m.units$,m.sold$,
       c.cost$,m.source$,w.route,w.evidence,cardinality(w.route) AS depth$,m.id
FROM walk w JOIN movements m USING(id)
LEFT JOIN costs c ON c.recorder$=m.document$ AND c.line_key$=m.line_key$ AND c.series$=m.series$
    AND c.warehouse$=m.warehouse$ AND c.is_debit$=m.is_debit$ AND c.part=m.part AND c.allocated_quantity$=m.sold$
                ) facts ORDER BY route LIMIT 2001
            )
            SELECT ARRAY(
                SELECT jsonb_populate_record(NULL::rest_report_node,to_jsonb(n)||jsonb_build_object(
                    'parent_id$',parent.pos,'path_key$',($2->>'variant')||'/'||n.route::text,
                    'caption$',s.description$||' · '||n.source$||' · '||n.evidence))
                FROM numbered n LEFT JOIN numbered parent ON parent.route=n.route[1:n.depth$-1]
                JOIN rest_series s ON s.ref$=n.series$
                ORDER BY n.pos
            )
        $tree$;
        ELSE PERFORM a_raise_error('Choose a report variant.');
    END CASE;
    output_value.nodes$ := a_execute_rls_register_array_query(statement,current_schema()::text,args)::rest_report_node[];
    IF cardinality(output_value.nodes$)>2000 THEN
        PERFORM a_raise_error('More than 2,000 groups. Narrow the period or select an enterprise or item.');
    END IF;
END;
$body$ LANGUAGE plpgsql;
