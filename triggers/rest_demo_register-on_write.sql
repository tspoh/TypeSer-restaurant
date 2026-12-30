--<<MD
-- Trigger type: on_write
DROP PROCEDURE IF EXISTS event_rest_demo_register CASCADE;
CREATE PROCEDURE event_rest_demo_register(
    IN ctx a_ctx,
    INOUT result a_result,
    INOUT write_ctx a_register_on_write_ctx,
    IN old_rows anyarray,
    IN stored_rows anyarray,
    INOUT memory_rows anyarray
) AS
--MD>>
$body$
BEGIN
    CALL rest_refuse_demo_write(ctx, result);
END;
$body$ LANGUAGE plpgsql;
