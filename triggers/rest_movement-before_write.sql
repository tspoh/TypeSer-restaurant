--<<MD
-- Trigger type: before_write
DROP PROCEDURE IF EXISTS event_rest_movement CASCADE;
CREATE PROCEDURE event_rest_movement(
    IN ctx a_ctx,
    INOUT result a_result,
    INOUT write_ctx a_register_before_write_ctx,
    IN old_rows anyarray,
    INOUT new_rows anyarray
) AS
--MD>>
$body$
BEGIN
    IF result.failed THEN RETURN; END IF;
    -- The typed replace is valid only during this recorder's own OnWrite.
    IF current_setting('restaurant.posting',true) IS DISTINCT FROM write_ctx.recorder::text
       OR write_ctx.operation IS DISTINCT FROM 'replace' THEN
        PERFORM a_raise_error('Change movements through the recorder document');
    END IF;
END;
$body$ LANGUAGE plpgsql;
