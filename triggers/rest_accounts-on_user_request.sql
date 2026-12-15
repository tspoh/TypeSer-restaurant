--<<MD
-- Trigger type: on_user_request
DROP PROCEDURE IF EXISTS event_rest_accounts CASCADE;
CREATE PROCEDURE event_rest_accounts(
    IN ctx a_ctx,
    INOUT result a_result
) AS
--MD>>
$body$
BEGIN
    IF result.failed THEN RETURN; END IF;
    IF rest_public_demo(ctx) THEN
        IF NOT EXISTS (
            SELECT FROM a_auth_user u WHERE u.id=ctx.real_user_ref AND u.dba IS NOT TRUE AND u.dev IS NOT TRUE
                AND u.debug IS NOT TRUE AND u.email IN ('<undefined>','91@localhost')
        ) THEN
            CALL a_log_error(result.msg,result.failed,'The public demo is unavailable for this account.');
            RETURN;
        END IF;
        IF ctx.proc='custom_trigger' AND (ctx.dispatch_target IS NULL OR ctx.dispatch_target NOT IN ('event_rest_lookup','event_rest_report')) THEN
            CALL a_log_error(result.msg,result.failed,'This command is unavailable in the public demo.');
            RETURN;
        END IF;
        IF ctx.real_user_ref='00000000-0000-0000-0001-000000000001' AND EXISTS (
            SELECT FROM a_auth_user u WHERE u.id=ctx.current_user_ref AND u.dba IS NOT TRUE AND u.dev IS NOT TRUE
                AND u.debug IS NOT TRUE AND u.email IN ('reader@example.invalid','mixed@example.invalid','editor@example.invalid')
        ) THEN result.user_substitution_allowed:=true; END IF;
        PERFORM set_config('typeser.restaurant_preview','on',true);
        RETURN;
    END IF;
    IF ctx.request_mode IN ('www','corp','dev') AND current_setting('typeser.environment',true) IN ('dev','local_prod')
      AND EXISTS(SELECT FROM a_auth_user WHERE id=ctx.real_user_ref AND email='1@localhost' AND dba)
      AND EXISTS(SELECT FROM a_auth_user WHERE id=ctx.current_user_ref) THEN
        result.user_substitution_allowed:=true;
    END IF;
    IF a_reference_admin(ctx) AND a_runtime_write_refusal(ctx) IS NULL
        AND EXISTS(SELECT FROM a_auth_user u LEFT JOIN app_user a ON a.ref$=u.id
            WHERE u.email<>'<undefined>' AND a.description$ IS DISTINCT FROM left(u.email,100)) THEN
        PERFORM rest_sync_members();
    END IF;
END;
$body$ LANGUAGE plpgsql;
