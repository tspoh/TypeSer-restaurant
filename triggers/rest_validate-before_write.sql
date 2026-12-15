--<<MD
-- Trigger type: before_write
DROP PROCEDURE IF EXISTS event_rest_validate CASCADE;
CREATE PROCEDURE event_rest_validate(
    IN ctx a_ctx,
    INOUT result a_result,
    IN write_ctx a_before_write_ctx
) AS
--MD>>
$body$
DECLARE
    doc jsonb; old_doc jsonb; kind text;
    receipt rest_receipt; supplier_return rest_supplier_return; cur uuid;
BEGIN
    IF result.failed THEN RETURN; END IF;
    SELECT type_name INTO STRICT kind FROM a_type_map WHERE id=write_ctx.type_id;
    EXECUTE format('SELECT to_jsonb(t) FROM %s t',write_ctx.candidate_data_rel) INTO STRICT doc;
    IF write_ctx.operation='update' THEN
        EXECUTE format('SELECT to_jsonb(t) FROM %s t',write_ctx.old_data_rel) INTO STRICT old_doc;
    END IF;
    IF NOT rest_setup_write(ctx,write_ctx.load_mode,write_ctx.params) THEN
        PERFORM rest_check_change(ctx,kind,doc,old_doc);
    END IF;
    -- Freeze only on posting. A failed save rolls the candidate back with its movements.
    IF kind IN ('rest_receipt','rest_supplier_return') AND doc->>'posted$'='true'
       AND rest_id(doc,'currency$') IS NULL THEN
        cur:=rest_supplier_currency(NULL,rest_id(doc,'partner$'),old_doc);
        IF cur IS NULL THEN PERFORM a_raise_error('Settlement: currency required'); END IF;
        IF kind='rest_receipt' THEN
            receipt:=a_write_temp_row(write_ctx.candidate_data_rel,NULL::rest_receipt);
            receipt.currency$:=cur;
            PERFORM a_write_temp_replace_row(write_ctx.candidate_data_rel,receipt);
            doc:=to_jsonb(receipt);
        ELSE
            supplier_return:=a_write_temp_row(write_ctx.candidate_data_rel,NULL::rest_supplier_return);
            supplier_return.currency$:=cur;
            PERFORM a_write_temp_replace_row(write_ctx.candidate_data_rel,supplier_return);
            doc:=to_jsonb(supplier_return);
        END IF;
    END IF;
    PERFORM rest_validate_object(kind,doc,old_doc,write_ctx.load_mode);
END;
$body$ LANGUAGE plpgsql;

-- Reference domains use distinct empty references. Union empties can also be null.
CREATE OR REPLACE FUNCTION rest_id(j jsonb,k text) RETURNS uuid
LANGUAGE sql IMMUTABLE PARALLEL SAFE AS $$
    SELECT CASE WHEN (j->>k)::uuid>'00000000-0000-0000-0000-00000000ffff'::uuid THEN (j->>k)::uuid END
$$;

CREATE OR REPLACE FUNCTION rest_rows(j jsonb,k text) RETURNS SETOF jsonb
LANGUAGE sql IMMUTABLE PARALLEL SAFE AS $$
    SELECT value FROM jsonb_array_elements(nullif(j->k,'null'::jsonb))
$$;

CREATE OR REPLACE FUNCTION rest_lock(k text) RETURNS void LANGUAGE sql VOLATILE AS $$
    SELECT pg_advisory_xact_lock(hashtextextended(current_schema()||'/restaurant/'||k,0))
$$;

CREATE OR REPLACE FUNCTION rest_document(id uuid) RETURNS jsonb LANGUAGE plpgsql STABLE AS $$
DECLARE name text; doc jsonb;
BEGIN
    SELECT type_name INTO name FROM a_type_map WHERE a_type_map.id='1'||right(rest_document.id::text,4) AND typ='md_document';
    IF name IS NOT NULL THEN
        EXECUTE format('SELECT to_jsonb(d) FROM %I d WHERE ref$=$1',name) INTO doc USING id;
    END IF;
    RETURN doc;
END;
$$;

CREATE OR REPLACE FUNCTION rest_require_basis(id uuid,doc jsonb) RETURNS jsonb LANGUAGE plpgsql AS $$
DECLARE src jsonb:=rest_document(id);
BEGIN
    IF src IS NULL OR NOT (src->>'posted$')::boolean OR (src->>'is_deleted$')::boolean
        OR ((src->>'date$')::timestamp,id)>=((doc->>'date$')::timestamp,rest_id(doc,'ref$'))
        OR rest_id(src,'enterprise$') IS DISTINCT FROM rest_id(doc,'enterprise$') THEN
        PERFORM a_raise_error(format('%s: basis %s must be posted earlier for the same enterprise',doc->>'code$',coalesce(src->>'code$',id::text)));
    END IF;
    RETURN src;
END;
$$;

CREATE OR REPLACE FUNCTION rest_qty(sku uuid,unit_id uuid,q numeric) RETURNS numeric LANGUAGE plpgsql STABLE AS $$
DECLARE n numeric;
BEGIN
    SELECT q*factor$ INTO n FROM rest_uom WHERE ref$=unit_id AND owner$=sku AND NOT is_deleted$ AND factor$>0;
    IF n IS NULL THEN PERFORM a_raise_error(format('SKU %s: incompatible unit or quantity',sku)); END IF;
    IF abs(n)>=1000000000 OR round(n,6)<>n THEN
        PERFORM a_raise_error(format('SKU %s: storage quantity %s does not fit (15,6)',sku,n));
    END IF;
    RETURN n;
END;
$$;

-- Flatten only the physical line collections. A row key is scoped to its section.
CREATE OR REPLACE FUNCTION rest_lines(d jsonb) RETURNS TABLE(section text,line jsonb,container jsonb)
LANGUAGE sql IMMUTABLE AS $$
    SELECT k,l,d FROM unnest(ARRAY['goods$','inputs$','outputs$','stock$','components$','lines$']) k
        CROSS JOIN LATERAL rest_rows(d,k) l
    UNION ALL SELECT 'inputs$',i,o FROM rest_rows(d,'outputs$') o CROSS JOIN LATERAL rest_rows(o,'inputs$') i
    UNION ALL SELECT 'outputs$',o,i FROM rest_rows(d,'inputs$') i CROSS JOIN LATERAL rest_rows(i,'outputs$') o
    UNION ALL SELECT 'lines$',l,c FROM rest_rows(d,'operations$') c CROSS JOIN LATERAL rest_rows(c,'lines$') l
$$;

CREATE OR REPLACE FUNCTION rest_check_money(kind text,d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE op jsonb; l jsonb; n numeric; paid numeric; due numeric:=0; value numeric; location text;
    tax numeric; discount numeric; allocated numeric:=0; charges numeric:=0; net numeric;
BEGIN
    IF kind='rest_shift' THEN
        IF EXISTS(SELECT FROM rest_rows(d,'operations$')) AND
           (EXISTS(SELECT FROM rest_rows(d,'lines$')) OR EXISTS(SELECT FROM rest_rows(d,'payment_types$'))) THEN
            PERFORM a_raise_error('Shift: use one payment level');
        END IF;
        FOR op IN SELECT * FROM rest_rows(d,'operations$') UNION ALL SELECT d WHERE NOT EXISTS(SELECT FROM rest_rows(d,'operations$')) LOOP
            n:=0;
            FOR l IN SELECT * FROM rest_rows(op,'lines$') LOOP
                value:=round((l->>'quantity$')::numeric*(l->>'gross_price$')::numeric,2)-(l->>'discount_amount$')::numeric;
                IF rest_id(l,'component_of$') IS NOT NULL THEN value:=0; END IF;
                IF value IS DISTINCT FROM (l->>'gross_total$')::numeric OR value<0 THEN
                    PERFORM a_raise_error(format('%s lines %s gross_total: expected %s, got %s',d->>'code$',l->>'line_key$',value,l->>'gross_total$'));
                END IF;
                n:=n+value;
            END LOOP;
            SELECT coalesce(sum((p->>'amount$')::numeric),0) INTO paid FROM rest_rows(op,'payment_types$') p;
            IF n<>paid THEN PERFORM a_raise_error(format('Shift %s: payments %s, sales %s',op->>'operation_number$',paid,n)); END IF;
            due:=due+n;
        END LOOP;
        IF due<>(d->>'revenue$')::numeric OR due<>(d->>'payable$')::numeric THEN PERFORM a_raise_error('Shift: revenue or payable mismatch'); END IF;
    ELSIF kind IN ('rest_receipt','rest_sale','rest_customer_return','rest_supplier_return') THEN
        FOR l IN SELECT * FROM rest_rows(d,'goods$') LOOP
            location:=format('%s goods %s',d->>'code$',l->>'line_key$');
            n:=round((l->>'quantity$')::numeric*(l->>'gross_price$')::numeric,2)-coalesce((l->>'discount_amount$')::numeric,0);
            IF rest_id(l,'component_of$') IS NOT NULL THEN n:=0; END IF;
            -- A partial customer return is checked against cumulative original amounts under the sale lock.
            IF kind='rest_customer_return' THEN
                due:=due+(l->>'gross_total$')::numeric;
                CONTINUE;
            END IF;
            IF n<>(l->>'gross_total$')::numeric OR n<0 THEN
                PERFORM a_raise_error(format('%s gross_total: expected %s, got %s',location,n,l->>'gross_total$'));
            END IF;
            IF n<>(l->>'net_total$')::numeric+(l->>'vat$')::numeric OR (NOT (d->>'apply_vat$')::boolean AND (l->>'vat$')::numeric<>0)
            THEN PERFORM a_raise_error(location||' VAT mismatch'); END IF;
            IF rest_id(l,'component_of$') IS NULL THEN
                SELECT CASE WHEN NOT (d->>'apply_vat$')::boolean THEN 0
                    WHEN predefined_name$ IN ('vat_10$','vat_10_110$') THEN .1
                    WHEN predefined_name$ IN ('vat_18$','vat_18_118$') THEN .18
                    WHEN predefined_name$ IN ('vat_20$','vat_20_120$') THEN .2 ELSE 0 END
                INTO tax FROM rest_vat_rate WHERE ref$=rest_id(l,'vat_rate$');
                IF NOT (d->>'apply_vat$')::boolean THEN tax:=0; END IF;
                discount:=coalesce((l->>'discount_amount$')::numeric,0);
                net:=round(n/(1+tax),2);
                IF tax IS NULL OR discount<0 OR net IS DISTINCT FROM (l->>'net_total$')::numeric
                    OR (CASE WHEN (d->>'includes_vat$')::boolean THEN
                        round((l->>'gross_price$')::numeric/(1+tax),2)<>(l->>'net_price$')::numeric
                    ELSE round((l->>'net_price$')::numeric*(1+tax),2)<>(l->>'gross_price$')::numeric END)
                THEN PERFORM a_raise_error(location||': net price, VAT or discount mismatch'); END IF;
            END IF;
            due:=due+n;
            IF kind='rest_receipt' THEN
                IF (l->>'immediate_write_off$')::boolean AND (l->>'extra_costs$')::numeric<>0 THEN
                    PERFORM a_raise_error(location||': overhead on excluded line'); END IF;
                IF (l->>'extra_costs$')::numeric<0 OR
                   ((l->>'extra_costs$')::numeric<>0 AND NOT EXISTS(SELECT FROM rest_rows(d,'extra_costs$'))) THEN
                    PERFORM a_raise_error('Receipt: overhead allocation must match extra costs and be nonnegative');
                END IF;
                allocated:=allocated+(l->>'extra_costs$')::numeric;
            END IF;
            IF kind='rest_receipt' AND (l->>'book_cost$')::numeric <>
                (CASE WHEN (d->>'capitalize_vat$')::boolean THEN n ELSE (l->>'net_total$')::numeric END)+(l->>'extra_costs$')::numeric THEN
                PERFORM a_raise_error(location||' book_cost: purchase plus allocated overhead required');
            END IF;
        END LOOP;
        IF kind='rest_receipt' THEN
            FOR l IN SELECT * FROM rest_rows(d,'extra_costs$') LOOP
                IF (l->>'net_total$')::numeric<0 OR (l->>'gross_total$')::numeric<0 OR (l->>'vat$')::numeric<0 THEN
                    PERFORM a_raise_error('Receipt: overhead amounts must be nonnegative'); END IF;
                IF (l->>'gross_total$')::numeric<>(l->>'net_total$')::numeric+(l->>'vat$')::numeric OR
                    (NOT (d->>'apply_vat$')::boolean AND (l->>'vat$')::numeric<>0) THEN PERFORM a_raise_error('Overhead VAT mismatch'); END IF;
                charges:=charges+(l->>CASE WHEN (d->>'capitalize_vat$')::boolean THEN 'gross_total$' ELSE 'net_total$' END)::numeric;
                due:=due+(l->>'gross_total$')::numeric;
            END LOOP;
            IF charges<>allocated THEN PERFORM a_raise_error('Receipt: overhead allocation must match extra costs'); END IF;
        END IF;
    ELSE RETURN;
    END IF;
    IF due<>(d->>'total$')::numeric THEN PERFORM a_raise_error(format('%s total: expected %s, got %s',d->>'code$',due,d->>'total$')); END IF;
END;
$$;

CREATE OR REPLACE FUNCTION rest_catalog_history(kind text,d jsonb,old_d jsonb,removing boolean) RETURNS void LANGUAGE plpgsql AS $$
DECLARE id uuid:=rest_id(old_d,'ref$'); product uuid; changed boolean;
BEGIN
    IF NOT removing AND (((d->>'is_deleted$')::boolean IS TRUE AND (old_d->>'is_deleted$')::boolean IS NOT TRUE)
        OR d->'owner$' IS DISTINCT FROM old_d->'owner$' OR (kind='rest_partner_sku' AND d->'sku$' IS DISTINCT FROM old_d->'sku$')) THEN
        PERFORM rest_lock('document/'||id);
        PERFORM rest_referenced(kind,id);
    END IF;
    IF kind='rest_partner' AND d->'by_document$' IS DISTINCT FROM old_d->'by_document$' THEN
        PERFORM rest_lock('partner/'||id);
    END IF;
    IF kind NOT IN ('rest_sku','rest_series','rest_uom') THEN RETURN; END IF;
    product:=CASE WHEN kind='rest_sku' THEN id ELSE rest_id(old_d,'owner$') END;
    PERFORM rest_lock('stock/'||product);
    changed:=removing OR d->'owner$' IS DISTINCT FROM old_d->'owner$' OR d->'factor$' IS DISTINCT FROM old_d->'factor$'
        OR d->'series_mode$' IS DISTINCT FROM old_d->'series_mode$' OR d->'uom$' IS DISTINCT FROM old_d->'uom$'
        OR (d->>'is_deleted$')::boolean IS TRUE;
    IF changed AND ((kind='rest_series' AND EXISTS(SELECT FROM rest_series_stock WHERE series$=id AND active$))
        OR (kind<>'rest_series' AND EXISTS(SELECT FROM rest_stock_cost WHERE sku$=product AND active$))) THEN
        PERFORM a_raise_error(format('%s %s: stock history exists. Cancel dependent documents first.',kind,old_d->>'code$'));
    END IF;
    IF kind='rest_sku' AND d->'kind$' IS DISTINCT FROM old_d->'kind$' AND EXISTS(
        SELECT FROM rest_sku_value v WHERE v.sku$=id AND NOT EXISTS(
            SELECT FROM rest_sku_kind_property p WHERE p.owner$=rest_id(d,'kind$') AND p.property$=v.property$))
    THEN PERFORM a_raise_error('Item kind is incompatible with existing property values'); END IF;
END;
$$;

-- A partial draft may omit a side, but filled references must agree.
CREATE OR REPLACE FUNCTION rest_check_location(d jsonb, second_side boolean, exchange boolean, posting boolean)
RETURNS void LANGUAGE plpgsql STABLE AS $$
DECLARE
    loc uuid:=rest_id(d,CASE WHEN second_side THEN 'offset_location$' ELSE 'cash_location$' END);
    org uuid:=rest_id(d,CASE WHEN second_side THEN 'offset_organization$' ELSE 'organization$' END);
    cur uuid:=rest_id(d,CASE WHEN second_side AND exchange THEN 'purchase_currency$' ELSE 'currency$' END);
    cash boolean:=(d->>CASE WHEN second_side THEN 'offset_cash$' ELSE 'cash$' END)::boolean;
BEGIN
    IF loc IS NULL AND NOT posting THEN RETURN; END IF;
    IF posting AND (org IS NULL OR cur IS NULL) OR NOT EXISTS(
        SELECT FROM rest_till WHERE cash AND ref$=loc AND NOT is_deleted$ AND owner$=rest_id(d,'enterprise$')
            AND (org IS NULL OR organization$=org) AND (cur IS NULL OR currency$=cur)
        UNION ALL
        SELECT FROM rest_bank_account b JOIN rest_organization o ON o.ref$=b.owner$ AND NOT o.is_deleted$
            WHERE NOT cash AND b.ref$=loc AND NOT b.is_deleted$
            AND (org IS NULL OR b.owner$=org) AND (cur IS NULL OR b.currency$=cur)
    ) THEN PERFORM a_raise_error('Cash: location, currency, legal entity or amount mismatch'); END IF;
END;
$$;

-- Use the same fallback for posting, draft checks and the form's batch lookup.
CREATE OR REPLACE FUNCTION rest_debt_currency(explicit_currency uuid,party uuid) RETURNS uuid
LANGUAGE sql STABLE AS $$
    SELECT coalesce(explicit_currency,
        (SELECT rest_id(to_jsonb(p),'currency$') FROM rest_partner p WHERE ref$=party AND NOT is_deleted$ AND NOT is_group$),
        (SELECT rest_id(to_jsonb(s),'base_currency$') FROM rest_settings s WHERE predefined_name$='value$'))
$$;

-- A return may have many lines. Every active movement must agree, including
-- when settlements are pooled by partner and have no document basis.
CREATE OR REPLACE FUNCTION rest_recorded_currency(doc jsonb) RETURNS uuid
LANGUAGE plpgsql STABLE AS $$
DECLARE currencies uuid[];
BEGIN
    SELECT ARRAY(SELECT DISTINCT rest_id(to_jsonb(m),'currency$') FROM rest_partner_balance m
        WHERE m.active$ AND m.recorder$=rest_id(doc,'ref$') AND m.enterprise$=rest_id(doc,'enterprise$'))
        INTO currencies;
    IF cardinality(currencies)<>1 OR currencies[1] IS NULL THEN
        PERFORM a_raise_error(format('Document %s: missing or inconsistent currency in posted supplier movements',doc->>'code$'));
    END IF;
    RETURN currencies[1];
END;
$$;

-- A legacy blank is different from clearing a previously populated field.
CREATE OR REPLACE FUNCTION rest_supplier_currency(cur uuid,party uuid,previous_doc jsonb) RETURNS uuid
LANGUAGE sql STABLE AS $$
    SELECT CASE WHEN cur IS NULL AND previous_doc->>'posted$'='true' AND rest_id(previous_doc,'currency$') IS NULL
        THEN rest_recorded_currency(previous_doc)
        ELSE rest_debt_currency(cur,party) END
$$;

CREATE OR REPLACE FUNCTION rest_receipt_currency(source_doc rest_receipt) RETURNS uuid
LANGUAGE sql STABLE AS $$
    SELECT CASE WHEN source_doc.posted$ THEN rest_recorded_currency(to_jsonb(source_doc))
        ELSE rest_debt_currency(rest_id(to_jsonb(source_doc),'currency$'),source_doc.partner$) END
$$;

CREATE OR REPLACE FUNCTION rest_check_receipts(kind text,d jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE link record; source_doc rest_receipt; org uuid:=rest_id(d,'organization$');
    cur uuid; expected uuid; party uuid:=rest_id(d,'partner$');
BEGIN
    IF kind='rest_supplier_return' THEN
        cur:=rest_debt_currency(rest_id(d,'currency$'),party);
    END IF;
    FOR link IN
        SELECT rest_id(d,'receipt$') id,1 n WHERE kind='rest_transfer'
        UNION ALL
        SELECT rest_id(g,'receipt$'),n FROM rest_rows(d,'goods$') WITH ORDINALITY goods(g,n)
            WHERE kind='rest_supplier_return'
    LOOP
        IF link.id IS NULL THEN CONTINUE; END IF;
        SELECT * INTO source_doc FROM rest_receipt
            WHERE ref$=link.id AND enterprise$=rest_id(d,'enterprise$') AND NOT is_deleted$;
        IF NOT FOUND THEN PERFORM a_raise_error('Source document unavailable'); END IF;
        IF org IS NOT NULL AND ((d->>'posted$')::boolean OR rest_id(to_jsonb(source_doc),'organization$') IS NOT NULL)
           AND org IS DISTINCT FROM source_doc.organization$ THEN
            IF kind='rest_transfer' THEN
                PERFORM a_raise_error('Transfer: the legal entity differs from the receipt');
            END IF;
            PERFORM a_raise_error(format('Supplier return line %s: receipt %s belongs to a different legal entity',link.n,source_doc.code$));
        END IF;
        IF kind='rest_supplier_return' AND ((d->>'posted$')::boolean OR party IS NOT NULL OR rest_id(d,'currency$') IS NOT NULL) THEN
            expected:=rest_receipt_currency(source_doc);
            IF expected IS DISTINCT FROM cur THEN
                PERFORM a_raise_error(format('Supplier return line %s: receipt %s currency %s, return currency %s',link.n,source_doc.code$,
                    coalesce((SELECT code$ FROM rest_currency WHERE ref$=expected),'unset'),
                    coalesce((SELECT code$ FROM rest_currency WHERE ref$=cur),'unset')));
            END IF;
        END IF;
    END LOOP;
END;
$$;

CREATE OR REPLACE FUNCTION rest_validate_object(kind text,d jsonb,old_d jsonb,loading boolean) RETURNS void LANGUAGE plpgsql AS $$
DECLARE posting boolean:=(d->>'posted$')::boolean IS TRUE; id uuid:=rest_id(d,'ref$');
    owner_id uuid:=rest_id(d,'owner$'); company uuid:=rest_id(d,'enterprise$'); ref uuid;
    field text; p jsonb; r record; sku uuid; unit_id uuid; k uuid; seen uuid[]:='{}'; lot jsonb;
    choices uuid[]; operation_name text;
    rows_by_key jsonb:='{}'; location text; base uuid; child uuid; price numeric;
BEGIN
    IF posting AND (d->>'is_deleted$')::boolean THEN PERFORM a_raise_error('Cancel posting before marking for deletion'); END IF;
    IF old_d IS NOT NULL AND NOT (d ? 'posted$') THEN PERFORM rest_catalog_history(kind,d,old_d,false); END IF;
    IF d ? 'parent$' AND NOT (d ? 'posted$') THEN
        ref:=rest_id(d,'parent$');
        IF ref IS NOT NULL THEN
            PERFORM rest_lock('hierarchy/'||kind);
            WHILE ref IS NOT NULL LOOP
                IF ref=id OR ref=ANY(seen) THEN PERFORM a_raise_error(kind||': parent cycle'); END IF;
                seen:=array_append(seen,ref);
                EXECUTE format('SELECT to_jsonb(t) FROM %I t WHERE ref$=$1',kind) INTO p USING ref;
                IF p IS NULL OR (p->>'is_deleted$')::boolean THEN PERFORM a_raise_error(kind||': invalid parent'); END IF;
                ref:=rest_id(p,'parent$');
            END LOOP;
        END IF;
    END IF;
    IF kind='rest_uom' AND (d->>'factor$')::numeric<=0 THEN PERFORM a_raise_error('Unit factor must be positive'); END IF;
    IF kind='rest_series' AND (d->>'expires_at$')::timestamp>'0001-01-01' AND
        (d->>'expires_at$')::timestamp<(d->>'produced_at$')::timestamp THEN PERFORM a_raise_error('Series: expiration precedes production'); END IF;
    IF kind='rest_sku' AND NOT loading AND rest_id(d,'uom$') IS NOT NULL THEN PERFORM rest_qty(id,rest_id(d,'uom$'),1); END IF;
    IF kind='rest_attachment' AND owner_id IS NULL THEN PERFORM a_raise_error('Attachment: saved owner required'); END IF;
    IF NOT (d ? 'posted$') THEN RETURN; END IF;
    -- Access to both versions was checked by rest_check_change. A pure reversal
    -- keeps the historical pair. OnWrite still checks dependencies and clears movements.
    IF old_d->>'posted$'='true' AND d->>'posted$'='false'
       AND (old_d-ARRAY['posted$','version$'])=(d-ARRAY['posted$','version$']) THEN
        RETURN;
    END IF;
    IF rest_access_rule(kind)='ENT' THEN
        PERFORM pg_advisory_xact_lock_shared(hashtextextended(current_schema()||'/restaurant/enterprise-composition',0));
        SELECT rest_active_organizations(to_jsonb(e)) INTO choices FROM rest_enterprise e
            WHERE e.ref$=company AND NOT e.is_deleted$;
        IF NOT FOUND OR cardinality(choices)=0 THEN PERFORM a_raise_error('Enterprise requires at least one active legal entity'); END IF;
        FOREACH field IN ARRAY ARRAY['organization$','offset_organization$'] LOOP
            ref:=rest_id(d,field);
            IF ref IS NOT NULL AND NOT (ref=ANY(choices)) THEN
                PERFORM a_raise_error(kind||': '||field||' is not an active legal entity of this enterprise');
            END IF;
        END LOOP;
        IF posting AND d ? 'organization$' AND rest_id(d,'organization$') IS NULL THEN
            PERFORM a_raise_error(kind||': legal entity required');
        END IF;
        IF kind IN ('rest_cash_in','rest_cash_out') THEN
            PERFORM rest_check_location(d,false,false,posting);
            IF kind='rest_cash_in' THEN SELECT predefined_name$ INTO operation_name FROM rest_income_operation WHERE ref$=rest_id(d,'operation$');
            ELSE SELECT predefined_name$ INTO operation_name FROM rest_expense_operation WHERE ref$=rest_id(d,'operation$'); END IF;
            IF operation_name IN ('transfer$','currency_sale$','currency_purchase$') THEN
                PERFORM rest_check_location(d,true,operation_name<>'transfer$',posting);
            END IF;
        END IF;
    END IF;
    IF posting AND (d->>'date$')::timestamp<='0001-01-01' THEN PERFORM a_raise_error('Document date required'); END IF;
    IF posting AND d ? 'enterprise$' AND company IS NULL THEN PERFORM a_raise_error(kind||': enterprise required'); END IF;
    FOREACH field IN ARRAY ARRAY['warehouse$','source_warehouse$','destination_warehouse$','department$','till$'] LOOP
        ref:=rest_id(d,field);
        IF ref IS NOT NULL AND company IS NOT NULL THEN
            EXECUTE format('SELECT owner$ FROM %I WHERE ref$=$1 AND NOT is_deleted$',CASE field WHEN 'department$' THEN 'rest_department' WHEN 'till$' THEN 'rest_till' ELSE 'rest_warehouse' END)
                INTO base USING ref;
            IF base IS DISTINCT FROM company THEN PERFORM a_raise_error(kind||': '||field||' belongs to a different enterprise'); END IF;
        END IF;
    END LOOP;
    IF kind='rest_shift' AND rest_id(d,'till$') IS NOT NULL AND rest_id(d,'organization$') IS NOT NULL
       AND NOT EXISTS (SELECT FROM rest_till WHERE ref$=rest_id(d,'till$') AND NOT is_deleted$
           AND organization$=rest_id(d,'organization$') AND owner$=company) THEN
        PERFORM a_raise_error('Shift: choose a till for this enterprise and legal entity');
    END IF;
    IF kind='rest_transfer' AND rest_id(d,'source_warehouse$')=rest_id(d,'destination_warehouse$') THEN PERFORM a_raise_error('Transfer needs two different warehouses'); END IF;
    IF kind IN ('rest_preparation','rest_output') AND
        (EXISTS(SELECT FROM rest_rows(d,'outputs$') o CROSS JOIN LATERAL rest_rows(o,'inputs$')) AND (d->>'pooled$')::boolean
         OR EXISTS(SELECT FROM rest_rows(d,'inputs$')) AND NOT (d->>'pooled$')::boolean)
    THEN PERFORM a_raise_error(kind||': mixed pooled and per-output inputs'); END IF;
    IF kind IN ('rest_transfer','rest_supplier_return') THEN
        PERFORM rest_check_receipts(kind,d);
    END IF;
    IF kind='rest_shift' THEN
        FOR r IN SELECT op,n FROM rest_rows(d,'operations$') WITH ORDINALITY checks(op,n) LOOP
            k:=rest_id(r.op,'line_key$');
            IF k IS NULL OR k=ANY(seen) THEN
                PERFORM a_raise_error(format('Shift check %s (%s): %s operation key',r.n,
                    coalesce(nullif(r.op->>'operation_number$',''),'unnumbered'),
                    CASE WHEN k IS NULL THEN 'missing' ELSE 'duplicate' END));
            END IF;
            seen:=array_append(seen,k);
        END LOOP;
    END IF;
    IF posting AND d ? 'allocations$' AND NOT EXISTS(SELECT FROM rest_lines(d)) AND
        NOT (kind='rest_opening' AND rest_id(d,'operation$') IS NOT NULL) THEN PERFORM a_raise_error(kind||': no stock lines'); END IF;
    FOR r IN SELECT * FROM rest_lines(d) LOOP
        location:=format('%s %s %s',kind,r.section,r.line->>'line_key$');
        p:=coalesce(nullif(r.line->'part$','null'::jsonb),r.line);
        sku:=coalesce(rest_id(p,'stock_sku$'),rest_id(p,'sku$')); unit_id:=rest_id(p,'uom$');
        k:=rest_id(r.line,'line_key$');
        IF r.line ? 'line_key$' THEN
            IF k IS NULL OR rows_by_key ? k::text THEN PERFORM a_raise_error(location||': missing or duplicate key'); END IF;
            rows_by_key:=rows_by_key||jsonb_build_object(k::text,jsonb_build_object('section',r.section,'sku',sku,'op',rest_id(r.container,'line_key$'),
                'component',rest_id(r.line,'component_of$')));
        END IF;
        IF sku IS NOT NULL AND NOT EXISTS(SELECT FROM rest_sku WHERE ref$=sku AND NOT is_group$ AND NOT is_deleted$) THEN
            PERFORM a_raise_error(location||': item required, not a group');
        END IF;
        IF kind IN ('rest_receipt','rest_supplier_return','rest_sale','rest_customer_return','rest_banquet') AND r.section='goods$' THEN
            ref:=rest_id(p,'partner_sku$');
            IF ref IS NOT NULL AND ref IS DISTINCT FROM sku AND NOT EXISTS (
                SELECT FROM rest_partner_sku a JOIN rest_partner b ON b.default_catalog$=a.owner$
                WHERE a.ref$=ref AND NOT a.is_group$ AND NOT a.is_deleted$ AND NOT b.is_deleted$ AND b.ref$=rest_id(d,'partner$')
                    AND a.sku$=sku AND EXISTS(SELECT FROM rest_uom u WHERE u.ref$=a.base_unit$ AND u.owner$=sku AND NOT u.is_deleted$)
            ) THEN PERFORM a_raise_error(location||': incompatible partner item, catalog or unit'); END IF;
            IF kind IN ('rest_receipt','rest_supplier_return') AND
                (((d->>'partner_input$')::boolean AND sku IS NOT NULL AND (ref IS NULL OR ref=sku))
                OR (NOT (d->>'partner_input$')::boolean AND ref IS DISTINCT FROM sku AND ref IS NOT NULL))
            THEN PERFORM a_raise_error(location||': check supplier item input mode'); END IF;
        END IF;
        IF sku IS NOT NULL AND unit_id IS NOT NULL THEN PERFORM rest_qty(sku,unit_id,coalesce((p->>'quantity$')::numeric,0)); END IF;
        IF posting AND d ? 'allocations$' AND (sku IS NULL OR unit_id IS NULL OR
            kind<>'rest_inventory' AND coalesce((p->>'quantity$')::numeric,0)<=0) THEN PERFORM a_raise_error(location||': item, compatible unit and positive quantity required'); END IF;
    END LOOP;
    FOR r IN SELECT * FROM rest_lines(d) WHERE rest_id(line,'component_of$') IS NOT NULL LOOP
        child:=rest_id(r.line,'component_of$');
        IF NOT (rows_by_key ? child::text) OR rows_by_key->child::text->>'op' IS DISTINCT FROM rest_id(r.container,'line_key$')::text
           OR rows_by_key->child::text->>'component' IS NOT NULL
        THEN PERFORM a_raise_error(kind||': invalid component_of or foreign check'); END IF;
    END LOOP;
    FOR lot IN SELECT * FROM rest_rows(d,'allocations$') LOOP
        k:=rest_id(lot,'line_key$'); ref:=rest_id(lot,'series$');
        p:=rows_by_key->k::text;
        IF p IS NULL OR NOT EXISTS(SELECT FROM rest_stock_section WHERE ref$=rest_id(lot,'section$') AND predefined_name$=p->>'section') THEN
            PERFORM a_raise_error(format('%s allocations: unknown section or line %s',kind,k));
        END IF;
        IF kind IN ('rest_shift','rest_sale') AND p->>'component' IS NOT NULL THEN
            SELECT CASE WHEN op.n IS NOT NULL THEN format('Shift check %s (%s)',op.n,
                    coalesce(nullif(op.data->>'operation_number$',''),'unnumbered'))
                WHEN kind='rest_shift' THEN 'Shift' ELSE 'Sale' END||format(' line %s',g.n)
                INTO STRICT location
                FROM (SELECT d AS doc) header
                LEFT JOIN LATERAL rest_rows(d,'operations$') WITH ORDINALITY op(data,n)
                    ON rest_id(op.data,'line_key$')=(p->>'op')::uuid
                CROSS JOIN LATERAL rest_rows(coalesce(op.data,header.doc),p->>'section') WITH ORDINALITY g(item,n)
                WHERE rest_id(g.item,'line_key$')=k;
            PERFORM a_raise_error(location||': remove allocations from the component');
        END IF;
        sku:=(p->>'sku')::uuid;
        IF ref IS NOT NULL AND NOT EXISTS(SELECT FROM rest_series WHERE ref$=ref AND owner$=sku) THEN
            PERFORM a_raise_error(format('%s allocations %s: wrong series owner',kind,k)); END IF;
        IF rest_id(lot,'uom$') IS NOT NULL THEN PERFORM rest_qty(sku,rest_id(lot,'uom$'),1); END IF;
    END LOOP;
    FOR lot IN SELECT * FROM rest_rows(d,'conversions$') LOOP
        IF (rows_by_key->(lot->>'input_line$')->>'section') IS DISTINCT FROM 'inputs$' OR
           (rows_by_key->(lot->>'output_line$')->>'section') IS DISTINCT FROM 'outputs$' OR (lot->>'input_quantity$')::numeric<=0 THEN
            PERFORM a_raise_error(kind||': invalid conversion keys or quantity'); END IF;
    END LOOP;
    IF posting AND rest_id(d,'partner$') IS NOT NULL AND NOT EXISTS (
        SELECT FROM rest_partner WHERE ref$=rest_id(d,'partner$') AND NOT is_deleted$ AND NOT is_group$
    ) THEN PERFORM a_raise_error('Choose an active partner'); END IF;
    IF posting THEN PERFORM rest_check_money(kind,d); END IF;
END;
$$;
