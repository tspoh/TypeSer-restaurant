--<<MD
-- Trigger type: before_write
DROP PROCEDURE IF EXISTS event_rest_independent CASCADE;
CREATE PROCEDURE event_rest_independent(
    IN ctx a_ctx,
    INOUT result a_result,
    IN write_ctx a_register_before_write_ctx
) AS
--MD>>
$body$
DECLARE kind text; row_data jsonb; sku uuid;
BEGIN
    IF result.failed THEN RETURN; END IF;
    SELECT type_name INTO STRICT kind FROM a_type_map WHERE id=write_ctx.type_id;
    IF NOT rest_setup_write(ctx,write_ctx.load_mode,write_ctx.params) THEN
        PERFORM rest_check_register(ctx,kind,write_ctx.old_data_rel,write_ctx.candidate_data_rel);
    END IF;
    IF write_ctx.candidate_data_rel IS NULL THEN RETURN; END IF;
    FOR row_data IN EXECUTE format('SELECT to_jsonb(r) FROM %s r',write_ctx.candidate_data_rel) LOOP
        sku:=rest_id(row_data,'sku$');
        IF row_data ? 'period$' AND (row_data->>'period$')::timestamp<='0001-01-01' THEN
            PERFORM a_raise_error(kind||': start date required'); END IF;
        -- The platform's empty date is an open end. A specified end is inclusive.
        IF kind='rest_alcohol_license' AND (row_data->>'end_date$')::date>'0001-01-01'
            AND (row_data->>'end_date$')::date<(row_data->>'period$')::date THEN
            PERFORM a_raise_error('License: end date precedes start'); END IF;
        IF kind IN ('rest_customer_bank','rest_customer_account') AND (row_data->>'commission_rate$')::numeric NOT BETWEEN 0 AND 100 THEN
            PERFORM a_raise_error('Commission rate must be between zero and 100'); END IF;
        IF kind='rest_payment_calendar' AND (row_data->>'amount$')::numeric<=0 THEN PERFORM a_raise_error('Calendar amount must be positive'); END IF;
        IF kind='rest_production_map' AND NOT EXISTS(SELECT FROM rest_warehouse WHERE ref$=rest_id(row_data,'warehouse$')
          AND owner$=rest_id(row_data,'enterprise$') AND NOT is_deleted$) THEN PERFORM a_raise_error('Production warehouse belongs to another enterprise'); END IF;
        IF kind='rest_exchange_rate' AND ((row_data->>'exchange_rate$')::numeric<=0 OR
                (row_data->>'multiplier$')::numeric<=0 OR rest_id(row_data,'currency$') IS NULL) THEN
            PERFORM a_raise_error('Currency, positive rate and multiplier required');
        ELSIF kind='rest_sku_value' THEN
            PERFORM rest_lock('stock/'||sku);
            IF NOT EXISTS(SELECT FROM rest_sku s JOIN rest_sku_kind_property p ON p.owner$=s.kind$
                WHERE s.ref$=sku AND p.property$=rest_id(row_data,'property$')) THEN
                PERFORM a_raise_error('Property does not apply to this item kind');
            END IF;
        ELSIF kind='rest_barcode' AND (sku IS NULL OR btrim(row_data->>'barcode$')='') THEN
            PERFORM a_raise_error('Barcode and item required');
        END IF;
        IF rest_id(row_data,'department$') IS NOT NULL AND rest_id(row_data,'enterprise$') IS NOT NULL AND NOT EXISTS(
            SELECT FROM rest_department WHERE ref$=rest_id(row_data,'department$') AND owner$=rest_id(row_data,'enterprise$')) THEN
            PERFORM a_raise_error(kind||': department belongs to a different enterprise');
        END IF;
    END LOOP;
END;
$body$ LANGUAGE plpgsql;
