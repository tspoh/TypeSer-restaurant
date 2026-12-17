-- First publication of the compiled payload, as Save to PG performs it, in the temporary cluster only.
\set ON_ERROR_STOP on
SELECT set_config('search_path', format('%I, pg_temp', :'schema'), false) \gset
SET typeser.environment = 'dev';
SET client_min_messages = warning;
SELECT set_config('verify.payload_file', :'payload_file', false) \gset
DO $publish$
DECLARE
    ctx a_ctx;
    r a_result;
    answer jsonb;
    p jsonb := pg_read_file(current_setting('verify.payload_file'))::jsonb;
BEGIN
    IF current_database() <> 'restaurant_verification' THEN
        RAISE EXCEPTION 'Refusing to publish into %', current_database();
    END IF;
    SELECT id INTO STRICT ctx.current_user_ref FROM a_auth_user WHERE email = '1@localhost' AND dba;
    ctx.real_user_ref := ctx.current_user_ref;
    ctx.is_debug := true;
    -- Save to PG publishes as the admitted DBA. The first publication handlers read this identity.
    CALL a_set_user_context(ctx);
    ctx.proc := 'conf-save';
    r.failed := false;
    CALL a_call_conf(ctx, r, p, answer);
    IF r.failed THEN RAISE EXCEPTION 'Publication failed: %', r.msg; END IF;
    ctx.proc := 'conf-save-finalize';
    r := NULL; r.failed := false;
    CALL a_call_conf_finalize(ctx, r, jsonb_build_object('configuration_saved', p -> 'configuration_saved'), answer);
    IF r.failed THEN RAISE EXCEPTION 'First publication failed: %', r.msg; END IF;
END $publish$;
