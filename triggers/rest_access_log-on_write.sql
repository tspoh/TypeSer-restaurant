--<<MD
-- Trigger type: on_write
DROP PROCEDURE IF EXISTS event_rest_access_log CASCADE;
CREATE PROCEDURE event_rest_access_log(
    IN ctx a_ctx,
    INOUT result a_result,
    IN write_ctx a_register_on_write_ctx
) AS
--MD>>
$body$
DECLARE kind text; old_keys jsonb; new_keys jsonb;
BEGIN
    IF result.failed THEN RETURN; END IF;
    SELECT type_name INTO STRICT kind FROM a_type_map WHERE id=write_ctx.type_id;
    EXECUTE format('SELECT jsonb_agg(to_jsonb(r)) FROM %s r',write_ctx.old_data_rel) INTO old_keys;
    EXECUTE format('SELECT jsonb_agg(to_jsonb(r)) FROM %s r',write_ctx.stored_data_rel) INTO new_keys;
    PERFORM a_event_log_emit(ctx,'Restaurant.Access.'||write_ctx.operation,
        coalesce(rest_id(new_keys->0,'access_group$'),rest_id(old_keys->0,'access_group$')),
        kind,new_keys::text,3::smallint,old_keys::text);
END;
$body$ LANGUAGE plpgsql;
