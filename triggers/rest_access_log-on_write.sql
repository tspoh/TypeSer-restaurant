--<<MD
-- Trigger type: on_write
DROP PROCEDURE IF EXISTS event_rest_access_log CASCADE;
CREATE PROCEDURE event_rest_access_log(
    IN ctx a_ctx,
    INOUT result a_result,
    INOUT write_ctx a_register_on_write_ctx,
    IN old_rows anyarray,
    IN stored_rows anyarray,
    INOUT memory_rows anyarray
) AS
--MD>>
$body$
DECLARE kind text; old_keys jsonb; affected_keys jsonb;
BEGIN
    IF result.failed THEN RETURN; END IF;
    SELECT type_name INTO STRICT kind FROM a_type_map WHERE id=write_ctx.type_id;
    SELECT jsonb_agg(r) INTO old_keys FROM unnest(old_rows) r;
    SELECT jsonb_agg(r) INTO affected_keys FROM unnest(stored_rows) r;
    PERFORM a_event_log_emit(ctx,'Restaurant.Access.'||write_ctx.operation,
        coalesce(rest_id(affected_keys->0,'access_group$'),rest_id(old_keys->0,'access_group$')),
        kind,affected_keys::text,3::smallint,old_keys::text);
END;
$body$ LANGUAGE plpgsql;
