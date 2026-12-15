--<<MD
-- Trigger type: custom_trigger
DROP PROCEDURE IF EXISTS event_rest_lookup CASCADE;
CREATE PROCEDURE event_rest_lookup(
    IN ctx a_ctx,
    IN input_value rest_lookup,
    INOUT result a_result,
    OUT output_value rest_lookup
) AS
--MD>>
$body$
DECLARE q jsonb:=input_value.request$::jsonb; data jsonb; rec uuid:=rest_id(q,'rec'); at_date timestamp:=(q->>'date')::timestamp;
    ent uuid:=rest_id(q,'enterprise'); wh uuid:=rest_id(q,'warehouse'); dep uuid:=rest_id(q,'department');
    subject uuid:=ctx.current_user_ref; target_kind text; requested_org uuid:=rest_id(q,'organization');
    party uuid:=rest_id(q,'partner'); src uuid:=rest_id(q,'basis'); skus uuid[]; stop_id uuid; return_currency uuid; banquet jsonb;
BEGIN
    IF result.failed THEN RETURN; END IF;
    IF q->>'action'='entities' THEN
        SELECT coalesce(jsonb_agg(jsonb_build_object('id',o.ref$,'title',o.description$)
                    ORDER BY o.description$,o.ref$),'[]'::jsonb)::text INTO output_value.answer$
        FROM rest_enterprise e
        CROSS JOIN LATERAL unnest(rest_active_organizations(to_jsonb(e))) a(id)
        JOIN rest_organization o ON o.ref$=a.id
        WHERE e.ref$=ent AND NOT e.is_deleted$;
        output_value.request$:='';
        RETURN;
    END IF;
    IF q->>'action'='access' THEN
        IF a_reference_admin(ctx) IS NOT TRUE THEN PERFORM a_raise_error('Administrator required'); END IF;
        SELECT string_agg(concat_ws(' · ',coalesce(o.description$,'All enterprises'),p.description$,
                   g.description$,CASE WHEN s.via_write THEN 'Included with write' END),E'\n'
                   ORDER BY o.description$,p.description$,g.description$,s.via_write)
            INTO output_value.answer$ FROM rest_access_sources(rest_id(q,'user')) s
            JOIN rest_access_group g ON g.ref$=s.group_id
            JOIN rest_access_permission p ON p.ref$=s.permission_id
            LEFT JOIN rest_enterprise o ON o.ref$=s.enterprise_id;
        IF output_value.answer$ IS NULL THEN output_value.answer$:='No active assignments'; END IF;
        output_value.request$:='';
        RETURN;
    END IF;
    IF rec IS NOT NULL AND NOT rest_doc_ref_allowed(subject,rec,false)
      OR src IS NOT NULL AND NOT rest_doc_ref_allowed(subject,src,false) THEN
        PERFORM a_raise_error('Source document unavailable');
    END IF;
    IF q ? 'target' THEN
        SELECT type_name INTO target_kind FROM a_type_map
            WHERE id='1'||a_www_type_suffix_from_code((q->>'target')::int) AND typ='md_document';
        IF target_kind IS NULL OR NOT (CASE
            WHEN rest_access_rule(target_kind)='ENT' AND ent IS NULL THEN cardinality(rest_enterprises(subject,true))>0
            ELSE rest_document_allowed(subject,target_kind,jsonb_build_object('enterprise$',ent),true) END)
            OR (rec IS NOT NULL AND NOT rest_doc_ref_allowed(subject,rec,true)) THEN
            PERFORM a_raise_error('Write access required for the destination');
        END IF;
    END IF;
    IF at_date IS NULL OR at_date<='0001-01-01' THEN PERFORM a_raise_error('Choose a document date'); END IF;
    stop_id:=coalesce(rec,'ffffffff-ffff-ffff-ffff-ffffffffffff'::uuid);
    SELECT array_agg(value::uuid) INTO skus FROM jsonb_array_elements_text(q->'items');
    IF q->>'action' IN ('stock','lots','menu','debt','staff') AND ent IS NULL THEN PERFORM a_raise_error('Choose an enterprise'); END IF;
    IF q->>'action' IN ('stock','lots') AND wh IS NULL THEN PERFORM a_raise_error('Choose a warehouse'); END IF;
    -- Custom queries run outside ordinary list RLS. Scope before aggregation.
    IF q->>'action' IN ('stock','lots','debt','staff','staffMonth','production','wages','banquetAdvance','banquetNeeds')
       AND ent IS NOT NULL AND NOT (ent=ANY(rest_enterprises(subject,false))) THEN
        output_value.answer$:='[]';
        output_value.request$:='';
        RETURN;
    END IF;
    CASE q->>'action'
    WHEN 'receiptEntities' THEN
        return_currency:=rest_supplier_currency(rest_id(q,'currency'),party,
            (SELECT to_jsonb(h) FROM rest_supplier_return h WHERE h.ref$=rec AND h.enterprise$=ent AND h.posted$));
        SELECT jsonb_agg(jsonb_build_object('id',h.ref$,'code',h.code$,'organization',h.organization$,
            'currency',expected.ref$,'currencyCode',expected.code$,'returnCurrency',actual.ref$,'returnCode',actual.code$))
            INTO data FROM rest_receipt h
            LEFT JOIN rest_currency expected ON expected.ref$=rest_receipt_currency(h)
            LEFT JOIN rest_currency actual ON actual.ref$=return_currency
            WHERE h.ref$=ANY(skus) AND h.enterprise$=ent AND h.enterprise$=ANY(rest_enterprises(subject,false))
                AND NOT h.is_deleted$;
    WHEN 'authorize' THEN
        IF target_kind IS NULL THEN PERFORM a_raise_error('Choose a destination'); END IF;
        data:='[]';
    WHEN 'cashPlan','profitPlan' THEN
        SELECT jsonb_agg(jsonb_build_object('id',id,'title',title,'income',income) ORDER BY title,id)
        INTO data FROM (
            SELECT c.ref$ id,c.description$ title,d.predefined_name$='inflow$' income FROM rest_cash_flow_item c
            JOIN rest_flow_direction d ON d.ref$=c.direction$ WHERE NOT c.is_deleted$ AND NOT c.is_group$ AND q->>'action'='cashPlan'
            UNION ALL SELECT ref$,description$,true FROM rest_income_item WHERE NOT is_deleted$ AND NOT is_group$ AND q->>'action'='profitPlan'
            UNION ALL SELECT ref$,description$,false FROM rest_expense_item WHERE NOT is_deleted$ AND NOT is_group$ AND q->>'action'='profitPlan'
        ) items;
    WHEN 'production' THEN
        IF ent IS NULL OR (q->>'start') IS NULL THEN PERFORM a_raise_error('Choose enterprise and production period'); END IF;
        WITH sources AS (
            SELECT ref$,date$,code$,'sale' kind,to_jsonb(h) body FROM rest_sale h
            WHERE posted$ AND enterprise$=ANY(rest_enterprises(subject,false)) AND enterprise$=ent AND date$ BETWEEN (q->>'start')::timestamp AND at_date
                AND (wh IS NULL OR warehouse$=wh) AND (dep IS NULL OR department$=dep)
            UNION ALL
            SELECT ref$,date$,code$,'shift',to_jsonb(h) FROM rest_shift h
            WHERE posted$ AND enterprise$=ANY(rest_enterprises(subject,false)) AND enterprise$=ent AND date$ BETWEEN (q->>'start')::timestamp AND at_date
                AND (wh IS NULL OR warehouse$=wh)
        )
        SELECT jsonb_agg(jsonb_build_object('id',ref$,'date',date$,'code',code$,'kind',kind) ORDER BY date$,ref$)
        INTO data FROM sources h WHERE EXISTS (
            SELECT FROM rest_lines(body) l
            CROSS JOIN LATERAL (SELECT coalesce(rest_id(line,'sku$'),rest_id(line,'stock_sku$')) product) product_key
            WHERE rest_needs_output(line) AND rest_output_reserved(h.ref$,rest_id(line,'line_key$'),product,NULL)
                < rest_qty(product,rest_id(line,'uom$'),(line->>'quantity$')::numeric)
        );
    WHEN 'cost' THEN
        WITH movements AS (
            SELECT 'M17' reg,rn$,sku$,quantity$ qty,cost$ amount,CASE WHEN is_debit$ THEN 'In' ELSE 'Out' END direction,
                warehouse$,NULL::uuid series$,NULL::uuid line_key$,NULL::uuid source_document$,NULL::uuid source_line$
              FROM rest_stock_cost WHERE active$ AND recorder$=rec
            UNION ALL SELECT 'M16',rn$,sku$,quantity$,cost$,'Production',NULL,NULL,NULL,NULL,NULL FROM rest_sales_cost WHERE active$ AND recorder$=rec
            UNION ALL SELECT 'M11',rn$,sku$,quantity$,cost$,'Sales',NULL,NULL,NULL,NULL,NULL FROM rest_sales WHERE active$ AND recorder$=rec
            UNION ALL SELECT 'M20',rn$,sku$,quantity$,NULL,CASE WHEN is_debit$ THEN 'In' ELSE 'Out' END,
                warehouse$,series$,line_key$,source_document$,source_line$ FROM rest_series_stock WHERE active$ AND recorder$=rec
            UNION ALL SELECT 'M21',rn$,sku$,allocated_quantity$,cost$,CASE WHEN is_debit$ THEN 'In' ELSE 'Out' END,
                warehouse$,series$,line_key$,source_document$,source_line$ FROM rest_series_cost WHERE active$ AND recorder$=rec
        )
        SELECT jsonb_agg(jsonb_build_object('register',reg,'rn',rn$,'title',s.description$,'qty',qty,'cost',amount,'direction',direction,
            'warehouse',w.description$,'series',r.description$,'line',line_key$,'origin',CASE WHEN rest_doc_ref_allowed(subject,source_document$,false) THEN source_document$ END,
            'sourceLine',CASE WHEN rest_doc_ref_allowed(subject,source_document$,false) THEN source_line$ END)
            ORDER BY reg,rn$) INTO data FROM movements v JOIN rest_sku s ON s.ref$=v.sku$
            LEFT JOIN rest_warehouse w ON w.ref$=v.warehouse$ LEFT JOIN rest_series r ON r.ref$=v.series$;
    WHEN 'rate' THEN
        SELECT jsonb_agg(jsonb_build_object('rate',exchange_rate$,'multiplier',multiplier$,'currency',currency$)) INTO data
        FROM (SELECT DISTINCT ON (currency$) * FROM rest_exchange_rate WHERE period$<=at_date AND currency$=ANY(skus)
            ORDER BY currency$,period$ DESC) r;
    WHEN 'stock' THEN
        WITH balance AS (
            SELECT sku$,sum(CASE WHEN is_debit$ THEN quantity$ ELSE -quantity$ END) qty,
                sum(CASE WHEN is_debit$ THEN cost$ ELSE -cost$ END) cost,max(period$) last_move
            FROM rest_stock_cost WHERE enterprise$=ent AND warehouse$=wh AND active$ AND recorder$ IS DISTINCT FROM rec
              AND (period$,recorder$)<(at_date,stop_id) AND (skus IS NULL OR sku$=ANY(skus)) GROUP BY sku$
        ) SELECT jsonb_agg(jsonb_build_object('sku',sku$,'unit',s.uom$,'title',s.description$,'qty',qty,'cost',cost) ORDER BY s.description$,sku$)
          INTO data FROM balance JOIN rest_sku s ON s.ref$=sku$ WHERE qty<>0 OR skus IS NOT NULL OR last_move>=(q->>'start')::timestamp;
    WHEN 'lots' THEN
        WITH balance AS (
            SELECT sku$,series$,source_document$ doc,source_section$ section,source_line$ line,
                sum(CASE WHEN is_debit$ THEN allocated_quantity$ ELSE -allocated_quantity$ END) qty,
                sum(CASE WHEN is_debit$ THEN cost$ ELSE -cost$ END) cost
            FROM rest_series_cost WHERE enterprise$=ent AND warehouse$=wh AND active$ AND recorder$ IS DISTINCT FROM rec
                AND (period$,recorder$)<(at_date,stop_id) AND sku$=ANY(skus) GROUP BY 1,2,3,4,5
            UNION ALL
            SELECT b.sku$,series$,NULL,NULL,NULL,sum(CASE WHEN is_debit$ THEN quantity$ ELSE -quantity$ END),NULL
            FROM rest_series_stock b JOIN rest_sku s ON s.ref$=b.sku$ JOIN rest_series_mode m ON m.ref$=s.series_mode$
            WHERE b.enterprise$=ent AND b.warehouse$=wh AND b.active$ AND recorder$ IS DISTINCT FROM rec AND m.predefined_name$='quantity$'
                AND (period$,recorder$)<(at_date,stop_id) AND b.sku$=ANY(skus) GROUP BY 1,2
        ) SELECT jsonb_agg(jsonb_build_object('sku',sku$,'unit',s.uom$,'series',series$,'title',r.description$,'expires',r.expires_at$,'supplier',r.supplier_number$,
            'doc',doc,'section',section,'line',line,'qty',qty,'cost',cost) ORDER BY r.expires_at$,series$,doc,line)
            INTO data FROM balance JOIN rest_sku s ON s.ref$=sku$ JOIN rest_series r ON r.ref$=series$ WHERE qty>0 AND (src IS NULL OR doc=src)
                AND (doc IS NULL OR rest_doc_ref_allowed(subject,doc,false));
    WHEN 'menu' THEN
        SELECT jsonb_agg(jsonb_build_object('sku',sku$,'vat',vat_rate$,'price',price$,'source',recorder$,'date',period$))
        INTO data FROM (SELECT DISTINCT ON (sku$,vat_rate$) * FROM rest_menu_price p
            WHERE enterprise$=ent AND active$ AND sku$=ANY(skus) AND recorder$ IS DISTINCT FROM rec AND period$<=at_date
              AND (department$=dep OR rest_id(to_jsonb(p),'department$') IS NULL)
            ORDER BY sku$,vat_rate$,(department$=dep) DESC NULLS LAST,period$ DESC,recorder$) latest;
    WHEN 'recipe' THEN
        SELECT jsonb_agg(jsonb_build_object('sku',sku$,'recipe',recipe$,'date',period$)) INTO data FROM (
            SELECT DISTINCT ON (sku$) * FROM rest_active_recipe WHERE active$ AND sku$=ANY(skus) AND recorder$ IS DISTINCT FROM rec
            AND period$<=at_date ORDER BY sku$,period$ DESC,recorder$) latest;
    WHEN 'supplier' THEN
        SELECT jsonb_agg(jsonb_build_object('sku',supplier_sku$,'unit',supplier_unit$,'net',price$,'gross',gross_price$,'source',recorder$)) INTO data
        FROM (SELECT DISTINCT ON (supplier_sku$,supplier_unit$) * FROM rest_supplier_price WHERE supplier$=party AND active$
             AND supplier_sku$=ANY(skus) AND recorder$ IS DISTINCT FROM rec AND period$<=at_date
             ORDER BY supplier_sku$,supplier_unit$,period$ DESC,recorder$) latest;
    WHEN 'debt' THEN
        SELECT jsonb_agg(jsonb_build_object('partner',partner$,'basis',basis$,'role',partner_type$,'currency',currency$,'organization',organization$,
            'item',item$,'amount',balance,'kind',(SELECT predefined_name$ FROM rest_partner_type WHERE ref$=b.partner_type$),
            'limit',rest_source_limit(src,rest_id(to_jsonb(b),'basis$'),rest_id(to_jsonb(b),'item$'),rec))
            ORDER BY partner$,basis$,currency$,item$)
        INTO data FROM (SELECT partner$,basis$,partner_type$,currency$,organization$,item$,sum(CASE WHEN is_debit$ THEN currency_amount$ ELSE -currency_amount$ END) balance
            FROM rest_partner_balance WHERE active$ AND enterprise$=ent
              AND (requested_org IS NULL OR organization$=requested_org)
              AND rest_doc_ref_allowed(subject,recorder$,false)
              AND (basis$<='00000000-0000-0000-0000-00000000ffff'::uuid OR rest_doc_ref_allowed(subject,basis$,false)) AND (partner$=party OR party IS NULL AND basis$=src)
              AND recorder$ IS DISTINCT FROM rec AND (period$,recorder$)<(at_date,stop_id)
            GROUP BY 1,2,3,4,5,6) b WHERE balance<>0
            -- F-10 has no source and lists all available balances. For a
            -- related payment use the source's actual dimensions, even when
            -- its own balance is zero and the partner setting has changed.
            AND (src IS NULL OR EXISTS(
                SELECT FROM rest_partner_balance m WHERE m.active$ AND m.recorder$=src AND m.enterprise$=ent
                AND (m.partner$,m.partner_type$,m.organization$,m.currency$,m.basis$,m.item$)=
                    (b.partner$,b.partner_type$,b.organization$,b.currency$,b.basis$,b.item$)
                AND (NOT EXISTS(SELECT FROM rest_sale WHERE ref$=src)
                    OR rest_id(to_jsonb(m),'basis$') IS NOT DISTINCT FROM
                        CASE WHEN rest_by_document(m.partner$,m.partner_type$,src) THEN src END)
            ));
    WHEN 'staffMonth' THEN
        IF ent IS NULL OR dep IS NULL THEN PERFORM a_raise_error('Choose an enterprise and department'); END IF;
        WITH bounds AS (
            SELECT date_trunc('month',at_date) lo,date_trunc('month',at_date)+interval '1 month' hi
        ), history AS (
            SELECT e.*,lead(period$) OVER (PARTITION BY employee$,position$ ORDER BY period$,recorder$) AS until_day
            FROM rest_employee e,bounds WHERE active$ AND enterprise$=ent AND period$<hi
        ), shifts AS (
            SELECT h.employee$,h.position$,p.period$::date AS workday,sum(t.hours$) AS hours
            FROM history h JOIN rest_change_reason r ON r.ref$=h.reason$ CROSS JOIN bounds
            LEFT JOIN rest_staffing p ON p.enterprise$=ent AND p.department$=dep AND p.employee$=h.employee$ AND p.position$=h.position$
                AND p.period$>=greatest(h.period$,lo) AND p.period$<least(h.until_day,hi)
            LEFT JOIN rest_shift_type t ON t.ref$=p.shift_type$ AND NOT t.is_deleted$
            WHERE r.predefined_name$='hiring$' AND h.department$=dep AND (h.until_day IS NULL OR h.until_day>lo)
            GROUP BY h.employee$,h.position$,p.period$::date
        )
        SELECT jsonb_agg(entry ORDER BY employee$,position$) INTO data FROM (
            SELECT employee$,position$,jsonb_build_object('employee',employee$,'position',position$,
                'schedule',coalesce(jsonb_agg(jsonb_build_object('date',workday,'hours',hours) ORDER BY workday)
                    FILTER(WHERE workday IS NOT NULL),'[]'::jsonb)) entry
            FROM shifts GROUP BY employee$,position$
        ) a;
    WHEN 'staff' THEN
        IF src IS NOT NULL THEN
            SELECT jsonb_agg(jsonb_build_object('employee',e.person,'position',e.pos,'department',e.department,
              'title',concat_ws(' · ',person.description$,pos.description$,method.description$),
              'method',e.method,'rate',e.rate,'hours',e.hours-u.used,'amount',round(e.hours*e.raw_rate,2)-u.paid)
              ORDER BY e.person,e.pos,e.method,e.rate)
            INTO data FROM rest_earned(src) e JOIN rest_person person ON person.ref$=e.person
            JOIN rest_position pos ON pos.ref$=e.pos JOIN rest_accrual_type method ON method.ref$=e.method
            CROSS JOIN LATERAL (
                SELECT coalesce(sum(g.quantity$),0) used,coalesce(sum(g.amount$),0) paid
                FROM rest_payroll h,unnest(h.employees$) g WHERE h.posted$ AND h.enterprise$=ent AND h.basis$=src AND h.ref$ IS DISTINCT FROM rec
                AND g.person$=e.person AND g.position$=e.pos AND g.accrual_type$=e.method AND g.rate$=e.rate
            ) u WHERE e.hours>u.used AND EXISTS(SELECT FROM rest_timesheet t WHERE t.ref$=src AND t.enterprise$=ent AND t.posted$
                AND (dep IS NULL OR t.department$=dep));
        ELSE
        SELECT jsonb_agg(jsonb_build_object('employee',employee$,'position',position$,'department',department$,'salary',salary$,'rate',hourly_rate$)
            ORDER BY employee$,position$) INTO data FROM (
            SELECT DISTINCT ON (employee$,position$) * FROM rest_employee WHERE enterprise$=ent AND period$<=at_date AND active$
              AND recorder$ IS DISTINCT FROM rec ORDER BY employee$,position$,period$ DESC,recorder$) latest
            JOIN rest_change_reason r ON r.ref$=reason$ WHERE r.predefined_name$='hiring$' AND (dep IS NULL OR department$=dep);
        END IF;
    WHEN 'supplied' THEN
        SELECT jsonb_agg(jsonb_build_object('key',line,'qty',amount,'unit',unit)) INTO data FROM (
            SELECT g.source_line$ line,g.quantity$ amount,g.uom$ unit FROM rest_surplus d,unnest(d.goods$) g
            WHERE d.posted$ AND d.enterprise$=ANY(rest_enterprises(subject,false)) AND d.inventory$=src AND d.ref$ IS DISTINCT FROM rec
            UNION ALL SELECT g.source_line$,g.quantity$,g.uom$ FROM rest_write_off d,unnest(d.goods$) g
            WHERE d.posted$ AND d.enterprise$=ANY(rest_enterprises(subject,false)) AND d.inventory$=src AND d.ref$ IS DISTINCT FROM rec
        ) used;
    WHEN 'used' THEN
        SELECT jsonb_agg(line) INTO data FROM (
            SELECT jsonb_build_object('key',g.sale_line$,'qty',g.quantity$,'unit',g.uom$,'doc',h.ref$,'output',true) line
            FROM rest_output h,unnest(h.outputs$) g WHERE h.posted$ AND h.enterprise$=ANY(rest_enterprises(subject,false)) AND h.ref$ IS DISTINCT FROM rec AND (h.sale$=src OR h.shift$=src)
            UNION ALL SELECT jsonb_build_object('key',a.source_line$,'series',a.series$,'qty',a.quantity$,'unit',a.uom$,'doc',h.ref$)
            FROM rest_customer_return h,unnest(h.allocations$) a WHERE h.posted$ AND h.enterprise$=ANY(rest_enterprises(subject,false)) AND h.ref$ IS DISTINCT FROM rec AND h.sale$=src
            UNION ALL SELECT jsonb_build_object('key',g.sale_line$,'qty',g.quantity$,'unit',g.uom$,'doc',h.ref$)
            FROM rest_customer_return h,unnest(h.goods$) g WHERE h.posted$ AND h.enterprise$=ANY(rest_enterprises(subject,false)) AND h.ref$ IS DISTINCT FROM rec AND h.sale$=src
              AND NOT EXISTS(SELECT FROM unnest(h.allocations$) a WHERE a.line_key$=g.line_key$)
            UNION ALL SELECT jsonb_build_object('key',coalesce(rest_id(to_jsonb(g),'receipt_line$'),(SELECT a.source_line$ FROM unnest(h.allocations$) a WHERE a.line_key$=g.line_key$ LIMIT 1)),
                'qty',g.book_quantity$,'unit',g.uom$,'doc',h.ref$)
            FROM rest_supplier_return h,unnest(h.goods$) g WHERE h.posted$ AND h.enterprise$=ANY(rest_enterprises(subject,false)) AND h.ref$ IS DISTINCT FROM rec AND g.receipt$=src
        ) u;
    WHEN 'wages' THEN
        SELECT jsonb_agg(jsonb_build_object('employee',employee$,'department',department$,'month',accrual_period$,'amount',due)) INTO data
        FROM (SELECT employee$,department$,accrual_period$,sum(CASE WHEN is_debit$ THEN amount$ ELSE -amount$ END) due
            FROM rest_payroll_balance p WHERE p.enterprise$=ent AND rest_doc_ref_allowed(subject,p.recorder$,false) AND p.active$ AND p.recorder$ IS DISTINCT FROM rec AND (p.period$,p.recorder$)<(at_date,stop_id)
            AND EXISTS(SELECT FROM rest_payroll_balance b WHERE b.recorder$=src AND b.employee$=p.employee$ AND b.department$=p.department$ AND b.accrual_period$=p.accrual_period$)
            GROUP BY 1,2,3) w WHERE due>0;
    WHEN 'service' THEN
        SELECT jsonb_agg(jsonb_build_object('id',ref$) ORDER BY posted$ DESC,date$,ref$) INTO data
            FROM rest_service_receipt WHERE enterprise$=ANY(rest_enterprises(subject,false)) AND payment$=src AND NOT is_deleted$;
    WHEN 'banquetAdvance','banquetNeeds' THEN
        banquet:=rest_require_banquet(src,jsonb_build_object('date$',at_date,'ref$',stop_id,'enterprise$',ent));
        IF q->>'action'='banquetAdvance' THEN
            PERFORM rest_check_pooled_advances(ARRAY[rest_id(banquet,'partner$')],at_date);
            PERFORM rest_banquet_advance(banquet,NULL);
            SELECT jsonb_agg(jsonb_build_object('doc',pay_id,'amount',paid) ORDER BY pay_id) INTO data
            FROM (SELECT m.recorder$ pay_id,sum(m.currency_amount$) paid
                FROM rest_rows(banquet,'payments$') p JOIN rest_partner_balance m ON m.recorder$=rest_id(p,'payment_document$')
                WHERE m.active$ AND m.is_debit$ AND rest_doc_ref_allowed(subject,m.recorder$,false) GROUP BY m.recorder$) matches;
        ELSE
            SELECT jsonb_agg(jsonb_build_object('warehouse',n.wh,'title',concat_ws(' · ',w.description$,w.code$),
                'version',banquet->>'version$','sku',product,'unit',unit_id,
                'qty',need-used,'cost',amount-round(amount*used/need,2)) ORDER BY n.wh,product)
            INTO data FROM rest_banquet_need(src,rec) n JOIN rest_warehouse w ON w.ref$=n.wh WHERE need>used;
        END IF;
    WHEN 'paid' THEN
        SELECT jsonb_agg(jsonb_build_object('doc',ref$,'amount',total$)) INTO data FROM rest_cash_in WHERE posted$ AND rest_doc_ref_allowed(subject,ref$,false) AND basis$=src AND ref$ IS DISTINCT FROM rec
            AND operation$=(SELECT ref$ FROM rest_income_operation WHERE predefined_name$='other$');
    ELSE PERFORM a_raise_error('Unknown posting query');
    END CASE;
    output_value.answer$:=coalesce(data,'[]'::jsonb)::text;
    output_value.request$:='';
END;
$body$ LANGUAGE plpgsql;
