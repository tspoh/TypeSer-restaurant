--<<MD
-- Trigger type: on_configuration_pre_policies
-- Trigger OnConfigurationPrePolicies: rest_access
--MD>>
-- Only the trusted login id is a principal. Never project technical accounts into rest_user.
CREATE OR REPLACE FUNCTION rest_sync_members() RETURNS void LANGUAGE sql VOLATILE AS $$
    INSERT INTO app_user(ref$,description$,version$)
    SELECT id,left(email,100),0 FROM a_auth_user
    WHERE email IS NOT NULL AND email<>'<undefined>'
    ON CONFLICT (ref$) DO UPDATE SET description$=excluded.description$,version$=app_user.version$+1
    WHERE app_user.description$ IS DISTINCT FROM excluded.description$;
$$;
REVOKE ALL ON FUNCTION rest_sync_members() FROM PUBLIC,r1_runtime;
SELECT rest_sync_members();

-- Stable identity of the first-install DEV group. Its name is editable.
CREATE OR REPLACE FUNCTION rest_dev_admin_group() RETURNS uuid
LANGUAGE sql IMMUTABLE AS $$ SELECT '1e9ad771-a5a1-5c50-8622-6f38199301ff'::uuid $$;

CREATE OR REPLACE FUNCTION rest_admin() RETURNS boolean LANGUAGE plpgsql STABLE
SECURITY DEFINER SET search_path FROM CURRENT AS $$
DECLARE c a_ctx;
BEGIN
    c.real_user_ref:=a_real_user_ref();
    c.current_user_ref:=a_current_user_ref();
    RETURN a_reference_admin(c) IS TRUE;
END;
$$;

-- Each result retains its granting group. Write contributes an additional read row.
CREATE OR REPLACE FUNCTION rest_access_sources(subject uuid)
RETURNS TABLE(group_id uuid, enterprise_id uuid, permission_id uuid, via_write boolean)
LANGUAGE sql STABLE AS $$
    WITH groups AS MATERIALIZED (
        SELECT g.ref$,g.edit_reference$ FROM rest_access_group g
        JOIN rest_access_membership m ON m.access_group$=g.ref$
        JOIN app_user a ON a.ref$=m.member$
        JOIN a_auth_user u ON u.id=a.ref$ AND u.email<>'<undefined>'
        WHERE g.active$ AND m.member$=subject
    ), grants AS (
        SELECT g.ref$,p.enterprise$,p.permission$ FROM groups g
        JOIN rest_access_grant p ON p.access_group$=g.ref$
        JOIN rest_enterprise o ON o.ref$=p.enterprise$ AND NOT o.is_deleted$
        WHERE p.permission$ IN (predefined_value_$('rest_access_permission.enterprise_read$'),
                                predefined_value_$('rest_access_permission.enterprise_write$'))
    )
    SELECT ref$,enterprise$,permission$,false FROM grants
    UNION ALL SELECT ref$,enterprise$,predefined_value_$('rest_access_permission.enterprise_read$'),true
        FROM grants WHERE permission$=predefined_value_$('rest_access_permission.enterprise_write$')
    UNION ALL SELECT ref$,NULL::uuid,predefined_value_$('rest_access_permission.edit_reference$'),false
        FROM groups WHERE edit_reference$;
$$;
REVOKE ALL ON FUNCTION rest_access_sources(uuid) FROM PUBLIC,r1_runtime;

CREATE OR REPLACE FUNCTION rest_enterprises(subject uuid, writing boolean) RETURNS uuid[]
LANGUAGE sql STABLE SECURITY DEFINER SET search_path FROM CURRENT AS $$
    -- Only the public Guest previews every enterprise. Selected employees keep their own grants.
    SELECT CASE WHEN subject='00000000-0000-0000-0001-000000000001'
        AND current_setting('typeser.restaurant_preview',true)='on'
        THEN ARRAY(SELECT ref$ FROM rest_enterprise WHERE NOT is_deleted$)
        ELSE ARRAY(SELECT DISTINCT enterprise_id FROM rest_access_sources(subject)
        WHERE permission_id=CASE WHEN writing THEN predefined_value_$('rest_access_permission.enterprise_write$')
                              ELSE predefined_value_$('rest_access_permission.enterprise_read$') END) END;
$$;
CREATE OR REPLACE FUNCTION rest_editor(subject uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path FROM CURRENT AS $$
    SELECT (subject='00000000-0000-0000-0001-000000000001'
        AND current_setting('typeser.restaurant_preview',true)='on') IS TRUE
        OR EXISTS(SELECT FROM rest_access_sources(subject)
        WHERE permission_id=predefined_value_$('rest_access_permission.edit_reference$'));
$$;

CREATE OR REPLACE FUNCTION rest_access_rule(kind text) RETURNS text LANGUAGE sql IMMUTABLE AS $$
    SELECT CASE
        WHEN kind IN ('rest_cash_in','rest_cash_out','rest_preparation','rest_output','rest_disassembly',
            'rest_receipt','rest_service_receipt','rest_transfer','rest_opening','rest_surplus','rest_write_off',
            'rest_inventory','rest_supplier_return','rest_customer_return','rest_sale','rest_shift','rest_banquet',
            'rest_expense_report','rest_offset','rest_dividends',
            'rest_cash_plan','rest_profit_plan','rest_hiring','rest_timesheet','rest_payroll',
            'rest_dismissal','rest_inspection','rest_payment_calendar','rest_staffing','rest_employee_card') THEN 'ENT'
        WHEN kind IN ('rest_recipe','rest_menu','rest_supplier_prices','rest_advance_bank','rest_alcohol_license',
            'rest_barcode','rest_customer_account','rest_customer_bank','rest_enterprise_policy',
            'rest_exchange_rate','rest_expense_account','rest_expense_bank','rest_organization_policy','rest_production_map',
            'rest_sku_value','rest_accrual_type','rest_alcohol_type','rest_bank','rest_bank_account','rest_bonus_scale',
            'rest_cash_flow_item','rest_cash_receipt_type','rest_contact_kind','rest_currency','rest_department',
            'rest_discount','rest_discount_content','rest_expense_item','rest_external_system','rest_income_item',
            'rest_legal_profile','rest_organization','rest_organization_department','rest_partner','rest_partner_catalog',
            'rest_partner_sku','rest_payment_type','rest_person','rest_position','rest_preparation_type','rest_series',
            'rest_shift_type','rest_sku','rest_sku_category','rest_sku_kind','rest_sku_kind_property','rest_sku_property',
            'rest_staff_check','rest_till','rest_transaction_template','rest_unit','rest_uom','rest_venue','rest_warehouse',
            'rest_work_schedule','rest_user','rest_enterprise') THEN 'REF'
        WHEN kind='rest_attachment' THEN 'OWNER'
        WHEN kind IN ('rest_access_group','rest_access_grant','rest_access_membership','rest_settings') THEN 'ADMIN'
        WHEN kind IN ('app_user','rest_access_permission') THEN 'FIXED'
        ELSE 'READ'
    END;
$$;

CREATE OR REPLACE FUNCTION rest_document_allowed(subject uuid, kind text, d jsonb, writing boolean)
RETURNS boolean LANGUAGE plpgsql STABLE AS $$
BEGIN
    IF d IS NULL THEN RETURN false; END IF;
    CASE rest_access_rule(kind)
    WHEN 'ENT' THEN RETURN (rest_id(d,'enterprise$')=ANY(rest_enterprises(subject,writing))) IS TRUE;
    WHEN 'REF' THEN RETURN NOT writing OR rest_editor(subject);
    ELSE RETURN false;
    END CASE;
END;
$$;

-- Resolve the stored document even for drafts. An absent owner never grants access.
CREATE OR REPLACE FUNCTION rest_doc_ref_allowed(subject uuid, target uuid, writing boolean)
RETURNS boolean LANGUAGE plpgsql STABLE AS $$
DECLARE kind text;
BEGIN
    SELECT type_name INTO kind FROM a_type_map WHERE id='1'||right(target::text,4) AND typ='md_document';
    RETURN kind IS NOT NULL AND rest_document_allowed(subject,kind,rest_document(target),writing);
END;
$$;
CREATE OR REPLACE FUNCTION rest_owner_allowed(subject uuid, target uuid, writing boolean)
RETURNS boolean LANGUAGE plpgsql STABLE AS $$
BEGIN
    IF EXISTS(SELECT FROM rest_sku WHERE ref$=target) THEN RETURN NOT writing OR rest_editor(subject); END IF;
    RETURN rest_doc_ref_allowed(subject,target,writing);
END;
$$;

CREATE OR REPLACE FUNCTION rest_can_change(ctx a_ctx, kind text, d jsonb)
RETURNS boolean LANGUAGE plpgsql STABLE AS $$
BEGIN
    CASE rest_access_rule(kind)
    WHEN 'ADMIN' THEN RETURN a_reference_admin(ctx) IS TRUE;
    WHEN 'OWNER' THEN RETURN rest_owner_allowed(ctx.current_user_ref,rest_id(d,'owner$'),true);
    ELSE RETURN rest_document_allowed(ctx.current_user_ref,kind,d,true);
    END CASE;
END;
$$;

CREATE OR REPLACE FUNCTION rest_setup_allowed(ctx a_ctx)
RETURNS boolean LANGUAGE sql STABLE AS $$
    SELECT (ctx.email='1@localhost' AND a_reference_admin(ctx) AND a_runtime_write_refusal(ctx) IS NULL
        AND CASE WHEN ctx.request_mode='dba' THEN
            ctx.site=a_runtime_site_ref(2::smallint) AND ctx.proc='conf-save-finalize' AND NOT a_configuration_is_published()
            AND ctx.current_user_ref=a_current_user_ref() AND ctx.real_user_ref=a_real_user_ref()
        ELSE
            -- Interactive maintenance is separate from the initial demo installation.
            current_setting('typeser.environment',true)='dev' OR
            (current_setting('typeser.environment',true)='qa' AND ctx.request_mode='corp' AND ctx.site=a_runtime_site_ref(2::smallint))
        END) IS TRUE;
$$;

-- This mode is supplied only by the signed, server-side initial pack writer.
CREATE OR REPLACE FUNCTION rest_setup_write(ctx a_ctx, loading boolean, params jsonb)
RETURNS boolean LANGUAGE sql STABLE AS $$
    SELECT (loading AND params->>'source'='rest_load' AND rest_setup_allowed(ctx)) IS TRUE;
$$;

-- Shared integrity rule. Repeated departments never multiply the choices.
CREATE OR REPLACE FUNCTION rest_active_organizations(d jsonb) RETURNS uuid[] LANGUAGE sql STABLE AS $$
    SELECT ARRAY(SELECT DISTINCT o.ref$ FROM rest_rows(d,'organizations$') item
        JOIN rest_organization o ON o.ref$=rest_id(item,'organization$') AND NOT o.is_deleted$
        ORDER BY o.ref$);
$$;

-- Walk only typed reference and memory fields. UUID business keys are not references.
CREATE OR REPLACE FUNCTION rest_check_bases(subject uuid, kind text, d jsonb)
RETURNS void LANGUAGE plpgsql STABLE AS $$
DECLARE f record; child jsonb; target uuid;
BEGIN
    FOR f IN SELECT field_name,field_type_name,field_type_t_typ FROM a_type_field_map
        WHERE owner_name=kind AND field_typ<>'d' AND field_type_t_typ IN ('f','u','c')
        AND field_name<>'ref$' AND d->>field_name IS NOT NULL LOOP
        IF f.field_type_t_typ IN ('f','u') THEN
            target:=rest_id(d,f.field_name);
            IF target IS NOT NULL AND EXISTS(SELECT FROM a_type_map WHERE id='1'||right(target::text,4) AND typ='md_document')
                AND NOT rest_doc_ref_allowed(subject,target,false) THEN
                PERFORM a_raise_error('Source document unavailable');
            END IF;
        ELSIF jsonb_typeof(d->f.field_name)='array' THEN
            FOR child IN SELECT value FROM jsonb_array_elements(d->f.field_name) LOOP
                PERFORM rest_check_bases(subject,f.field_type_name,child);
            END LOOP;
        ELSIF jsonb_typeof(d->f.field_name)='object' THEN
            PERFORM rest_check_bases(subject,f.field_type_name,d->f.field_name);
        END IF;
    END LOOP;
END;
$$;

CREATE OR REPLACE FUNCTION rest_check_change(ctx a_ctx, kind text, candidate jsonb, previous jsonb)
RETURNS void LANGUAGE plpgsql AS $$
DECLARE admin boolean:=a_reference_admin(ctx) IS TRUE; tech text;
BEGIN
    IF (previous IS NOT NULL AND rest_can_change(ctx,kind,previous) IS NOT TRUE)
        OR (candidate IS NOT NULL AND rest_can_change(ctx,kind,candidate) IS NOT TRUE) THEN
        PERFORM a_raise_error('Write access required');
    END IF;
    IF kind='rest_access_group' THEN
        IF candidate IS NOT NULL AND btrim(candidate->>'description$')='' THEN PERFORM a_raise_error('Group name required'); END IF;
        IF candidate IS NULL AND (EXISTS(SELECT FROM rest_access_membership WHERE access_group$=rest_id(previous,'ref$'))
            OR EXISTS(SELECT FROM rest_access_grant WHERE access_group$=rest_id(previous,'ref$'))) THEN
            PERFORM a_raise_error('Remove members and assignments before deleting the group');
        END IF;
        PERFORM a_invalidate_capabilities();
    ELSIF kind='rest_user' AND NOT admin THEN
        FOREACH tech IN ARRAY ARRAY['database_user$','service_user$'] LOOP
            IF rest_id(candidate,tech) IS DISTINCT FROM rest_id(previous,tech) THEN
                PERFORM a_raise_error('Only an administrator can change an account binding');
            END IF;
        END LOOP;
    ELSIF kind='rest_enterprise' THEN
        PERFORM rest_lock('enterprise-composition');
        IF candidate IS NOT NULL AND NOT (candidate->>'is_deleted$')::boolean
            AND cardinality(rest_active_organizations(candidate))=0 THEN
            PERFORM a_raise_error('Enterprise requires at least one active legal entity');
        END IF;
        PERFORM a_invalidate_capabilities();
    ELSIF kind='rest_organization' AND previous IS NOT NULL
        AND (candidate IS NULL OR (candidate->>'is_deleted$')::boolean) THEN
        PERFORM rest_lock('enterprise-composition');
        IF EXISTS(SELECT FROM rest_enterprise e WHERE NOT e.is_deleted$
            AND EXISTS(SELECT FROM unnest(e.organizations$) x WHERE x.organization$=rest_id(previous,'ref$'))
            AND cardinality(array_remove(rest_active_organizations(to_jsonb(e)),rest_id(previous,'ref$')))=0) THEN
            PERFORM a_raise_error('Cannot remove the last active legal entity of an enterprise');
        END IF;
    END IF;
    IF candidate ? 'posted$' THEN PERFORM rest_check_bases(ctx.current_user_ref,kind,candidate); END IF;
END;
$$;

CREATE OR REPLACE FUNCTION rest_check_register(ctx a_ctx, kind text, previous regclass, candidate regclass)
RETURNS void LANGUAGE plpgsql AS $$
DECLARE rel regclass; d jsonb;
BEGIN
    IF rest_access_rule(kind)='ADMIN' THEN
        IF a_reference_admin(ctx) IS NOT TRUE THEN PERFORM a_raise_error('Administrator required'); END IF;
        PERFORM a_invalidate_capabilities();
    ELSIF rest_access_rule(kind)='READ' OR (rest_access_rule(kind)='REF' AND NOT rest_editor(ctx.current_user_ref)) THEN
        PERFORM a_raise_error('Write access required');
    END IF;
    FOREACH rel IN ARRAY ARRAY[previous,candidate] LOOP
        IF rel IS NULL THEN CONTINUE; END IF;
        FOR d IN EXECUTE format('SELECT to_jsonb(r) FROM %s r',rel) LOOP
            IF rest_can_change(ctx,kind,d) IS NOT TRUE THEN PERFORM a_raise_error('Write access required'); END IF;
            IF rel=candidate AND kind IN ('rest_access_grant','rest_access_membership') THEN
                PERFORM FROM rest_access_group WHERE ref$=rest_id(d,'access_group$') FOR KEY SHARE;
                IF NOT FOUND THEN PERFORM a_raise_error('Choose an access group'); END IF;
                IF kind='rest_access_grant' THEN
                    IF (rest_id(d,'permission$') IN (predefined_value_$('rest_access_permission.enterprise_read$'),
                        predefined_value_$('rest_access_permission.enterprise_write$'))) IS NOT TRUE OR NOT EXISTS(
                        SELECT FROM rest_enterprise WHERE ref$=rest_id(d,'enterprise$') AND NOT is_deleted$) THEN
                        PERFORM a_raise_error('Choose an enterprise and a read or write permission');
                    END IF;
                ELSIF NOT EXISTS(SELECT FROM app_user a JOIN a_auth_user u ON u.id=a.ref$
                    WHERE a.ref$=rest_id(d,'member$') AND u.email<>'<undefined>') THEN
                    PERFORM a_raise_error('Choose a registered application user');
                END IF;
            END IF;
        END LOOP;
    END LOOP;
END;
$$;

CREATE OR REPLACE FUNCTION rest_public_demo(ctx a_ctx)
RETURNS boolean LANGUAGE sql STABLE AS $$
    SELECT (ctx.request_mode='www' AND ctx.site=a_runtime_site_ref(2::smallint)) IS TRUE;
$$;

CREATE OR REPLACE PROCEDURE rest_refuse_demo_write(IN ctx a_ctx, INOUT result a_result)
LANGUAGE plpgsql AS $$
BEGIN
    IF result.failed OR NOT rest_public_demo(ctx) THEN RETURN; END IF;
    CALL a_log_error(result.msg,result.failed,'Demo mode. Your changes were not saved.');
END;
$$;

CREATE OR REPLACE FUNCTION on_resolve_capabilities(ctx a_ctx, defaults jsonb)
RETURNS jsonb LANGUAGE plpgsql STABLE AS $$
DECLARE
    admin boolean:=a_reference_admin(ctx) IS TRUE;
    editor boolean:=rest_editor(ctx.current_user_ref);
    writer boolean:=cardinality(rest_enterprises(ctx.current_user_ref,true))>0;
    masks jsonb; objects jsonb; scopes jsonb:='{}'; item record; writable jsonb;
BEGIN
    WITH types AS (
        SELECT t.key,t.value::int AS mask,m.type_name,rest_access_rule(m.type_name) AS rule
        FROM jsonb_each_text(defaults->'types') t JOIN a_type_map m ON m.id='1'||a_www_type_suffix_from_code(t.key::int)
    )
    SELECT jsonb_object_agg(key, CASE
        WHEN rule IN ('ADMIN','FIXED') AND type_name<>'rest_settings' AND NOT admin THEN 0
        WHEN CASE rule WHEN 'ADMIN' THEN admin WHEN 'REF' THEN editor
            WHEN 'ENT' THEN writer WHEN 'OWNER' THEN editor OR writer ELSE false END THEN mask
        ELSE mask & 1 END),
        jsonb_agg(key::int) FILTER(WHERE rule IN ('ENT','OWNER') AND type_name NOT IN ('rest_staffing','rest_payment_calendar','rest_employee_card'))
        INTO masks,objects FROM types;
    IF rest_public_demo(ctx) THEN
        -- The demonstration dataset is small and immutable between publications.
        -- Only references the actor can write are projected. No row fetch on selection.
        FOR item IN SELECT m.type_name,t.key,f.field_id
            FROM jsonb_each_text(masks) t JOIN a_type_map m ON m.id='1'||a_www_type_suffix_from_code(t.key::int)
            LEFT JOIN a_type_field_map f ON f.owner_name=m.type_name AND f.field_name='enterprise$'
            WHERE (t.value::int & 1)=1 AND (m.type_name='rest_attachment' OR
                (m.typ='md_document' AND rest_access_rule(m.type_name)='ENT')) LOOP
            IF item.type_name='rest_attachment' THEN
                SELECT jsonb_agg(ref$) INTO writable FROM rest_attachment
                    WHERE rest_owner_allowed(ctx.current_user_ref,owner$,true);
            ELSE
                ASSERT item.field_id IS NOT NULL;
                EXECUTE format('SELECT jsonb_agg(ref$) FROM %I WHERE enterprise$=ANY($1)',item.type_name)
                    INTO writable USING rest_enterprises(ctx.current_user_ref,true);
            END IF;
            scopes:=scopes||jsonb_build_object(item.key,jsonb_build_object('refs',coalesce(writable,'[]'::jsonb)) ||
                CASE WHEN item.field_id IS NOT NULL THEN jsonb_build_object('field',item.field_id::int,
                    'values',rest_enterprises(ctx.current_user_ref,true)) ELSE '{}'::jsonb END);
        END LOOP;
        defaults:=defaults||jsonb_build_object('write_scopes',scopes);
    END IF;
    RETURN defaults || jsonb_build_object('types',masks,'object_types',objects);
END;
$$;

CREATE OR REPLACE FUNCTION on_resolve_object_capabilities(ctx a_ctx, type_name text, object_ref uuid)
RETURNS jsonb LANGUAGE plpgsql STABLE AS $$
DECLARE can_write boolean;
BEGIN
    IF type_name='rest_attachment' THEN
        SELECT rest_owner_allowed(ctx.current_user_ref,owner$,true) INTO can_write FROM rest_attachment WHERE ref$=object_ref;
    ELSIF rest_access_rule(type_name) ='ENT' THEN
        can_write:=rest_doc_ref_allowed(ctx.current_user_ref,object_ref,true);
    ELSE RETURN NULL;
    END IF;
    IF can_write IS TRUE THEN RETURN jsonb_build_object('mask',127); END IF;
    RETURN jsonb_build_object('mask',1,'reason','Write access required for this record.');
END;
$$;
