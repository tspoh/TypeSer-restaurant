--<<MD
-- Trigger type: before_write
DROP PROCEDURE IF EXISTS event_rest_owner_code CASCADE;
CREATE PROCEDURE event_rest_owner_code(
    IN ctx a_ctx,
    INOUT result a_result,
    IN write_ctx a_before_write_ctx
) AS
--MD>>
$owner_code$
DECLARE
    candidate jsonb;
    previous jsonb;
    owner_ref uuid;
    owner_table text;
    capacity int;
    prefix text := '';
    supplied text;
    same_code boolean;
BEGIN
    IF result.failed OR write_ctx.load_mode THEN RETURN; END IF;
    IF NOT rest_editor(ctx.current_user_ref) THEN PERFORM a_raise_error('Write access required'); END IF;
    EXECUTE format('SELECT to_jsonb(r) FROM %s r',write_ctx.candidate_data_rel) INTO STRICT candidate;
    EXECUTE format('SELECT to_jsonb(r) FROM %s r',write_ctx.old_data_rel) INTO previous;
    owner_ref := (candidate->>'owner$')::uuid;
    -- Ordinary object validation rejects a missing owner.
    IF owner_ref IS NULL OR owner_ref <= '00000000-0000-0000-0000-00000000ffff'::uuid THEN RETURN; END IF;
    -- BeforeWrite gets a full candidate. Only an unchanged code follows the old owner.
    same_code := previous IS NOT NULL AND previous->'code$' IS NOT DISTINCT FROM candidate->'code$';
    IF same_code AND previous->>'owner$' = candidate->>'owner$' THEN RETURN; END IF;
    IF jsonb_typeof(candidate->'code$')='number' THEN
        IF same_code THEN EXECUTE format('UPDATE %s SET code$=0',write_ctx.candidate_data_rel); END IF;
        RETURN;
    END IF;

    SELECT o.type_name,d.typtypmod-4 INTO STRICT owner_table,capacity
    FROM a_type_field_map f JOIN a_type_map o ON o.id='1'||f.field_type_id AND o.t_typ='t'
    JOIN a_type_map t ON t.id=f.owner_id
    JOIN pg_attribute a ON a.attrelid=t.class_oid AND a.attname='code$' AND NOT a.attisdropped
    JOIN pg_type d ON d.oid=a.atttypid
    WHERE f.owner_id=write_ctx.type_id AND f.field_name='owner$';
    IF owner_table IN ('rest_organization','rest_enterprise') THEN
        EXECUTE format('SELECT btrim(prefix$) FROM %I.%I WHERE ref$=$1 FOR SHARE',current_schema(),owner_table)
            INTO prefix USING owner_ref;
        IF prefix IS NULL THEN PERFORM a_raise_error('Owner not found'); END IF;
    END IF;
    supplied := nullif(rtrim(candidate->>'code$'),'');
    IF same_code OR supplied IS NULL THEN
        supplied := a_next_object_code(write_ctx.type_id,candidate,prefix,capacity-char_length(prefix));
        EXECUTE format('UPDATE %s SET code$=$1',write_ctx.candidate_data_rel) USING supplied;
    ELSIF char_length(supplied)<>capacity OR NOT starts_with(supplied,prefix)
        OR substr(supplied,char_length(prefix)+1) !~ '^[0-9]+$' THEN
        PERFORM a_raise_error('Expected the owner prefix followed by a fixed-width decimal number');
    END IF;
END;
$owner_code$ LANGUAGE plpgsql;
