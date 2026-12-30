--<<MD
-- Trigger type: on_write
DROP PROCEDURE IF EXISTS event_rest_demo_write CASCADE;
CREATE PROCEDURE event_rest_demo_write(
    IN ctx a_ctx,
    INOUT result a_result,
    INOUT write_ctx a_on_write_ctx,
    IN object_row anyelement
) AS
--MD>>
$body$
DECLARE
    grant_type text;
    grant_key jsonb;
    saved jsonb;
BEGIN
    CALL rest_refuse_demo_write(ctx, result);
    -- Only new DEV enterprises created by the real demo administrator. Never
    -- re-grant on edits or replay, or share an automatic grant with other users.
    IF result.failed OR current_setting('typeser.environment',true) IS DISTINCT FROM 'dev'
        OR write_ctx.operation IS DISTINCT FROM 'insert' OR ctx.request_mode IS DISTINCT FROM 'corp'
        OR ctx.email IS DISTINCT FROM '1@localhost' OR a_reference_admin(ctx) IS NOT TRUE THEN RETURN; END IF;
    IF NOT EXISTS (SELECT FROM a_type_map WHERE id=write_ctx.type_id AND type_name='rest_enterprise')
        OR NOT EXISTS (SELECT FROM rest_enterprise WHERE ref$=write_ctx.ref AND NOT is_deleted$) THEN RETURN; END IF;
    IF NOT EXISTS (
        SELECT FROM rest_access_group g JOIN rest_access_membership m ON m.access_group$=g.ref$
        WHERE g.ref$=rest_dev_admin_group() AND g.active$ AND m.member$=ctx.current_user_ref
            AND NOT EXISTS (SELECT FROM rest_access_membership other
                WHERE other.access_group$=g.ref$ AND other.member$<>m.member$)
    ) THEN RETURN; END IF;
    SELECT id INTO STRICT grant_type FROM a_type_map WHERE type_name='rest_access_grant';
    grant_key := jsonb_build_object('1',rest_dev_admin_group(),'4',write_ctx.ref,
        '3',predefined_value_$('rest_access_permission.enterprise_write$'));
    CALL a_call_json_info_register_editor(ctx,result,grant_type,'create',grant_key,NULL,grant_key,saved);
END;
$body$ LANGUAGE plpgsql;
