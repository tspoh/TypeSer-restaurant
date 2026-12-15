--<<MD
-- Trigger type: on_write
DROP PROCEDURE IF EXISTS event_rest_demo_register CASCADE;
CREATE PROCEDURE event_rest_demo_register(
    IN ctx a_ctx,
    INOUT result a_result,
    IN write_ctx a_register_on_write_ctx
) AS
--MD>>
$body$
BEGIN
    CALL rest_refuse_demo_write(ctx, result);
END;
$body$ LANGUAGE plpgsql;
