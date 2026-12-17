import {sys_standard_period} from "src/platform/ui/field/field-period/standard-period";
import {rest_document_movements} from "./rest_document_movements";
import {rest_stock_statement} from "./rest_stock_statement";
import {rest_payment_sales_report} from "./rest_payment_sales_report";
import {rest_employee_sales_report} from "./rest_employee_sales_report";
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
import {rest_subsystems, rest_amount, rest_decimal_6, rest_department, rest_enterprise, rest_report_document, rest_report_node, rest_report_request, rest_report_variant, rest_sku, rest_uom, trigger, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount_unsigned, rest_attachment, rest_attachment_owner, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_result, rest_report_type, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_stock_section, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_warehouse, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods} from "../md";
import {printDetails, allTime, interval, reportController, describe, margin, type Drill} from "../../../shared-ui/reports";
import {describeReportCoverage, findUncostedTarget, formatCostedCell} from "../../../shared-ui/trace";
import {callCustomTrigger$} from "src/platform/runtime/custom-trigger-runtime";
import {operationResponseError$} from "src/platform/runtime/operation-messages";

// auto code here:
/*<<MD*/
function details$() {
    return {
        ref$: "00000000-0000-0000-0000-00060207ffec",
        custom_query$: true,
        query_language$: q_dynamic_query_language.sql$,
        key_type$: q_dynamic_list_key_type.row_key$,
        key_fields$: [{path$: [1]}, {path$: [2]}, {path$: [3]}],
        fields$: [{field$: {field$: keyNames$.source$ as "source$", title$: "Source", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.document$ as "document$", title$: "Document", value_role$: attr_ref_union, value_type$: rest_report_document}}, {field$: {field$: keyNames$.line$ as "line$", title$: "Line", value_role$: attr_scalar, value_type$: sys_integer}}, {field$: {field$: keyNames$.moment$ as "moment$", title$: "Date", value_role$: attr_scalar, value_type$: sys_timestamp}}, {field$: {field$: keyNames$.enterprise$ as "enterprise$", title$: "Enterprise", value_role$: attr_ref, value_type$: rest_enterprise}}, {field$: {field$: keyNames$.department$ as "department$", title$: "Department", value_role$: attr_ref, value_type$: rest_department}}, {field$: {field$: keyNames$.sku$ as "sku$", title$: "SKU", value_role$: attr_ref, value_type$: rest_sku}}, {field$: {field$: keyNames$.units$ as "units$", title$: "Units", source_type$: rest_sku, source_field$: keyNames$.uom$ as "uom$"}}, {field$: {field$: keyNames$.modified_dish$ as "modified_dish$", title$: "Modified dish", value_role$: attr_ref, value_type$: rest_sku}}, {field$: {field$: keyNames$.sold$ as "sold$", title$: "Net sold", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.produced$ as "produced$", title$: "Produced", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.loss$ as "loss$", title$: "Loss", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.revenue$ as "revenue$", title$: "Revenue", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.cost$ as "cost$", title$: "Cost", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.profit$ as "profit$", title$: "Gross profit", value_role$: attr_scalar, value_type$: rest_amount}}],
        settings$: [],
        data_parameters$: [{name$: "enterprise", value_type$: rest_enterprise}, {name$: "since", value_type$: sys_timestamp}, {name$: "until", value_type$: sys_timestamp}, {name$: "variant", value_type$: rest_report_variant}, {name$: "sku", value_type$: rest_sku}, {name$: "depth", value_type$: sys_integer}, {name$: "node_enterprise", value_type$: rest_enterprise}, {name$: "node_department", value_type$: rest_department}, {name$: "node_sku", value_type$: rest_sku}, {name$: "node_source", value_type$: sys_string}],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `SELECT m.source$::sys_string AS source$,
       m.document$::rest_report_document AS document$,
       m.line$::sys_integer AS line$,
       m.moment$::sys_timestamp AS moment$,
       m.enterprise$::rest_enterprise$_ref AS enterprise$,
       m.department$::rest_department$_ref AS department$,
       m.sku$::rest_sku$_ref AS sku$,
       m.units$::rest_uom$_ref AS units$,
       m.modified_dish$::rest_sku$_ref AS modified_dish$,
       m.sold$::rest_decimal_6 AS sold$,
       m.produced$::rest_decimal_6 AS produced$,
       m.loss$::rest_decimal_6 AS loss$,
       m.revenue$::rest_amount AS revenue$,
       m.cost$::rest_amount AS cost$,
       m.profit$::rest_amount AS profit$
FROM (
WITH sales AS (
        SELECT CASE WHEN r.ref$ IS NULL THEN 'Sales'
                    WHEN m.quantity$ > 0 THEN 'Return loss' ELSE 'Return' END AS source$,
               m.recorder$, m.rn$, m.period$, m.enterprise$, m.department$, m.sku$, m.modified_dish$,
               CASE WHEN r.ref$ IS NOT NULL AND m.quantity$ > 0 THEN 0 ELSE m.quantity$ END AS sold$,
               0 AS produced$, CASE WHEN r.ref$ IS NOT NULL AND m.quantity$ > 0 THEN m.quantity$ ELSE 0 END AS loss$,
               m.amount$, m.cost$
        FROM rest_sales m
        LEFT JOIN rest_customer_return r ON r.ref$=m.recorder$
        WHERE m.active$ AND (r.ref$ IS NOT NULL OR EXISTS (SELECT FROM rest_sale s WHERE s.ref$=m.recorder$)
            OR EXISTS (SELECT FROM rest_shift h WHERE h.ref$=m.recorder$))
        UNION ALL
        SELECT 'Production', m.recorder$, m.rn$, m.period$, m.enterprise$, m.department$, m.sku$, m.modified_dish$,
               0, m.quantity$, 0, 0, m.cost$
        FROM rest_sales_cost m JOIN rest_output h ON h.ref$=m.recorder$
        WHERE m.active$
    )
    SELECT m.source$,m.recorder$ AS document$,m.rn$::integer AS line$,m.period$ AS moment$,m.enterprise$,m.department$,m.sku$,s.uom$ AS units$,m.modified_dish$,
           m.sold$,m.produced$,m.loss$,m.amount$ AS revenue$,m.cost$,m.amount$-m.cost$ AS profit$
    FROM sales m JOIN rest_sku s ON s.ref$=m.sku$
    WHERE m.period$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
      AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
      AND ((CASE WHEN ($2->>'sku')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'sku')::uuid END) IS NULL OR m.sku$=(CASE WHEN ($2->>'sku')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'sku')::uuid END))
) m
WHERE ($2->>'depth')::int BETWEEN 1 AND 4
  AND (($2->>'depth')::int < 1 OR (CASE WHEN m.enterprise$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.enterprise$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_enterprise')::uuid END))
  AND (($2->>'depth')::int < 2 OR (CASE WHEN m.department$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.department$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_department')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_department')::uuid END))
  AND (($2->>'depth')::int < 3 OR (CASE WHEN m.sku$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.sku$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_sku')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_sku')::uuid END))
  AND (($2->>'depth')::int < 4 OR m.source$ IS NOT DISTINCT FROM ($2->>'node_source'))`
        }:undefined,
    } as const
}

export type Form = typeof rest_sales_profit
export class rest_sales_profit extends md_form {
    declare period$: unknown
    declare enterprise$: Ref<rest_enterprise>
    declare sku$: Ref<rest_sku>
    declare variant$: Ref<rest_report_variant>
    declare nodes$: attr_tree_wrapper<rest_report_node>
    declare details$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof details$>>>
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({route_path$: "sales-profit", include_in_interface$: sys_include_in_interface.yes$, sub_system$: rest_subsystems.sales_reports$, code$: 519, description$: "Sales and gross profit"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({period$: {role: attr_unknown, type: null, code$: 1, description$: "Period"}, enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"}, sku$: {role: attr_ref, type: rest_sku, code$: 3, description$: "Sku"}, variant$: {role: attr_ref, type: rest_report_variant, code$: 4, description$: "Variant"}, nodes$: {role: attr_tree, type: rest_report_node, code$: 5, description$: "Nodes"}, details$: {role: attr_dynamic_view, type: details$, code$: 6, description$: "Details"}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

export interface rest_sales_profit {
    parameters$: Sys_ui_form_parameters & {enterprise?: Ref<rest_enterprise>, period?: sys_standard_period, drill?: Drill, sku?: Ref<rest_sku>}
}

function FormJSX(f:FForm<Form>) {
    const {Form$,path_$:p,createMaterializedItems_$:items}=f
    const {Filters$, Panels$, Right$}=items(sys_ui_f_group_usual)
    const {Period$}=items(sys_ui_f_field_period)
    const {EnterpriseFilter$, SkuFilter$}=items(sys_ui_f_field_input)
    const {Actions$}=items(sys_ui_f_group_command_bar)
    const {Generate$, Movements$, Stock$, Payments$, Employees$, Print$, Refresh$, Expand$, Open$, OpenUncosted$, Reset$, }=items(sys_ui_f_button)
    const {Status$, Coverage$, Totals$}=items(Decoration)
    const {Tree$}=items(sys_ui_f_tree_view<typeof f.nodes$>)
    const {List$}=items(sys_ui_f_dynamic_view<typeof f.details$>)
    const {Source$, Document$, Line$, Moment$, Enterprise$, Department$, Sku$, Units$, ModifiedDish$, Sold$, Produced$, Loss$, Revenue$, Cost$, Profit$}=items(sys_ui_f_field)
    const {NodeCaption$, NodeRevenue$, NodeCost$, NodeProfit$, NodeSold$, NodeProduced$, NodeLoss$, NodeCosted$, NodeUnits$, Margin$}=items(sys_ui_f_field)
    const pinned=f.parameters$.drill
    f.period$=pinned?.period ?? f.parameters$.period ?? allTime()
    f.enterprise$=pinned?.request.enterprise$ ?? f.parameters$.enterprise ?? f.enterprise$
    f.variant$=pinned?.request.variant$ ?? rest_report_variant.getRef$(rest_report_variant.profit$.ref$.ref_guid_$)
    f.sku$ = pinned?.request.sku$ ?? f.parameters$.sku ?? f.sku$
    const request=()=>rest_report_request.adjust_value$({...interval(f.period$),enterprise$:f.enterprise$,variant$:f.variant$,sku$: f.sku$})
    const control=reportController(f,Tree$,List$,Status$,Totals$,request,(node,q)=>{
        f.details$.set_parameter$("enterprise",q.enterprise$)
        f.details$.set_parameter$("since",q.since$)
        f.details$.set_parameter$("until",q.until$)
        f.details$.set_parameter$("variant",q.variant$)
        f.details$.set_parameter$("sku",q.sku$)
        f.details$.set_parameter$("node_enterprise",node.enterprise$)
        f.details$.set_parameter$("node_department",node.department$)
        f.details$.set_parameter$("node_sku",node.sku$)
        f.details$.set_parameter$("node_source",node.source$)
    },Right$,pinned)
    f.details$.set_parameter$("depth",0)
    const readReport=List$.bind_report_$(()=>[List$.rowPath_$.revenue$, List$.rowPath_$.cost$, List$.rowPath_$.profit$],result=>{
        Totals$.title$=describe(result,["Revenue", "Cost", "Gross profit"],true)
    })
    async function open() {
        const document=List$.current_data$?.document$
        if (!document || isEmptyRef$(document)) return
        await openReferenceObject$(f,document.ref_guid_$)
        if (!f.lifetime_signal_$.aborted) await control.generate()
    }
    function updateCoverage() {
        const info=describeReportCoverage(Tree$.current_data$)
        Coverage$.title$=info.title
        Coverage$.visible$=info.visible
        OpenUncosted$.visible$=info.canOpenUncosted
    }
    async function openUncosted() {
        const node=Tree$.current_data$
        if (node?.sale_document$ && !isEmptyRef$(node.sale_document$)) {
            await openReferenceObject$(f,node.sale_document$.ref_guid_$)
            if (!f.lifetime_signal_$.aborted) await control.generate()
            return
        }
        const q=rest_report_request.adjust_value$({...interval(f.period$),
            enterprise$:node && !isEmptyRef$(node.enterprise$) ? node.enterprise$ : f.enterprise$,
            sku$:node && !isEmptyRef$(node.sku$) ? node.sku$ : f.sku$,
            variant$:rest_report_variant.cost_trace$.ref$})
        const res=await callCustomTrigger$(trigger.rest_report$,q)
        if (f.lifetime_signal_$.aborted) return
        if (!res.ok) throw operationResponseError$({msg:res.msg},"Could not load uncosted sales.")
        const target=findUncostedTarget(res.data.nodes$.iterate(),node)
        const doc=target?.document$
        if (!doc || isEmptyRef$(doc)) {
            Status$.title$="No uncosted sales in the selected scope."
            return
        }
        await openReferenceObject$(f,doc.ref_guid_$)
        if (!f.lifetime_signal_$.aborted) await control.generate()
    }
    async function detach() {
        const drill=control.drill(f.period$)
        if (!drill) return
        const options={...referenceWindow$(f),drill}
        await rest_sales_profit.open_$(options)
        if (!f.lifetime_signal_$.aborted) await control.generate()
    }
    function reset() {
        f.details$.settings$.firstRow?.filter$.items$.clear()
        List$.set_search_text_$("")
        return List$.refresh_$()
    }
    f.use$(Tree$.path$.current_data$)(()=>{control.activate();updateCoverage()})
    f.use$(p.period$,p.variant$,p.enterprise$, p.sku$)(()=>void control.generate())
    if (pinned) List$.before_initial_load$=()=>{
        List$.apply_browser_query_settings_$(pinned.settings)
        if (pinned.search) List$.set_search_text_$(pinned.search)
    }
    void control.generate()
    return <Form$ title$={pinned?"Details":"Sales and gross profit"} auto_title$={false}>
        <Filters$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ visible$={!pinned} group$={ui_enum_child_form_items_group.horizontal_if_possible$}>
            <Period$ data_path$={p.period$} title$="Period" empty_caption$="All time"/>
            <EnterpriseFilter$ data_path$={p.enterprise$} title$="Enterprise" />
            <SkuFilter$ data_path$={p.sku$} title$="SKU" />
        </Filters$>
        <Actions$ auto_fill$={false}>
            <Generate$ visible$={!pinned} command$={formCommand$("Generate",control.generate)}/>
            <Refresh$ command$={formCommand$("Refresh",control.generate)}/>
            <Expand$ visible$={!pinned} command$={formCommand$("Open details",detach)}/>
            <Open$ command$={formCommand$("Open document",open)}/>
            <OpenUncosted$ visible$={false} command$={formCommand$("Open uncosted",openUncosted)}/>
            <Print$ command$={printDetails(f,"Sales and gross profit",()=>f.period$,readReport,()=>List$.visible$!==false && !!List$.source_$,()=>Status$.title$)}/>
            <Reset$ command$={formCommand$("Reset filters",reset)}/>

            <Employees$ command$={formCommand$("By employee",async()=>{
                if (!(f.period$ instanceof sys_standard_period)) return
                const options={...referenceWindow$(f),period:f.period$,enterprise:f.enterprise$}
                await rest_employee_sales_report.open_$(options)
                if (!f.lifetime_signal_$.aborted) await control.generate()
            })}/>
            <Payments$ command$={formCommand$("By payment",async()=>{
                if (!(f.period$ instanceof sys_standard_period)) return
                const options={...referenceWindow$(f),period:f.period$,enterprise:f.enterprise$}
                await rest_payment_sales_report.open_$(options)
                if (!f.lifetime_signal_$.aborted) await control.generate()
            })}/>
            <Stock$ command$={formCommand$("Stock",async()=>{
                if (!(f.period$ instanceof sys_standard_period)) return
                const row=List$.current_data$
                if (!row) return
                const options={...referenceWindow$(f),period:f.period$,enterprise:row.enterprise$,sku:row.sku$}
                await rest_stock_statement.open_$(options)
                if (!f.lifetime_signal_$.aborted) await control.generate()
            })}/>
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
        <Coverage$ visible$={false}/>
        <Panels$ group$={ui_enum_child_form_items_group.horizontal$} horizontal_stretch$ vertical_stretch$>
            <Tree$ visible$={!pinned} data_path$={p.nodes$} initial_tree_view_level$={3} read_only$ vertical_stretch$ horizontal_stretch$
                on_selection$={e=>{e.standard_processing$=false;void detach()}}>
                <NodeCaption$ data_path$={Tree$.rowPath_$.caption$} title$="Sales" width$={21}/>
                <NodeRevenue$ data_path$={Tree$.rowPath_$.revenue$} title$="Revenue" width$={10}/>
                <NodeCost$ data_path$={Tree$.rowPath_$.cost$} title$="Cost" width$={10}/>
                <NodeProfit$ data_path$={Tree$.rowPath_$.profit$} title$="Gross profit" width$={10}/>
                <NodeSold$ data_path$={Tree$.rowPath_$.sold$} title$="Net sold" width$={10}/>
                <NodeProduced$ data_path$={Tree$.rowPath_$.produced$} title$="Produced" width$={10}/>
                <NodeLoss$ data_path$={Tree$.rowPath_$.loss$} title$="Loss" width$={10}/>
                <NodeCosted$ data_path$={Tree$.rowPath_$.required$} title$="Costed" width$={14} custom_table_cell$={(use,r)=>{const [required$,costed$,linked_required$,linked_costed$,open_qty$,cross_period_costed$,other_dept_costed$,unallocated_cost$,shared_costed$,shared_open_qty$]=use(r.required$,r.costed$,r.linked_required$,r.linked_costed$,r.open_qty$,r.cross_period_costed$,r.other_dept_costed$,r.unallocated_cost$,r.shared_costed$,r.shared_open_qty$);return formatCostedCell({required$,costed$,linked_required$,linked_costed$,open_qty$,cross_period_costed$,other_dept_costed$,unallocated_cost$,shared_costed$,shared_open_qty$})}}/>
                <NodeUnits$ data_path$={Tree$.rowPath_$.units$} title$="Units" width$={14}/>
                <Margin$ data_path$={Tree$.rowPath_$.depth$} title$="Margin" width$={9} custom_table_cell$={(use,r)=>{const [profit,revenue]=use(r.profit$,r.revenue$);return margin(profit,revenue)}}/>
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
                <Sku$ data_path$={List$.rowPath_$.sku$} title$="SKU" width$={14}/>
                <Units$ data_path$={List$.rowPath_$.units$} title$="Units" width$={14}/>
                <ModifiedDish$ data_path$={List$.rowPath_$.modified_dish$} title$="Modified dish" width$={14}/>
                <Sold$ data_path$={List$.rowPath_$.sold$} title$="Net sold" width$={10}/>
                <Produced$ data_path$={List$.rowPath_$.produced$} title$="Produced" width$={10}/>
                <Loss$ data_path$={List$.rowPath_$.loss$} title$="Loss" width$={10}/>
                <Revenue$ data_path$={List$.rowPath_$.revenue$} title$="Revenue" width$={10}/>
                <Cost$ data_path$={List$.rowPath_$.cost$} title$="Cost" width$={10}/>
                <Profit$ data_path$={List$.rowPath_$.profit$} title$="Gross profit" width$={10}/>
                </List$>
                <Totals$/>
            </Right$>
        </Panels$>
    </Form$>
}
