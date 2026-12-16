import {attr_dynamic_view, attr_ref, attr_ref_union, attr_scalar, attr_tree, attr_unknown, md_form, sys_include_in_interface, sys_string, sys_timestamp} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields, RU, BL, MU, SpecChildren, SpecCommands, SpecTypes, SpecValues, U} from "typeser/types";
import type {FForm, Sys_ui_event} from "typeser/ui";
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
import {rest_subsystems, rest_enterprise, rest_opening_operation, rest_organization, rest_partner, rest_report_document, rest_warehouse, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_attachment, rest_attachment_owner, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_department, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_node, rest_report_request, rest_report_result, rest_report_type, rest_report_variant, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_stock_section, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_uom, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";
import {rest_document_movements} from "./rest_document_movements";
import {printDetails, allTime, bindPeriod, describe} from "../../../shared-ui/reports";
import {sys_standard_period} from "src/platform/ui/field/field-period/standard-period";

// auto code here:
/*<<MD*/
function details$() {
    return {
        ref$: "00000000-0000-0000-0000-0003020bffec",
        custom_query$: true,
        query_language$: q_dynamic_query_language.sql$,
        key_type$: q_dynamic_list_key_type.row_key$,
        key_fields$: [{path$: [1]}],
        fields$: [{field$: {field$: keyNames$.document$ as "document$", title$: "Document", value_role$: attr_ref_union, value_type$: rest_report_document}}, {field$: {field$: keyNames$.moment$ as "moment$", title$: "Date", value_role$: attr_scalar, value_type$: sys_timestamp}}, {field$: {field$: keyNames$.number$ as "number$", title$: "Number", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.kind$ as "kind$", title$: "Kind", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.state$ as "state$", title$: "State", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.enterprise$ as "enterprise$", title$: "Enterprise", value_role$: attr_ref, value_type$: rest_enterprise}}, {field$: {field$: keyNames$.organization$ as "organization$", title$: "Legal entity", value_role$: attr_ref, value_type$: rest_organization}}, {field$: {field$: keyNames$.warehouse$ as "warehouse$", title$: "Warehouse", value_role$: attr_ref, value_type$: rest_warehouse}}, {field$: {field$: keyNames$.destination$ as "destination$", title$: "Destination", value_role$: attr_ref, value_type$: rest_warehouse}}, {field$: {field$: keyNames$.partner$ as "partner$", title$: "Partner", value_role$: attr_ref, value_type$: rest_partner}}, {field$: {field$: keyNames$.operation$ as "operation$", title$: "Operation", value_role$: attr_ref, value_type$: rest_opening_operation}}],
        settings$: [],
        data_parameters$: [{name$: "enterprise", value_type$: rest_enterprise}, {name$: "since", value_type$: sys_timestamp}, {name$: "until", value_type$: sys_timestamp}],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `SELECT r.document$::rest_report_document AS document$,
       r.moment$::sys_timestamp AS moment$,
       r.number$::sys_string AS number$,
       r.kind$::sys_string AS kind$,
       r.state$::sys_string AS state$,
       r.enterprise$::rest_enterprise$_ref AS enterprise$,
       r.organization$::rest_organization$_ref AS organization$,
       r.warehouse$::rest_warehouse$_ref AS warehouse$,
       r.destination$::rest_warehouse$_ref AS destination$,
       r.partner$::rest_partner$_ref AS partner$,
       r.operation$::rest_opening_operation$_ref AS operation$
FROM (
    SELECT m.ref$ AS document$, m.date$ AS moment$, m.code$ AS number$, 'Transfer' AS kind$, CASE WHEN m.is_deleted$ THEN 'Marked for deletion' WHEN m.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, m.enterprise$ AS enterprise$, m.organization$ AS organization$, m.source_warehouse$ AS warehouse$, m.destination_warehouse$ AS destination$, NULL::uuid AS partner$, NULL::uuid AS operation$
    FROM rest_transfer m
    WHERE m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
    UNION ALL
    SELECT m.ref$ AS document$, m.date$ AS moment$, m.code$ AS number$, 'Write off' AS kind$, CASE WHEN m.is_deleted$ THEN 'Marked for deletion' WHEN m.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, m.enterprise$ AS enterprise$, m.organization$ AS organization$, m.warehouse$ AS warehouse$, NULL::uuid AS destination$, NULL::uuid AS partner$, NULL::uuid AS operation$
    FROM rest_write_off m
    WHERE m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
    UNION ALL
    SELECT m.ref$ AS document$, m.date$ AS moment$, m.code$ AS number$, 'Surplus' AS kind$, CASE WHEN m.is_deleted$ THEN 'Marked for deletion' WHEN m.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, m.enterprise$ AS enterprise$, m.organization$ AS organization$, m.warehouse$ AS warehouse$, NULL::uuid AS destination$, NULL::uuid AS partner$, NULL::uuid AS operation$
    FROM rest_surplus m
    WHERE m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
    UNION ALL
    SELECT m.ref$ AS document$, m.date$ AS moment$, m.code$ AS number$, 'Output' AS kind$, CASE WHEN m.is_deleted$ THEN 'Marked for deletion' WHEN m.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, m.enterprise$ AS enterprise$, m.organization$ AS organization$, m.warehouse$ AS warehouse$, NULL::uuid AS destination$, NULL::uuid AS partner$, NULL::uuid AS operation$
    FROM rest_output m
    WHERE m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
    UNION ALL
    SELECT m.ref$ AS document$, m.date$ AS moment$, m.code$ AS number$, 'Inventory' AS kind$, CASE WHEN m.is_deleted$ THEN 'Marked for deletion' WHEN m.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, m.enterprise$ AS enterprise$, m.organization$ AS organization$, m.warehouse$ AS warehouse$, NULL::uuid AS destination$, NULL::uuid AS partner$, NULL::uuid AS operation$
    FROM rest_inventory m
    WHERE m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
    UNION ALL
    SELECT m.ref$ AS document$, m.date$ AS moment$, m.code$ AS number$, 'Receipt' AS kind$, CASE WHEN m.is_deleted$ THEN 'Marked for deletion' WHEN m.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, m.enterprise$ AS enterprise$, m.organization$ AS organization$, m.warehouse$ AS warehouse$, NULL::uuid AS destination$, m.partner$ AS partner$, NULL::uuid AS operation$
    FROM rest_receipt m
    WHERE m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
    UNION ALL
    SELECT m.ref$ AS document$, m.date$ AS moment$, m.code$ AS number$, 'Opening' AS kind$, CASE WHEN m.is_deleted$ THEN 'Marked for deletion' WHEN m.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, m.enterprise$ AS enterprise$, m.organization$ AS organization$, m.warehouse$ AS warehouse$, NULL::uuid AS destination$, NULL::uuid AS partner$, m.operation$ AS operation$
    FROM rest_opening m
    WHERE m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
    UNION ALL
    SELECT m.ref$ AS document$, m.date$ AS moment$, m.code$ AS number$, 'Supplier return' AS kind$, CASE WHEN m.is_deleted$ THEN 'Marked for deletion' WHEN m.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, m.enterprise$ AS enterprise$, m.organization$ AS organization$, m.warehouse$ AS warehouse$, NULL::uuid AS destination$, m.partner$ AS partner$, NULL::uuid AS operation$
    FROM rest_supplier_return m
    WHERE m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
    UNION ALL
    SELECT m.ref$ AS document$, m.date$ AS moment$, m.code$ AS number$, 'Preparation' AS kind$, CASE WHEN m.is_deleted$ THEN 'Marked for deletion' WHEN m.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, m.enterprise$ AS enterprise$, m.organization$ AS organization$, m.source_warehouse$ AS warehouse$, m.destination_warehouse$ AS destination$, NULL::uuid AS partner$, NULL::uuid AS operation$
    FROM rest_preparation m
    WHERE m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
    UNION ALL
    SELECT m.ref$ AS document$, m.date$ AS moment$, m.code$ AS number$, 'Disassembly' AS kind$, CASE WHEN m.is_deleted$ THEN 'Marked for deletion' WHEN m.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, m.enterprise$ AS enterprise$, m.organization$ AS organization$, m.source_warehouse$ AS warehouse$, m.destination_warehouse$ AS destination$, NULL::uuid AS partner$, NULL::uuid AS operation$
    FROM rest_disassembly m
    WHERE m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
) r`
        }:undefined,
    } as const
}

export type Form = typeof rest_inventory_journal
export class rest_inventory_journal extends md_form {
    declare period$: unknown
    declare enterprise$: Ref<rest_enterprise>
    declare details$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof details$>>>
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({route_path$: "inventory-journal", include_in_interface$: sys_include_in_interface.yes$, sub_system$: rest_subsystems.inventory_documents$, code$: 523, description$: "Inventory journal"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({period$: {role: attr_unknown, type: null, code$: 1, description$: "Period"}, enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"}, details$: {role: attr_dynamic_view, type: details$, code$: 3, description$: "Details"}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

export interface rest_inventory_journal {
    parameters$: Sys_ui_form_parameters & {enterprise?: Ref<rest_enterprise>, period?: sys_standard_period}
}

function FormJSX(f:FForm<Form>) {
    const {Form$,path_$:p,createMaterializedItems_$:items}=f
    const {Filters$}=items(sys_ui_f_group_usual)
    const {Period$}=items(sys_ui_f_field_period)
    const {EnterpriseFilter$}=items(sys_ui_f_field_input)
    const {Actions$}=items(sys_ui_f_group_command_bar)
    const {Generate$, Print$, Refresh$, Open$, Reset$, Movements$}=items(sys_ui_f_button)
    const {Totals$}=items(Decoration)
    const {List$}=items(sys_ui_f_dynamic_view<typeof f.details$>)
    const {Document$, Moment$, Number$, Kind$, State$, Enterprise$, Organization$, Warehouse$, Destination$, Partner$, Operation$}=items(sys_ui_f_field)
    f.period$=f.parameters$.period ?? allTime()
    if(f.parameters$.enterprise) f.enterprise$=f.parameters$.enterprise
    function apply() {
        bindPeriod(f.details$,f.period$,f.enterprise$)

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
    f.use$(p.period$,p.enterprise$)(()=>void refresh())
    return <Form$ title$="Inventory journal" auto_title$={false}>
        <Filters$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ group$={ui_enum_child_form_items_group.horizontal_if_possible$}>
            <Period$ data_path$={p.period$} title$="Period" empty_caption$="All time"/>
            <EnterpriseFilter$ data_path$={p.enterprise$} title$="Enterprise" />
        </Filters$>
        <Actions$ auto_fill$={false}>
            <Generate$ command$={formCommand$("Generate",refresh)}/>
            <Refresh$ command$={formCommand$("Refresh",refresh)}/>
            <Open$ command$={formCommand$("Open",open)}/>
            <Print$ command$={printDetails(f,"Inventory journal",()=>f.period$,readReport,()=>List$.visible$!==false && !!List$.source_$)}/>
            <Reset$ command$={formCommand$("Reset filters",reset)}/>
            <Movements$ command$={formCommand$("Movements",async()=>{
                const document=List$.current_data$?.document$
                if(document) {const options={...referenceWindow$(f),document}; await rest_document_movements.open_$(options)}
            })}/>
        </Actions$>
        <List$ data_path$={p.details$} read_only$ automatic_object_commands$={false}
            on_selection$={e=>{e.standard_processing$=false;void open()}}
            row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$} horizontal_stretch$ vertical_stretch$>
                <Document$ data_path$={List$.rowPath_$.document$} title$="Document" width$={21}/>
                <Moment$ data_path$={List$.rowPath_$.moment$} title$="Date" width$={14}/>
                <Number$ data_path$={List$.rowPath_$.number$} title$="Number" width$={14}/>
                <Kind$ data_path$={List$.rowPath_$.kind$} title$="Kind" width$={14}/>
                <State$ data_path$={List$.rowPath_$.state$} title$="State" width$={14}/>
                <Enterprise$ data_path$={List$.rowPath_$.enterprise$} title$="Enterprise" width$={14}/>
                <Organization$ data_path$={List$.rowPath_$.organization$} title$="Legal entity" width$={14}/>
                <Warehouse$ data_path$={List$.rowPath_$.warehouse$} title$="Warehouse" width$={14}/>
                <Destination$ data_path$={List$.rowPath_$.destination$} title$="Destination" width$={14}/>
                <Partner$ data_path$={List$.rowPath_$.partner$} title$="Partner" width$={14}/>
                <Operation$ data_path$={List$.rowPath_$.operation$} title$="Operation" width$={14}/>
        </List$>
        <Totals$/>
    </Form$>
}
