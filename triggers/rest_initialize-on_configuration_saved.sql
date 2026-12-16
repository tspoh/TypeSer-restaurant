--<<MD
-- Trigger type: on_configuration_saved
-- Trigger OnConfigurationSaved: rest_initialize
--MD>>
-- First publication only. Save to PG owns the transaction and the admitted identity.
DO $initialize$
DECLARE
    ctx a_ctx;
    result a_result;
    req rest_setup;
    progress rest_setup;
BEGIN
    IF a_configuration_is_published() THEN RETURN; END IF;
    ctx.current_user_ref := a_current_user_ref();
    ctx.real_user_ref := a_real_user_ref();
    SELECT email,debug INTO STRICT ctx.email,ctx.is_debug FROM a_auth_user
        WHERE id=ctx.current_user_ref AND email='1@localhost' AND dba;
    IF a_reference_admin(ctx) IS NOT TRUE THEN RAISE EXCEPTION 'Real administrator required'; END IF;
    -- Guest previews only. Do not adopt an existing account or enable a private sign-in.
    INSERT INTO a_auth_user(id,email,name_from_vendor,dba,corp,dev,debug)
        SELECT a_uuid_v7('0001'),account,label,false,false,false,false FROM (VALUES
            ('reader@example.invalid','Reader E1'),
            ('mixed@example.invalid','Writer E2'),
            ('editor@example.invalid','Reference editor')
        ) AS roles(account,label);
    PERFORM rest_sync_members();
    INSERT INTO rest_access_group(ref$,description$,active$,edit_reference$,version$)
        VALUES(rest_dev_admin_group(),'Demo administrators',true,true,0);
    INSERT INTO rest_access_membership(member$,access_group$)
        VALUES(ctx.current_user_ref,rest_dev_admin_group());
    ctx.request_mode := 'dba';
    ctx.proc := 'conf-save-finalize';
    ctx.site := a_runtime_site_ref(2::smallint);
    result.failed := false;
    req.action$ := 'fill';
    CALL event_rest_load(ctx,req,result,progress);
    IF result.failed OR progress.allowed$ IS NOT TRUE OR progress.loaded$ IS NULL OR progress.loaded$=0 THEN
        RAISE EXCEPTION 'Automatic demo installation failed: %', result.msg;
    END IF;
END;
$initialize$;
