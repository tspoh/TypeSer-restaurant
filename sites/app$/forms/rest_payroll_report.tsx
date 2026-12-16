import {sys_standard_period} from "src/platform/ui/field/field-period/standard-period";
import {rest_document_movements} from "./rest_document_movements";
import {attr_dynamic_view, attr_ref, attr_ref_union, attr_scalar, attr_tree, attr_unknown, md_form, sys_include_in_interface, sys_integer, sys_string, sys_timestamp} from "typeser";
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
import {rest_subsystems, rest_accrual_type, rest_amount, rest_decimal_6, rest_department, rest_enterprise, rest_person, rest_report_document, rest_report_node, rest_report_request, rest_report_variant, rest_payroll_balance, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount_unsigned, rest_attachment, rest_attachment_owner, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_result, rest_report_type, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_stock_section, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_uom, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_warehouse, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";
import {printDetails, allTime, interval, reportController, describe, margin, type Drill} from "../../../shared-ui/reports";

// auto code here:
/*<<MD*/
function details$() {
    return {
        ref$: "00000000-0000-0000-0000-00060219ffec",
        custom_query$: true,
        query_language$: q_dynamic_query_language.sql$,
        key_type$: q_dynamic_list_key_type.row_key$,
        key_fields$: [{path$: [1]}, {path$: [2]}, {path$: [3]}],
        fields$: [{field$: {field$: keyNames$.source$ as "source$", title$: "Source", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.document$ as "document$", title$: "Document", value_role$: attr_ref_union, value_type$: rest_report_document}}, {field$: {field$: keyNames$.line$ as "line$", title$: "Line", source_type$: rest_payroll_balance, source_field$: keyNames$.rn$ as "rn$"}}, {field$: {field$: keyNames$.moment$ as "moment$", title$: "Date", source_type$: rest_payroll_balance, source_field$: keyNames$.period$ as "period$"}}, {field$: {field$: keyNames$.enterprise$ as "enterprise$", title$: "Enterprise", source_type$: rest_payroll_balance}}, {field$: {field$: keyNames$.department$ as "department$", title$: "Department", source_type$: rest_payroll_balance}}, {field$: {field$: keyNames$.person$ as "person$", title$: "Person", source_type$: rest_payroll_balance, source_field$: keyNames$.employee$ as "employee$"}}, {field$: {field$: keyNames$.month$ as "month$", title$: "Accrual month", value_role$: attr_scalar, value_type$: sys_timestamp}}, {field$: {field$: keyNames$.accrual$ as "accrual$", title$: "Accrual", source_type$: rest_payroll_balance, source_field$: keyNames$.accrual_type$ as "accrual_type$"}}, {field$: {field$: keyNames$.opening$ as "opening$", title$: "Opening", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.inflow$ as "inflow$", title$: "Accrued", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.outflow$ as "outflow$", title$: "Paid / deducted", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.closing$ as "closing$", title$: "Balance", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.positions$ as "positions$", title$: "Positions at end", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.hours$ as "hours$", title$: "Hours", value_role$: attr_scalar, value_type$: rest_decimal_6}}],
        settings$: [],
        data_parameters$: [{name$: "enterprise", value_type$: rest_enterprise}, {name$: "since", value_type$: sys_timestamp}, {name$: "until", value_type$: sys_timestamp}, {name$: "variant", value_type$: rest_report_variant}, {name$: "person", value_type$: rest_person}, {name$: "depth", value_type$: sys_integer}, {name$: "node_enterprise", value_type$: rest_enterprise}, {name$: "node_department", value_type$: rest_department}, {name$: "node_person", value_type$: rest_person}, {name$: "node_month", value_type$: sys_timestamp}, {name$: "node_accrual", value_type$: rest_accrual_type}, {name$: "node_source", value_type$: sys_string}],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `SELECT m.source$::sys_string AS source$,
       m.document$::rest_report_document AS document$,
       m.line$::sys_integer AS line$,
       m.moment$::sys_timestamp AS moment$,
       m.enterprise$::rest_enterprise$_ref AS enterprise$,
       m.department$::rest_department$_ref AS department$,
       m.person$::rest_person$_ref AS person$,
       m.month$::sys_timestamp AS month$,
       m.accrual$::rest_accrual_type$_ref AS accrual$,
       m.opening$::rest_amount AS opening$,
       m.inflow$::rest_amount AS inflow$,
       m.outflow$::rest_amount AS outflow$,
       m.closing$::rest_amount AS closing$,
       m.positions$::sys_string AS positions$,
       m.hours$::rest_decimal_6 AS hours$
FROM (
    SELECT CASE WHEN m.is_debit$ THEN 'Accrual' WHEN EXISTS (SELECT FROM rest_write_off d WHERE d.ref$=m.recorder$) THEN 'Deduction' ELSE 'Payment' END AS source$,m.recorder$ AS document$,m.rn$ AS line$,m.period$ AS moment$,m.enterprise$,
           m.department$,m.employee$ AS person$,m.accrual_period$ AS month$,m.accrual_type$ AS accrual$,jobs.positions$,
           CASE WHEN row_number() OVER (PARTITION BY m.enterprise$,m.department$,m.employee$,m.accrual_period$ ORDER BY m.period$,m.recorder$,m.rn$)=1 THEN wh.hours$ ELSE 0 END AS hours$,
           CASE WHEN m.period$<($2->>'since')::timestamp AND v.predefined_name$ NOT IN ('months$','payable$') THEN CASE WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END ELSE 0 END AS opening$,
           CASE WHEN NOT (m.period$<($2->>'since')::timestamp AND v.predefined_name$ NOT IN ('months$','payable$')) AND m.is_debit$ THEN m.amount$ ELSE 0 END AS inflow$,
           CASE WHEN NOT (m.period$<($2->>'since')::timestamp AND v.predefined_name$ NOT IN ('months$','payable$')) AND NOT m.is_debit$ THEN m.amount$ ELSE 0 END AS outflow$,
           CASE WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END AS closing$
    FROM rest_payroll_balance m JOIN rest_report_variant v ON v.ref$=($2->>'variant')::uuid
    LEFT JOIN LATERAL (
        SELECT string_agg(pos.description$,', ' ORDER BY pos.description$) AS positions$ FROM (
            SELECT DISTINCT ON (a.position$) a.position$,a.reason$ FROM rest_employee a
            WHERE a.active$ AND a.enterprise$=m.enterprise$ AND a.employee$=m.employee$ AND a.period$<=($2->>'until')::timestamp
            ORDER BY a.position$,a.period$ DESC,a.recorder$ DESC
        ) x JOIN rest_change_reason r ON x.reason$=r.ref$ AND r.predefined_name$='hiring$'
        JOIN rest_position pos ON pos.ref$=x.position$
    ) jobs ON true
    LEFT JOIN LATERAL (
        SELECT sum(h.hours_worked$) AS hours$ FROM rest_work_hours h WHERE h.active$ AND h.enterprise$=m.enterprise$
          AND h.department$=m.department$ AND h.employee$=m.employee$ AND date_trunc('month',h.period$)=m.accrual_period$
          AND h.period$<=($2->>'until')::timestamp
    ) wh ON true
    WHERE m.active$ AND m.period$<=($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END)) AND ((CASE WHEN ($2->>'person')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'person')::uuid END) IS NULL OR m.employee$=(CASE WHEN ($2->>'person')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'person')::uuid END)) AND (v.predefined_name$<>'months$' OR m.accrual_period$ BETWEEN date_trunc('month',($2->>'since')::timestamp) AND ($2->>'until')::timestamp)
) m
WHERE ($2->>'depth')::int BETWEEN 1 AND 6
  AND (($2->>'depth')::int < 1 OR (CASE WHEN m.enterprise$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.enterprise$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_enterprise')::uuid END))
  AND (($2->>'depth')::int < 2 OR (CASE WHEN m.department$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.department$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_department')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_department')::uuid END))
  AND (($2->>'depth')::int < 3 OR (CASE WHEN m.person$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.person$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_person')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_person')::uuid END))
  AND (($2->>'depth')::int < 4 OR m.month$ IS NOT DISTINCT FROM ($2->>'node_month')::timestamp)
  AND (($2->>'depth')::int < 5 OR (CASE WHEN m.accrual$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.accrual$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_accrual')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_accrual')::uuid END))
  AND (($2->>'depth')::int < 6 OR m.source$ IS NOT DISTINCT FROM ($2->>'node_source'))`
        }:undefined,
    } as const
}

export type Form = typeof rest_payroll_report
export class rest_payroll_report extends md_form {
    declare period$: unknown
    declare enterprise$: Ref<rest_enterprise>
    declare person$: Ref<rest_person>
    declare variant$: Ref<rest_report_variant>
    declare nodes$: attr_tree_wrapper<rest_report_node>
    declare details$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof details$>>>
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({route_path$: "payroll-report", include_in_interface$: sys_include_in_interface.yes$, sub_system$: rest_subsystems.personnel_reports$, code$: 537, description$: "Payroll and settlements"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({period$: {role: attr_unknown, type: null, code$: 1, description$: "Period"}, enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"}, person$: {role: attr_ref, type: rest_person, code$: 3, description$: "Person"}, variant$: {role: attr_ref, type: rest_report_variant, code$: 4, description$: "Variant"}, nodes$: {role: attr_tree, type: rest_report_node, code$: 5, description$: "Nodes"}, details$: {role: attr_dynamic_view, type: details$, code$: 6, description$: "Details"}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

export interface rest_payroll_report {
    parameters$: Sys_ui_form_parameters & {enterprise?: Ref<rest_enterprise>, period?: sys_standard_period, drill?: Drill, person?: Ref<rest_person>}
}

function FormJSX(f:FForm<Form>) {
    const {Form$,path_$:p,createMaterializedItems_$:items}=f
    const {Filters$, Panels$, Right$}=items(sys_ui_f_group_usual)
    const {Period$}=items(sys_ui_f_field_period)
    const {EnterpriseFilter$, PersonFilter$}=items(sys_ui_f_field_input)
    const {Actions$}=items(sys_ui_f_group_command_bar)
    const {Generate$, Movements$, Print$, Refresh$, Expand$, Open$, Reset$, PayableVariant$, MonthsVariant$, PayrollVariant$, SlipVariant$, StaffVariant$}=items(sys_ui_f_button)
    const {Status$, Totals$}=items(Decoration)
    const {Tree$}=items(sys_ui_f_tree_view<typeof f.nodes$>)
    const {List$}=items(sys_ui_f_dynamic_view<typeof f.details$>)
    const {Source$, Document$, Line$, Moment$, Enterprise$, Department$, Person$, Month$, Accrual$, Opening$, Inflow$, Outflow$, Closing$, Positions$, Hours$}=items(sys_ui_f_field)
    const {NodeCaption$, NodeOpening$, NodeInflow$, NodeOutflow$, NodeClosing$, NodeHours$, Margin$}=items(sys_ui_f_field)
    const pinned=f.parameters$.drill
    f.period$=pinned?.period ?? f.parameters$.period ?? allTime()
    f.enterprise$=pinned?.request.enterprise$ ?? f.parameters$.enterprise ?? f.enterprise$
    f.variant$=pinned?.request.variant$ ?? rest_report_variant.getRef$(rest_report_variant.payable$.ref$.ref_guid_$)
    f.person$ = pinned?.request.person$ ?? f.parameters$.person ?? f.person$
    const request=()=>rest_report_request.adjust_value$({...interval(f.period$),enterprise$:f.enterprise$,variant$:f.variant$,person$: f.person$})
    const control=reportController(f,Tree$,List$,Status$,Totals$,request,(node,q)=>{
        f.details$.set_parameter$("enterprise",q.enterprise$)
        f.details$.set_parameter$("since",q.since$)
        f.details$.set_parameter$("until",q.until$)
        f.details$.set_parameter$("variant",q.variant$)
        f.details$.set_parameter$("person",q.person$)
        f.details$.set_parameter$("node_enterprise",node.enterprise$)
        f.details$.set_parameter$("node_department",node.department$)
        f.details$.set_parameter$("node_person",node.person$)
        f.details$.set_parameter$("node_month",node.month$)
        f.details$.set_parameter$("node_accrual",node.accrual$)
        f.details$.set_parameter$("node_source",node.source$)
    },Right$,pinned)
    f.details$.set_parameter$("depth",0)
    const readReport=List$.bind_report_$(()=>[List$.rowPath_$.opening$, List$.rowPath_$.inflow$, List$.rowPath_$.outflow$, List$.rowPath_$.closing$, List$.rowPath_$.hours$],result=>{
        Totals$.title$=describe(result,["Opening", "Accrued", "Paid / deducted", "Balance", "Hours"],false)
    })
    async function open() {
        const document=List$.current_data$?.document$
        if (!document || isEmptyRef$(document)) return
        await openReferenceObject$(f,document.ref_guid_$)
        if (!f.lifetime_signal_$.aborted) await control.generate()
    }
    async function detach() {
        const drill=control.drill(f.period$)
        if (!drill) return
        const options={...referenceWindow$(f),drill}
        await rest_payroll_report.open_$(options)
        if (!f.lifetime_signal_$.aborted) await control.generate()
    }
    function reset() {
        f.details$.settings$.firstRow?.filter$.items$.clear()
        List$.set_search_text_$("")
        return List$.refresh_$()
    }
    f.use$(Tree$.path$.current_data$)(control.activate)
    f.use$(p.period$,p.variant$,p.enterprise$, p.person$)(()=>void control.generate())
    if (pinned) List$.before_initial_load$=()=>{
        List$.apply_browser_query_settings_$(pinned.settings)
        if (pinned.search) List$.set_search_text_$(pinned.search)
    }
    void control.generate()
    return <Form$ title$={pinned?"Details":"Payroll and settlements"} auto_title$={false}>
        <Filters$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ visible$={!pinned} group$={ui_enum_child_form_items_group.horizontal_if_possible$}>
            <Period$ data_path$={p.period$} title$="Period" empty_caption$="All time"/>
            <EnterpriseFilter$ data_path$={p.enterprise$} title$="Enterprise" />
            <PersonFilter$ data_path$={p.person$} title$="Person" />
        </Filters$>
        <Actions$ auto_fill$={false}>
            <Generate$ visible$={!pinned} command$={formCommand$("Generate",control.generate)}/>
            <Refresh$ command$={formCommand$("Refresh",control.generate)}/>
            <Expand$ visible$={!pinned} command$={formCommand$("Open details",detach)}/>
            <Open$ command$={formCommand$("Open document",open)}/>
            <Print$ command$={printDetails(f,"Payroll and settlements",()=>f.period$,readReport,()=>List$.visible$!==false && !!List$.source_$,()=>Status$.title$)}/>
            <Reset$ command$={formCommand$("Reset filters",reset)}/>
            <PayableVariant$ visible$={!pinned} command$={formCommand$("Payable at date",()=>{f.variant$=rest_report_variant.getRef$(rest_report_variant.payable$.ref$.ref_guid_$)})}/>
            <MonthsVariant$ visible$={!pinned} command$={formCommand$("Payable by accrual period",()=>{f.variant$=rest_report_variant.getRef$(rest_report_variant.months$.ref$.ref_guid_$)})}/>
            <PayrollVariant$ visible$={!pinned} command$={formCommand$("Payroll",()=>{f.variant$=rest_report_variant.getRef$(rest_report_variant.payroll$.ref$.ref_guid_$)})}/>
            <SlipVariant$ visible$={!pinned} command$={formCommand$("Payslip",()=>{f.variant$=rest_report_variant.getRef$(rest_report_variant.slip$.ref$.ref_guid_$)})}/>
            <StaffVariant$ visible$={!pinned} command$={formCommand$("Employee settlements",()=>{f.variant$=rest_report_variant.getRef$(rest_report_variant.staff$.ref$.ref_guid_$)})}/>
            <Movements$ command$={formCommand$("Movements",async()=>{
                if (!(f.period$ instanceof sys_standard_period)) return
                const document=List$.current_data$?.document$
                if (!document || isEmptyRef$(document)) return
                const options={...referenceWindow$(f),document}
                await rest_document_movements.open_$(options)
                if (!f.lifetime_signal_$.aborted) await control.generate()
            })}/>
        </Actions$>
        <Status$/>
        <Panels$ group$={ui_enum_child_form_items_group.horizontal$} horizontal_stretch$ vertical_stretch$>
            <Tree$ visible$={!pinned} data_path$={p.nodes$} initial_tree_view_level$={3} read_only$ vertical_stretch$ horizontal_stretch$
                on_selection$={e=>{e.standard_processing$=false;void detach()}}>
                <NodeCaption$ data_path$={Tree$.rowPath_$.caption$} title$="Group" width$={21}/>
                <NodeOpening$ data_path$={Tree$.rowPath_$.opening$} title$="Opening" width$={10}/>
                <NodeInflow$ data_path$={Tree$.rowPath_$.inflow$} title$="Accrued" width$={10}/>
                <NodeOutflow$ data_path$={Tree$.rowPath_$.outflow$} title$="Paid / deducted" width$={10}/>
                <NodeClosing$ data_path$={Tree$.rowPath_$.closing$} title$="Balance" width$={10}/>
                <NodeHours$ data_path$={Tree$.rowPath_$.hours$} title$="Hours" width$={10}/>

            </Tree$>
            <Right$ horizontal_stretch$ vertical_stretch$>
                <List$ data_path$={p.details$} title$="Details" read_only$ automatic_object_commands$={false}
                    on_selection$={e=>{e.standard_processing$=false;void open()}}
                    row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$} horizontal_stretch$ vertical_stretch$>
                <Source$ data_path$={List$.rowPath_$.source$} title$="Source" width$={14}/>
                <Document$ data_path$={List$.rowPath_$.document$} title$="Document" width$={21}/>
                <Line$ data_path$={List$.rowPath_$.line$} title$="Line" width$={10}/>
                <Moment$ data_path$={List$.rowPath_$.moment$} title$="Date" width$={14}/>
                <Enterprise$ data_path$={List$.rowPath_$.enterprise$} title$="Enterprise" width$={14}/>
                <Department$ data_path$={List$.rowPath_$.department$} title$="Department" width$={14}/>
                <Person$ data_path$={List$.rowPath_$.person$} title$="Person" width$={14}/>
                <Month$ data_path$={List$.rowPath_$.month$} title$="Accrual month" width$={14}/>
                <Accrual$ data_path$={List$.rowPath_$.accrual$} title$="Accrual" width$={14}/>
                <Opening$ data_path$={List$.rowPath_$.opening$} title$="Opening" width$={10}/>
                <Inflow$ data_path$={List$.rowPath_$.inflow$} title$="Accrued" width$={10}/>
                <Outflow$ data_path$={List$.rowPath_$.outflow$} title$="Paid / deducted" width$={10}/>
                <Closing$ data_path$={List$.rowPath_$.closing$} title$="Balance" width$={10}/>
                <Positions$ data_path$={List$.rowPath_$.positions$} title$="Positions at end" width$={14}/>
                <Hours$ data_path$={List$.rowPath_$.hours$} title$="Hours" width$={10}/>
                </List$>
                <Totals$/>
            </Right$>
        </Panels$>
    </Form$>
}
