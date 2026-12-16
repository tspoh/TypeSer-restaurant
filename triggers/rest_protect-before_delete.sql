--<<MD
-- Trigger type: before_delete
DROP PROCEDURE IF EXISTS event_rest_protect CASCADE;
CREATE PROCEDURE event_rest_protect(
    IN ctx a_ctx,
    INOUT result a_result,
    IN write_ctx a_delete_ctx
) AS
--MD>>
$body$
DECLARE d jsonb; kind text;
BEGIN
    IF result.failed THEN RETURN; END IF;
    EXECUTE format('SELECT to_jsonb(t) FROM %s t',write_ctx.old_data_rel) INTO STRICT d;
    SELECT type_name INTO STRICT kind FROM a_type_map WHERE id=write_ctx.type_id;
    -- Report files are server-owned. The installer authorizes just its own report
    -- in the transaction that checked the complete installed set.
    IF kind='rest_report_content' AND write_ctx.load_mode IS TRUE THEN
        IF NOT rest_setup_allowed(ctx) OR NOT EXISTS (
            SELECT FROM rest_demo_state WHERE singleton AND removing_report=write_ctx.ref
        ) THEN PERFORM a_raise_error('Write access required'); END IF;
    ELSE
        PERFORM rest_check_change(ctx,kind,NULL,d);
    END IF;
    IF (d->>'posted$')::boolean THEN PERFORM a_raise_error('Cancel posting before deleting '||(d->>'code$')); END IF;
    PERFORM rest_catalog_history(kind,NULL,d,true);
    PERFORM rest_referenced(kind,write_ctx.ref);
END;
$body$ LANGUAGE plpgsql;

-- Traverse only reference attributes and nested memory rows. Text notes and UUID line keys are not references.
CREATE OR REPLACE FUNCTION rest_contains_ref(owner_type text, data jsonb, target uuid) RETURNS boolean LANGUAGE plpgsql STABLE AS $$
DECLARE fld record; child jsonb;
BEGIN
    FOR fld IN SELECT field_name,field_type_name,field_type_t_typ FROM a_type_field_map
        WHERE owner_name=owner_type AND field_typ<>'d' AND field_type_t_typ IN ('f','u','c') LOOP
        IF fld.field_type_t_typ IN ('f','u') THEN
            IF data->>fld.field_name=target::text THEN RETURN true; END IF;
        ELSIF jsonb_typeof(data->fld.field_name)='array' THEN
            FOR child IN SELECT value FROM jsonb_array_elements(data->fld.field_name) LOOP
                IF rest_contains_ref(fld.field_type_name,child,target) THEN RETURN true; END IF;
            END LOOP;
        ELSIF jsonb_typeof(data->fld.field_name)='object' AND rest_contains_ref(fld.field_type_name,data->fld.field_name,target) THEN
            RETURN true;
        END IF;
    END LOOP;
    RETURN false;
END;
$$;

CREATE OR REPLACE FUNCTION rest_referenced(kind text,id uuid) RETURNS void LANGUAGE plpgsql AS $$
DECLARE doc record; dependency text;
BEGIN
    -- Only destructive operations use the deep reference scan. Include nested memory rows.
    FOR doc IN SELECT type_name FROM a_type_map WHERE typ='md_document' AND t_typ<>'f' AND type_name LIKE 'rest\_%' ORDER BY type_name LOOP
        EXECUTE format('SELECT code$ FROM %I t WHERE posted$ AND ref$<>$1 AND strpos(to_jsonb(t)::text,$1::text)>0 AND rest_contains_ref(%L,to_jsonb(t),$1) LIMIT 1',doc.type_name,doc.type_name)
            INTO dependency USING id;
        IF dependency IS NOT NULL THEN PERFORM a_raise_error(format('%s is used by a posted document. Cancel it first.',kind)); END IF;
    END LOOP;
END;
$$;
