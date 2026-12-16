import {rest_series_path} from "./rest_series_path";
import {attr_dynamic_view, attr_ref, attr_ref_union, attr_scalar, attr_tree, attr_unknown, md_form, sys_include_in_interface, sys_integer, sys_string, sys_timestamp} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields, RU} from "typeser/types";
import type {FForm} from "typeser/ui";
import type {attr_tree_wrapper} from "typeser/tree-wrappers";
import {type Ref, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {sys_ui_f_button, sys_ui_f_field, sys_ui_f_field_input, sys_ui_f_field_period, sys_ui_f_group_command_bar, sys_ui_f_group_usual, sys_ui_f_tree_view} from "typeser/ui-items";
import {ui_enum_child_form_items_group, ui_enum_row_actions_show_type, ui_enum_form_item_title_location} from "typeser/ui-enums";
import {Decoration} from "typeser/ui/decoration";
import {type DynamicViewResultRow, md_dynamic_view, q_dynamic_list_key_type, q_dynamic_query_language} from "src/platform/query/dynamic-view";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {keyNames$} from "src/platform/core/key-names";
import {openReferenceObject$, referenceWindow$} from "src/platform/ui/form/reference-tools";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {app_site, rest_subsystems, rest_accrual_type, rest_amount, rest_cash_flow_item, rest_cash_location_ref, rest_currency, rest_decimal_6, rest_department, rest_enterprise, rest_partner, rest_partner_settlement_basis, rest_payment_type, rest_person, rest_position, rest_report_document, rest_series, rest_sku, rest_staff_check, rest_stock_document, rest_stock_section, rest_uom, rest_warehouse} from "../md";
import {printDetails, optionalKey, allTime, bindPeriod, describe} from "../shared-ui/reports";
import {sys_standard_period} from "src/platform/ui/field/field-period/standard-period";

// auto code here:
/*<<MD*/
function details$() {
    return {
        ref$: "00000000-0000-0000-0000-00040209ffec",
        custom_query$: true,
        query_language$: q_dynamic_query_language.sql$,
        key_type$: q_dynamic_list_key_type.row_key$,
        key_fields$: [{path$: [1]}, {path$: [3]}, {path$: [4]}],
        fields$: [
            {field$: {field$: keyNames$.document$ as "document$", title$: "Document", value_role$: attr_ref_union, value_type$: rest_report_document}},
            {field$: {field$: keyNames$.state$ as "state$", title$: "State", value_role$: attr_scalar, value_type$: sys_string}},
            {field$: {field$: keyNames$.source$ as "source$", title$: "Register", value_role$: attr_scalar, value_type$: sys_string}},
            {field$: {field$: keyNames$.line$ as "line$", title$: "Row", value_role$: attr_scalar, value_type$: sys_integer}},
            {field$: {field$: keyNames$.moment$ as "moment$", title$: "Period", value_role$: attr_scalar, value_type$: sys_timestamp}},
            {field$: {field$: keyNames$.direction$ as "direction$", title$: "Direction", value_role$: attr_scalar, value_type$: sys_string}},
            {field$: {field$: keyNames$.sku$ as "sku$", title$: "Sku", value_role$: attr_ref, value_type$: rest_sku}},
            {field$: {field$: keyNames$.warehouse$ as "warehouse$", title$: "Warehouse", value_role$: attr_ref, value_type$: rest_warehouse}},
            {field$: {field$: keyNames$.series$ as "series$", title$: "Series", value_role$: attr_ref, value_type$: rest_series}},
            {field$: {field$: keyNames$.unit$ as "unit$", title$: "Unit", value_role$: attr_ref, value_type$: rest_uom}},
            {field$: {field$: keyNames$.quantity$ as "quantity$", title$: "Qty / hours", value_role$: attr_scalar, value_type$: rest_decimal_6}},
            {field$: {field$: keyNames$.cost$ as "cost$", title$: "Cost", value_role$: attr_scalar, value_type$: rest_amount}},
            {field$: {field$: keyNames$.amount$ as "amount$", title$: "Amount", value_role$: attr_scalar, value_type$: rest_amount}},
            {field$: {field$: keyNames$.currency$ as "currency$", title$: "Currency", value_role$: attr_ref, value_type$: rest_currency}},
            {field$: {field$: keyNames$.currency_amount$ as "currency_amount$", title$: "Currency amount", value_role$: attr_scalar, value_type$: rest_amount}},
            {field$: {field$: keyNames$.employee$ as "employee$", title$: "Employee", value_role$: attr_ref, value_type$: rest_person}},
            {field$: {field$: keyNames$.partner$ as "partner$", title$: "Partner", value_role$: attr_ref, value_type$: rest_partner}},
            {field$: {field$: keyNames$.department$ as "department$", title$: "Department", value_role$: attr_ref, value_type$: rest_department}},
            {field$: {field$: keyNames$.location$ as "location$", title$: "Location", value_role$: attr_ref_union, value_type$: rest_cash_location_ref}},
            {field$: {field$: keyNames$.section$ as "section$", title$: "Section", value_role$: attr_ref, value_type$: rest_stock_section}},
            {field$: {field$: keyNames$.line_key$ as "line_key$", title$: "Line key", value_role$: attr_scalar, value_type$: sys_string}},
            {field$: {field$: keyNames$.source_document$ as "source_document$", title$: "Source document", value_role$: attr_ref_union, value_type$: rest_stock_document}},
            {field$: {field$: keyNames$.source_line$ as "source_line$", title$: "Source line", value_role$: attr_scalar, value_type$: sys_string}},
            {field$: {field$: keyNames$.source_series$ as "source_series$", title$: "Source series", value_role$: attr_ref, value_type$: rest_series}},
            {field$: {field$: keyNames$.recipient$ as "recipient$", title$: "Recipient", value_role$: attr_ref, value_type$: rest_partner}},
            {field$: {field$: keyNames$.basis$ as "basis$", title$: "Basis", value_role$: attr_ref_union, value_type$: rest_partner_settlement_basis}},
            {field$: {field$: keyNames$.accrual_period$ as "accrual_period$", title$: "Accrual period", value_role$: attr_scalar, value_type$: sys_timestamp}},
            {field$: {field$: keyNames$.accrual_type$ as "accrual_type$", title$: "Accrual type", value_role$: attr_ref, value_type$: rest_accrual_type}},
            {field$: {field$: keyNames$.payment_type$ as "payment_type$", title$: "Payment type", value_role$: attr_ref, value_type$: rest_payment_type}},
            {field$: {field$: keyNames$.cash_item$ as "cash_item$", title$: "Cash item", value_role$: attr_ref, value_type$: rest_cash_flow_item}},
            {field$: {field$: keyNames$.position$ as "position$", title$: "Position", value_role$: attr_ref, value_type$: rest_position}},
            {field$: {field$: keyNames$.price$ as "price$", title$: "Price", value_role$: attr_scalar, value_type$: rest_amount}},
            {field$: {field$: keyNames$.inspection$ as "inspection$", title$: "Inspection", value_role$: attr_ref, value_type$: rest_staff_check}},
            {field$: {field$: keyNames$.expiration$ as "expiration$", title$: "Expiration", value_role$: attr_scalar, value_type$: sys_timestamp}}
        ],
        settings$: [],
        data_parameters$: [
            {name$: "enterprise", value_type$: rest_enterprise},
            {name$: "since", value_type$: sys_timestamp},
            {name$: "until", value_type$: sys_timestamp},
            {name$: "document", value_type$: rest_report_document}
        ],
        ...__IS_DEV__ ? {
            query_text$: /* language=SQL */ `SELECT r.document$::rest_report_document AS document$,
       r.state$::sys_string AS state$,
       r.source$::sys_string AS source$,
       r.line$::sys_integer AS line$,
       r.moment$::sys_timestamp AS moment$,
       r.direction$::sys_string AS direction$,
       r.sku$::rest_sku$_ref AS sku$,
       r.warehouse$::rest_warehouse$_ref AS warehouse$,
       r.series$::rest_series$_ref AS series$,
       r.unit$::rest_uom$_ref AS unit$,
       r.quantity$::rest_decimal_6 AS quantity$,
       r.cost$::rest_amount AS cost$,
       r.amount$::rest_amount AS amount$,
       r.currency$::rest_currency$_ref AS currency$,
       r.currency_amount$::rest_amount AS currency_amount$,
       r.employee$::rest_person$_ref AS employee$,
       r.partner$::rest_partner$_ref AS partner$,
       r.department$::rest_department$_ref AS department$,
       r.location$::rest_cash_location_ref AS location$,
       r.section$::rest_stock_section$_ref AS section$,
       r.line_key$::sys_string AS line_key$,
       r.source_document$::rest_stock_document AS source_document$,
       r.source_line$::sys_string AS source_line$,
       r.source_series$::rest_series$_ref AS source_series$,
       r.recipient$::rest_partner$_ref AS recipient$,
       r.basis$::rest_partner_settlement_basis AS basis$,
       r.accrual_period$::sys_timestamp AS accrual_period$,
       r.accrual_type$::rest_accrual_type$_ref AS accrual_type$,
       r.payment_type$::rest_payment_type$_ref AS payment_type$,
       r.cash_item$::rest_cash_flow_item$_ref AS cash_item$,
       r.position$::rest_position$_ref AS position$,
       r.price$::rest_amount AS price$,
       r.inspection$::rest_staff_check$_ref AS inspection$,
       r.expiration$::sys_timestamp AS expiration$
FROM (
    WITH header AS (
    SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_transfer d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_banquet d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_menu d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_cash_plan d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_profit_plan d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, NULL::uuid AS enterprise$ FROM rest_supplier_prices d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_hiring d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_inspection d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_timesheet d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, NULL::uuid AS enterprise$ FROM rest_recipe d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_dismissal d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_expense_report d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_output d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_preparation d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_disassembly d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_opening d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_customer_return d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_supplier_return d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_cash_out d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_offset d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_inventory d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_shift d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_dividends d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_payroll d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_surplus d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_cash_in d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_receipt d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_service_receipt d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_sale d WHERE ref$=($2->>'document')::uuid
    UNION ALL SELECT ref$, CASE WHEN d.is_deleted$ THEN 'Marked for deletion' WHEN d.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, enterprise$ AS enterprise$ FROM rest_write_off d WHERE ref$=($2->>'document')::uuid
    ), available AS (
    SELECT ref$ FROM rest_transfer UNION ALL SELECT ref$ FROM rest_banquet UNION ALL SELECT ref$ FROM rest_menu UNION ALL SELECT ref$ FROM rest_cash_plan UNION ALL SELECT ref$ FROM rest_profit_plan UNION ALL SELECT ref$ FROM rest_supplier_prices UNION ALL SELECT ref$ FROM rest_hiring UNION ALL SELECT ref$ FROM rest_inspection UNION ALL SELECT ref$ FROM rest_timesheet UNION ALL SELECT ref$ FROM rest_recipe UNION ALL SELECT ref$ FROM rest_dismissal UNION ALL SELECT ref$ FROM rest_expense_report UNION ALL SELECT ref$ FROM rest_output UNION ALL SELECT ref$ FROM rest_preparation UNION ALL SELECT ref$ FROM rest_disassembly UNION ALL SELECT ref$ FROM rest_opening UNION ALL SELECT ref$ FROM rest_customer_return UNION ALL SELECT ref$ FROM rest_supplier_return UNION ALL SELECT ref$ FROM rest_cash_out UNION ALL SELECT ref$ FROM rest_offset UNION ALL SELECT ref$ FROM rest_inventory UNION ALL SELECT ref$ FROM rest_shift UNION ALL SELECT ref$ FROM rest_dividends UNION ALL SELECT ref$ FROM rest_payroll UNION ALL SELECT ref$ FROM rest_surplus UNION ALL SELECT ref$ FROM rest_cash_in UNION ALL SELECT ref$ FROM rest_receipt UNION ALL SELECT ref$ FROM rest_service_receipt UNION ALL SELECT ref$ FROM rest_sale UNION ALL SELECT ref$ FROM rest_write_off
    ), records AS (
    SELECT m.recorder$ AS document$, ('M01 active recipe')::text AS source$, (m.rn$)::numeric AS line$, (m.period$)::timestamp AS moment$, ('Record')::text AS direction$, (m.sku$)::uuid AS sku$, (NULL)::uuid AS warehouse$, (NULL)::uuid AS series$, (NULL)::uuid AS unit$, (NULL)::numeric AS quantity$, (NULL)::numeric AS cost$, (NULL)::numeric AS amount$, (NULL)::uuid AS currency$, (NULL)::numeric AS currency_amount$, (NULL)::uuid AS employee$, (NULL)::uuid AS partner$, (NULL)::uuid AS department$, (NULL)::uuid AS location$, (NULL)::uuid AS section$, (NULL)::text AS line_key$, (NULL)::uuid AS source_document$, (NULL)::text AS source_line$, (NULL)::uuid AS source_series$, (NULL)::uuid AS recipient$, (NULL)::uuid AS basis$, (NULL)::timestamp AS accrual_period$, (NULL)::uuid AS accrual_type$, (NULL)::uuid AS payment_type$, (NULL)::uuid AS cash_item$, (NULL)::uuid AS position$, (NULL)::numeric AS price$, (NULL)::uuid AS inspection$, (NULL)::timestamp AS expiration$
    FROM rest_active_recipe m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M02 sku weight')::text, m.rn$, m.period$, ('Record')::text, m.sku$, NULL, NULL, NULL, m.weight$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
    FROM rest_sku_weight m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M03 labor norm')::text, m.rn$, m.period$, ('Record')::text, NULL, NULL, NULL, NULL, m.norm$, NULL, NULL, NULL, NULL, m.employee$, NULL, m.department$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.position$, NULL, NULL, NULL
    FROM rest_labor_norm m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M04 inspection history')::text, m.rn$, m.period$, ('Record')::text, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.employee$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.inspection$, m.expiration$
    FROM rest_inspection_history m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M05 employee')::text, m.rn$, m.period$, ('Record')::text, NULL, NULL, NULL, NULL, NULL, NULL, m.salary$, NULL, NULL, m.employee$, NULL, m.department$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.position$, NULL, NULL, NULL
    FROM rest_employee m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M06 supplier price')::text, m.rn$, m.period$, ('Record')::text, NULL, NULL, NULL, m.supplier_unit$, NULL, NULL, NULL, NULL, NULL, NULL, m.supplier$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.price$, NULL, NULL
    FROM rest_supplier_price m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M07 menu price')::text, m.rn$, m.period$, ('Record')::text, m.sku$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.department$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.price$, NULL, NULL
    FROM rest_menu_price m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M08 alcohol movement')::text, m.rn$, m.period$, (CASE WHEN m.is_debit$ THEN 'In' ELSE 'Out' END)::text, m.sku$, NULL, NULL, NULL, m.quantity$, NULL, NULL, NULL, NULL, NULL, m.supplier$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
    FROM rest_alcohol_movement m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M09 funds')::text, m.rn$, m.period$, (CASE WHEN m.is_debit$ THEN 'In' ELSE 'Out' END)::text, NULL, NULL, NULL, NULL, NULL, NULL, m.amount$, NULL, NULL, NULL, NULL, NULL, m.cash_location$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.cash_item$, NULL, NULL, NULL, NULL
    FROM rest_funds m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M10 currency funds')::text, m.rn$, m.period$, (CASE WHEN m.is_debit$ THEN 'In' ELSE 'Out' END)::text, NULL, NULL, NULL, NULL, NULL, NULL, m.amount$, m.currency$, m.currency_amount$, NULL, NULL, NULL, m.cash_location$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.cash_item$, NULL, NULL, NULL, NULL
    FROM rest_currency_funds m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M11 sales')::text, m.rn$, m.period$, ('Record')::text, m.sku$, NULL, NULL, NULL, m.quantity$, m.cost$, m.amount$, NULL, NULL, NULL, NULL, m.department$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
    FROM rest_sales m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M12 employee sales')::text, m.rn$, m.period$, ('Record')::text, NULL, NULL, NULL, NULL, NULL, NULL, m.amount$, NULL, NULL, m.employee$, NULL, m.department$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
    FROM rest_employee_sales m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M13 partner balance')::text, m.rn$, m.period$, (CASE WHEN m.is_debit$ THEN 'In' ELSE 'Out' END)::text, NULL, NULL, NULL, NULL, NULL, NULL, m.amount$, m.currency$, m.currency_amount$, NULL, m.partner$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, origin.ref$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
    FROM rest_partner_balance m LEFT JOIN available origin ON origin.ref$=m.basis$ WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M14 advances')::text, m.rn$, m.period$, (CASE WHEN m.is_debit$ THEN 'In' ELSE 'Out' END)::text, NULL, NULL, NULL, NULL, NULL, NULL, m.amount$, NULL, NULL, m.person$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
    FROM rest_advances m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M15 payroll balance')::text, m.rn$, m.period$, (CASE WHEN m.is_debit$ THEN 'In' ELSE 'Out' END)::text, NULL, NULL, NULL, NULL, NULL, NULL, m.amount$, NULL, NULL, m.employee$, NULL, m.department$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.accrual_period$, m.accrual_type$, NULL, NULL, NULL, NULL, NULL, NULL
    FROM rest_payroll_balance m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M16 sales cost')::text, m.rn$, m.period$, ('Record')::text, m.sku$, NULL, NULL, NULL, m.quantity$, m.cost$, NULL, NULL, NULL, NULL, NULL, m.department$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
    FROM rest_sales_cost m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M17 stock cost')::text, m.rn$, m.period$, (CASE WHEN m.is_debit$ THEN 'In' ELSE 'Out' END)::text, m.sku$, m.warehouse$, NULL, NULL, m.quantity$, m.cost$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, (m.line_key$)::text, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
    FROM rest_stock_cost m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M18 work hours')::text, m.rn$, m.period$, ('Record')::text, NULL, NULL, NULL, NULL, m.hours_worked$, NULL, NULL, NULL, NULL, m.employee$, NULL, m.department$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.position$, NULL, NULL, NULL
    FROM rest_work_hours m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M19 payment sales')::text, m.rn$, m.period$, ('Record')::text, NULL, NULL, NULL, NULL, NULL, NULL, m.amount$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.payment_type$, NULL, NULL, NULL, NULL, NULL
    FROM rest_payment_sales m WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M20 series stock')::text, m.rn$, m.period$, (CASE WHEN m.is_debit$ THEN 'In' ELSE 'Out' END)::text, m.sku$, m.warehouse$, m.series$, m.uom$, m.quantity$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.section$, (m.line_key$)::text, CASE WHEN origin.ref$ IS NOT NULL THEN m.source_document$ END, (CASE WHEN origin.ref$ IS NOT NULL THEN m.source_line$ END)::text, CASE WHEN origin.ref$ IS NOT NULL THEN m.source_series$ END, m.recipient$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
    FROM rest_series_stock m LEFT JOIN available origin ON origin.ref$=m.source_document$ WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    UNION ALL
    SELECT m.recorder$ AS document$, ('M21 series cost')::text, m.rn$, m.period$, (CASE WHEN m.is_debit$ THEN 'In' ELSE 'Out' END)::text, m.sku$, m.warehouse$, m.series$, m.uom$, m.allocated_quantity$, m.cost$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, m.section$, (m.line_key$)::text, CASE WHEN origin.ref$ IS NOT NULL THEN m.source_document$ END, (CASE WHEN origin.ref$ IS NOT NULL THEN m.source_line$ END)::text, CASE WHEN origin.ref$ IS NOT NULL THEN m.source_series$ END, m.recipient$, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
    FROM rest_series_cost m LEFT JOIN available origin ON origin.ref$=m.source_document$ WHERE m.active$ AND m.recorder$=($2->>'document')::uuid AND m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
    )
    SELECT h.ref$ AS document$, h.state$, coalesce(m.source$,'No matching movements') AS source$, coalesce(m.line$,0) AS line$,
           m.moment$, m.direction$, m.sku$, m.warehouse$, m.series$, m.unit$, m.quantity$, m.cost$, m.amount$, m.currency$, m.currency_amount$, m.employee$, m.partner$, m.department$, m.location$, m.section$, m.line_key$, m.source_document$, m.source_line$, m.source_series$, m.recipient$, m.basis$, m.accrual_period$, m.accrual_type$, m.payment_type$, m.cash_item$, m.position$, m.price$, m.inspection$, m.expiration$
    FROM header h LEFT JOIN records m ON m.document$=h.ref$
    WHERE ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR h.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
) r`
        } : undefined,
    } as const
}

export type Form = typeof rest_document_movements
export class rest_document_movements extends md_form {
    declare static readonly render_form_$: typeof FormJSX
    declare period$: unknown
    declare enterprise$: Ref<rest_enterprise>
    declare document$: RU<typeof rest_report_document>
    declare details$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof details$>>>
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({code$: 521, description$: "Document movements", route_path$: "document-movements", include_in_interface$: sys_include_in_interface.yes$, sub_system$: rest_subsystems.inventory_reports$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            period$: {role: attr_unknown, type: null, code$: 1, description$: "Period"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"},
            document$: {role: attr_ref_union, type: rest_report_document, code$: 3, description$: "Document"},
            details$: {role: attr_dynamic_view, type: details$, code$: 4, description$: "Details"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

export interface rest_document_movements {
    parameters$: Sys_ui_form_parameters & {enterprise?: Ref<rest_enterprise>, document?: RU<typeof rest_report_document>, period?: sys_standard_period}
}

function FormJSX(f:FForm<Form>) {
    const {Form$,path_$:p,createMaterializedItems_$:items}=f
    const {Filters$}=items(sys_ui_f_group_usual)
    const {Period$}=items(sys_ui_f_field_period)
    const {EnterpriseFilter$, DocumentFilter$}=items(sys_ui_f_field_input)
    const {Actions$}=items(sys_ui_f_group_command_bar)
    const {Generate$, Print$, Refresh$, Open$, Reset$, Trace$}=items(sys_ui_f_button)
    const {Totals$}=items(Decoration)
    const {List$}=items(sys_ui_f_dynamic_view<typeof f.details$>)
    const {Document$, State$, Source$, Line$, Moment$, Direction$, Sku$, Warehouse$, Series$, Unit$, Quantity$, Cost$, Amount$, Currency$, CurrencyAmount$, Employee$, Partner$, Department$, Location$, Section$, LineKey$, SourceDocument$, SourceLine$, SourceSeries$, Recipient$, Basis$, AccrualPeriod$, AccrualType$, PaymentType$, CashItem$, Position$, Price$, Inspection$, Expiration$}=items(sys_ui_f_field)
    f.period$=f.parameters$.period ?? allTime()
    if(f.parameters$.enterprise) f.enterprise$=f.parameters$.enterprise
    if(f.parameters$.document) f.document$=f.parameters$.document
    function apply() {
        bindPeriod(f.details$,f.period$,f.enterprise$)
        optionalKey(f.details$,"document",f.document$)
    }
    function refresh() {
        apply()
        if (List$.source_$) return List$.refresh_$()
    }
    async function open() {
        const ref=List$.current_data$?.document$
        if (!ref || isEmptyRef$(ref)) return
        await openReferenceObject$(f,ref.ref_guid_$)
        if (!f.lifetime_signal_$.aborted) await refresh()
    }
    function reset() {
        f.details$.settings$.firstRow?.filter$.items$.clear()
        List$.set_search_text_$("")
        return refresh()
    }
    const readReport=List$.bind_report_$(()=>[],result=>{Totals$.title$=describe(result,[])})
    apply()
    f.use$(p.period$,p.enterprise$, p.document$)(()=>void refresh())
    return <Form$ title$="Document movements" auto_title$={false}>
        <Filters$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ group$={ui_enum_child_form_items_group.horizontal_if_possible$}>
            <Period$ data_path$={p.period$} title$="Period" empty_caption$="All time"/>
            <EnterpriseFilter$ data_path$={p.enterprise$} title$="Enterprise" />
            <DocumentFilter$ data_path$={p.document$} title$="Document" />
        </Filters$>
        <Actions$ auto_fill$={false}>
            <Generate$ command$={formCommand$("Generate",refresh)}/>
            <Refresh$ command$={formCommand$("Refresh",refresh)}/>
            <Open$ command$={formCommand$("Open",open)}/>
            <Print$ command$={printDetails(f,"Document movements",()=>f.period$,readReport,()=>List$.visible$!==false && !!List$.source_$)}/>
            <Reset$ command$={formCommand$("Reset filters",reset)}/>

            <Trace$ command$={formCommand$("Trace series",async()=>{
                if (!(f.period$ instanceof sys_standard_period)) return
                const series=List$.current_data$?.series$
                if (!series || isEmptyRef$(series)) return
                const options={...referenceWindow$(f),series,period:f.period$,enterprise:f.enterprise$}
                await rest_series_path.open_$(options)
                if (!f.lifetime_signal_$.aborted) await refresh()
            })}/>
        </Actions$>
        <List$ data_path$={p.details$} read_only$ automatic_object_commands$={false}
            on_selection$={e=>{e.standard_processing$=false;void open()}}
            row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$} horizontal_stretch$ vertical_stretch$>
                <Document$ data_path$={List$.rowPath_$.document$} title$="Document" width$={21}/>
                <State$ data_path$={List$.rowPath_$.state$} title$="State" width$={14}/>
                <Source$ data_path$={List$.rowPath_$.source$} title$="Register" width$={14}/>
                <Line$ data_path$={List$.rowPath_$.line$} title$="Row" width$={10}/>
                <Moment$ data_path$={List$.rowPath_$.moment$} title$="Period" width$={14}/>
                <Direction$ data_path$={List$.rowPath_$.direction$} title$="Direction" width$={14}/>
                <Sku$ data_path$={List$.rowPath_$.sku$} title$="SKU" width$={14}/>
                <Warehouse$ data_path$={List$.rowPath_$.warehouse$} title$="Warehouse" width$={14}/>
                <Series$ data_path$={List$.rowPath_$.series$} title$="Series" width$={14}/>
                <Unit$ data_path$={List$.rowPath_$.unit$} title$="Unit" width$={14}/>
                <Quantity$ data_path$={List$.rowPath_$.quantity$} title$="Qty / hours" width$={10}/>
                <Cost$ data_path$={List$.rowPath_$.cost$} title$="Cost" width$={10}/>
                <Amount$ data_path$={List$.rowPath_$.amount$} title$="Amount" width$={10}/>
                <Currency$ data_path$={List$.rowPath_$.currency$} title$="Currency" width$={14}/>
                <CurrencyAmount$ data_path$={List$.rowPath_$.currency_amount$} title$="Currency amount" width$={10}/>
                <Employee$ data_path$={List$.rowPath_$.employee$} title$="Employee" width$={14}/>
                <Partner$ data_path$={List$.rowPath_$.partner$} title$="Partner" width$={14}/>
                <Department$ data_path$={List$.rowPath_$.department$} title$="Department" width$={14}/>
                <Location$ data_path$={List$.rowPath_$.location$} title$="Location" width$={14}/>
                <Section$ data_path$={List$.rowPath_$.section$} title$="Section" width$={14}/>
                <LineKey$ data_path$={List$.rowPath_$.line_key$} title$="Line key" width$={14}/>
                <SourceDocument$ data_path$={List$.rowPath_$.source_document$} title$="Source document" width$={14}/>
                <SourceLine$ data_path$={List$.rowPath_$.source_line$} title$="Source line" width$={14}/>
                <SourceSeries$ data_path$={List$.rowPath_$.source_series$} title$="Source series" width$={14}/>
                <Recipient$ data_path$={List$.rowPath_$.recipient$} title$="Recipient" width$={14}/>
                <Basis$ data_path$={List$.rowPath_$.basis$} title$="Basis" width$={14}/>
                <AccrualPeriod$ data_path$={List$.rowPath_$.accrual_period$} title$="Accrual period" width$={14}/>
                <AccrualType$ data_path$={List$.rowPath_$.accrual_type$} title$="Accrual type" width$={14}/>
                <PaymentType$ data_path$={List$.rowPath_$.payment_type$} title$="Payment type" width$={14}/>
                <CashItem$ data_path$={List$.rowPath_$.cash_item$} title$="Cash item" width$={14}/>
                <Position$ data_path$={List$.rowPath_$.position$} title$="Position" width$={14}/>
                <Price$ data_path$={List$.rowPath_$.price$} title$="Price" width$={10}/>
                <Inspection$ data_path$={List$.rowPath_$.inspection$} title$="Inspection" width$={14}/>
                <Expiration$ data_path$={List$.rowPath_$.expiration$} title$="Expiration" width$={14}/>
        </List$>
        <Totals$/>
    </Form$>
}
