--<<MD
-- Trigger type: on_delete
DROP PROCEDURE IF EXISTS event_rest_demo_delete CASCADE;
CREATE PROCEDURE event_rest_demo_delete(
    IN ctx a_ctx,
    INOUT result a_result,
    IN write_ctx a_delete_ctx
) AS
--MD>>
$body$
BEGIN
    CALL rest_refuse_demo_write(ctx, result);
END;
$body$ LANGUAGE plpgsql;
