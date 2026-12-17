--<<MD
-- Trigger type: on_configuration_saved
-- Trigger OnConfigurationSaved: rest_initialize
--MD>>
-- First publication only for a clean copy without The Quay or preview accounts.
-- Preserves the real DBA1 admission gate, creates the Administrators group and
-- installs neutral starter units, currency and payment types.
DO $initialize$
DECLARE
    ctx a_ctx;
    res a_result;
    out_j jsonb;
    tid text;
    usd_ref uuid;
    unit_spec record;
    pay_spec record;
BEGIN
    IF a_configuration_is_published() THEN RETURN; END IF;
    ctx.current_user_ref := a_current_user_ref();
    ctx.real_user_ref := a_real_user_ref();
    SELECT email,debug INTO STRICT ctx.email,ctx.is_debug FROM a_auth_user
        WHERE id=ctx.current_user_ref AND email='1@localhost' AND dba;
    IF a_reference_admin(ctx) IS NOT TRUE THEN RAISE EXCEPTION 'Real administrator required'; END IF;
    PERFORM rest_sync_members();
    INSERT INTO rest_access_group(ref$,description$,active$,edit_reference$,version$)
        VALUES(rest_dev_admin_group(),'Administrators',true,true,0);
    INSERT INTO rest_access_membership(member$,access_group$)
        VALUES(ctx.current_user_ref,rest_dev_admin_group());
    ctx.request_mode := 'dba';
    ctx.proc := 'conf-save-finalize';
    ctx.site := a_runtime_site_ref(2::smallint);
    CALL a_set_user_context(ctx);
    -- Neutral starter currency, units and payment types. No sample business, documents or preview roles.
    SELECT id INTO STRICT tid FROM a_type_map WHERE type_name='rest_currency';
    res.failed := false; out_j := NULL;
    CALL a_call_json_save_obj(ctx, res, tid,
        jsonb_build_object('-3','USD','-2','US dollar','2','United States dollar'), out_j);
    IF res.failed THEN RAISE EXCEPTION 'Starter currency failed: %', res.msg; END IF;
    usd_ref := (out_j->>'-1')::uuid;
    INSERT INTO rest_exchange_rate(period$,currency$,exchange_rate$,multiplier$)
        VALUES(timestamp '2026-01-01 00:00:00', usd_ref, 1, 1);

    SELECT id INTO STRICT tid FROM a_type_map WHERE type_name='rest_unit';
    FOR unit_spec IN SELECT * FROM (VALUES
        ('kg','kg','Kilogram','Weight'),
        ('g','g','Gram','Weight'),
        ('pc','pc','Piece','Count'),
        ('srv','srv','Serving','Count')
    ) AS u(code,label,full_name,cat) LOOP
        res := NULL; res.failed := false; out_j := NULL;
        CALL a_call_json_save_obj(ctx, res, tid,
            jsonb_build_object('-3',unit_spec.code,'-2',unit_spec.label,'1',unit_spec.full_name,'2',unit_spec.cat), out_j);
        IF res.failed THEN RAISE EXCEPTION 'Starter unit % failed: %', unit_spec.code, res.msg; END IF;
    END LOOP;

    SELECT id INTO STRICT tid FROM a_type_map WHERE type_name='rest_payment_type';
    FOR pay_spec IN SELECT * FROM (VALUES
        ('Cash', predefined_value_$('rest_settlement_method.cash_payment$')),
        ('Card', predefined_value_$('rest_settlement_method.card_payment$'))
    ) AS p(label,method_ref) LOOP
        res := NULL; res.failed := false; out_j := NULL;
        CALL a_call_json_save_obj(ctx, res, tid,
            jsonb_build_object('-2',pay_spec.label,'1',pay_spec.method_ref), out_j);
        IF res.failed THEN RAISE EXCEPTION 'Starter payment type % failed: %', pay_spec.label, res.msg; END IF;
    END LOOP;
END;
$initialize$;
