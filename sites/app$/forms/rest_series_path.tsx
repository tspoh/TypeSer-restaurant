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
import {rest_subsystems, rest_amount, rest_decimal_6, rest_enterprise, rest_partner, rest_report_document, rest_report_node, rest_report_request, rest_report_variant, rest_series, rest_sku, rest_stock_section, rest_uom, rest_warehouse, rest_series_cost, rest_series_stock, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount_unsigned, rest_attachment, rest_attachment_owner, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_department, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_result, rest_report_type, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series_mode, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";
import {printDetails, optionalKey, allTime, interval, reportController, describe, margin, type Drill} from "../../../shared-ui/reports";

// auto code here:
/*<<MD*/
function details$() {
    return {
        ref$: "00000000-0000-0000-0000-0006021fffec",
        custom_query$: true,
        query_language$: q_dynamic_query_language.sql$,
        key_type$: q_dynamic_list_key_type.row_key$,
        key_fields$: [{path$: [1]}, {path$: [2]}, {path$: [3]}],
        fields$: [{field$: {field$: keyNames$.source$ as "source$", title$: "Source", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.document$ as "document$", title$: "Document", value_role$: attr_ref_union, value_type$: rest_report_document}}, {field$: {field$: keyNames$.line$ as "line$", title$: "Line", source_type$: rest_series_stock, source_field$: keyNames$.rn$ as "rn$"}}, {field$: {field$: keyNames$.moment$ as "moment$", title$: "Moment", source_type$: rest_series_stock, source_field$: keyNames$.period$ as "period$"}}, {field$: {field$: keyNames$.enterprise$ as "enterprise$", title$: "Enterprise", source_type$: rest_series_stock}}, {field$: {field$: keyNames$.series$ as "series$", title$: "Series", source_type$: rest_series_stock}}, {field$: {field$: keyNames$.sku$ as "sku$", title$: "Sku", source_type$: rest_series_stock}}, {field$: {field$: keyNames$.warehouse$ as "warehouse$", title$: "Warehouse", source_type$: rest_series_stock}}, {field$: {field$: keyNames$.section$ as "section$", title$: "Section", source_type$: rest_series_stock}}, {field$: {field$: keyNames$.line_key$ as "line_key$", title$: "Line key", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.recipient$ as "recipient$", title$: "Recipient", source_type$: rest_series_stock}}, {field$: {field$: keyNames$.sold$ as "sold$", title$: "Movement qty", source_type$: rest_series_stock, source_field$: keyNames$.quantity$ as "quantity$"}}, {field$: {field$: keyNames$.units$ as "units$", title$: "Units", source_type$: rest_sku, source_field$: keyNames$.uom$ as "uom$"}}, {field$: {field$: keyNames$.cost$ as "cost$", title$: "Series cost", source_type$: rest_series_cost}}, {field$: {field$: keyNames$.evidence$ as "evidence$", title$: "Link", value_role$: attr_scalar, value_type$: sys_string}}],
        settings$: [],
        data_parameters$: [{name$: "enterprise", value_type$: rest_enterprise}, {name$: "since", value_type$: sys_timestamp}, {name$: "until", value_type$: sys_timestamp}, {name$: "variant", value_type$: rest_report_variant}, {name$: "series", value_type$: rest_series}, {name$: "depth", value_type$: sys_integer}, {name$: "node_enterprise", value_type$: rest_enterprise}, {name$: "node_document", value_type$: rest_report_document}, {name$: "node_line", value_type$: sys_integer}],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `SELECT DISTINCT m.source$::sys_string AS source$,
       m.document$::rest_report_document AS document$,
       m.line$::sys_integer AS line$,
       m.moment$::sys_timestamp AS moment$,
       m.enterprise$::rest_enterprise$_ref AS enterprise$,
       m.series$::rest_series$_ref AS series$,
       m.sku$::rest_sku$_ref AS sku$,
       m.warehouse$::rest_warehouse$_ref AS warehouse$,
       m.section$::rest_stock_section$_ref AS section$,
       m.line_key$::sys_string AS line_key$,
       m.recipient$::rest_partner$_ref AS recipient$,
       m.sold$::rest_decimal_6 AS sold$,
       m.units$::rest_uom$_ref AS units$,
       m.cost$::rest_amount AS cost$,
       m.evidence$::sys_string AS evidence$
FROM (
WITH RECURSIVE movements AS MATERIALIZED (
    SELECT m.recorder$ AS document$,m.rn$ AS line$,m.period$ AS moment$,m.enterprise$,m.warehouse$,m.sku$,m.series$,m.recipient$,m.section$,
           m.line_key$,m.is_debit$,m.quantity$ AS sold$,s.uom$ AS units$,
           m.source_document$,m.source_section$,m.source_line$,m.source_series$,
           CASE WHEN m.is_debit$ THEN 'Receipt' ELSE 'Issue' END AS source$,
           m.recorder$::text||'/'||m.rn$::text AS id,
           row_number() OVER(PARTITION BY m.recorder$,m.line_key$,m.series$,m.warehouse$,m.is_debit$ ORDER BY m.rn$) AS part
    FROM rest_series_stock m JOIN rest_sku s ON s.ref$=m.sku$
    WHERE m.active$ AND m.period$<=($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
), costs AS (
    SELECT m.*,row_number() OVER(PARTITION BY m.recorder$,m.line_key$,m.series$,m.warehouse$,m.is_debit$ ORDER BY m.rn$) AS part
    FROM rest_series_cost m WHERE m.active$ AND m.period$<=($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
), conversion AS (
    SELECT h.ref$,c.input_line$,c.input_series$,c.output_line$,c.output_series$,c.input_quantity$,c.input_uom$
    FROM rest_preparation h CROSS JOIN LATERAL unnest(h.conversions$) c WHERE h.posted$
    UNION ALL
    SELECT h.ref$,c.input_line$,c.input_series$,c.output_line$,c.output_series$,c.input_quantity$,c.input_uom$
    FROM rest_disassembly h CROSS JOIN LATERAL unnest(h.conversions$) c WHERE h.posted$
), edges AS (
    SELECT a.id AS src,b.id AS dst,'Allocation' AS evidence
    FROM movements a JOIN movements b ON (a.document$,a.section$,a.line_key$,a.series$)=(b.source_document$,b.source_section$,b.source_line$,b.source_series$)
    WHERE a.id<>b.id AND a.sku$=b.sku$ AND a.enterprise$=b.enterprise$ AND
        ((a.is_debit$ AND NOT b.is_debit$ AND a.warehouse$=b.warehouse$)
        OR (NOT a.is_debit$ AND b.is_debit$ AND EXISTS (SELECT FROM rest_customer_return h WHERE h.ref$=b.document$ AND h.sale$=a.document$)))
    UNION
    SELECT a.id,b.id,'Transfer' FROM rest_transfer h JOIN movements a ON a.document$=h.ref$ AND NOT a.is_debit$
    JOIN movements b ON b.document$=h.ref$ AND b.is_debit$ AND a.line_key$=b.line_key$ AND a.series$=b.series$ AND a.part=b.part
    UNION
    SELECT a.id,b.id,'Conversion' FROM conversion c
    JOIN movements a ON a.document$=c.ref$ AND NOT a.is_debit$ AND a.line_key$=c.input_line$ AND a.series$=c.input_series$
    JOIN movements b ON b.document$=c.ref$ AND b.is_debit$ AND b.line_key$=c.output_line$ AND b.series$=c.output_series$
), directed AS (
    SELECT CASE WHEN v.predefined_name$='uses$' THEN src ELSE dst END AS prev,
           CASE WHEN v.predefined_name$='uses$' THEN dst ELSE src END AS next_id,evidence
    FROM edges JOIN rest_report_variant v ON v.ref$=($2->>'variant')::uuid
), walk AS (
    SELECT m.id,ARRAY[m.id] AS route,'Selected series' AS evidence
    FROM movements m JOIN rest_report_variant v ON v.ref$=($2->>'variant')::uuid
    WHERE m.series$=($2->>'series')::uuid AND m.moment$>=($2->>'since')::timestamp
      AND NOT EXISTS(SELECT FROM directed d JOIN movements z ON z.id=d.prev
                     WHERE d.next_id=m.id AND z.series$=m.series$ AND z.moment$>=($2->>'since')::timestamp)
    UNION ALL
    SELECT d.next_id,w.route||d.next_id,d.evidence FROM walk w JOIN directed d ON d.prev=w.id
    WHERE NOT d.next_id=ANY(w.route)
)
SELECT m.document$,m.line$,m.moment$,m.enterprise$,m.sku$,m.warehouse$,m.series$,m.section$,m.line_key$::text,m.recipient$,m.units$,m.sold$,
       c.cost$,m.source$,w.route,w.evidence AS evidence$,cardinality(w.route) AS depth$,m.id
FROM walk w JOIN movements m USING(id)
LEFT JOIN costs c ON c.recorder$=m.document$ AND c.line_key$=m.line_key$ AND c.series$=m.series$
    AND c.warehouse$=m.warehouse$ AND c.is_debit$=m.is_debit$ AND c.part=m.part AND c.allocated_quantity$=m.sold$
) m
WHERE ($2->>'depth')::int>0 AND m.enterprise$=($2->>'node_enterprise')::uuid
  AND (($2->>'node_document')||'/'||($2->>'node_line'))=ANY(m.route)`
        }:undefined,
    } as const
}

export type Form = typeof rest_series_path
export class rest_series_path extends md_form {
    declare period$: unknown
    declare enterprise$: Ref<rest_enterprise>
    declare series$: Ref<rest_series>
    declare variant$: Ref<rest_report_variant>
    declare nodes$: attr_tree_wrapper<rest_report_node>
    declare details$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof details$>>>
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({route_path$: "series-path", include_in_interface$: sys_include_in_interface.yes$, sub_system$: rest_subsystems.inventory_reports$, code$: 543, description$: "Series trace"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({period$: {role: attr_unknown, type: null, code$: 1, description$: "Period"}, enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"}, series$: {role: attr_ref, type: rest_series, code$: 3, description$: "Series"}, variant$: {role: attr_ref, type: rest_report_variant, code$: 4, description$: "Variant"}, nodes$: {role: attr_tree, type: rest_report_node, code$: 5, description$: "Nodes"}, details$: {role: attr_dynamic_view, type: details$, code$: 6, description$: "Details"}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

export interface rest_series_path {
    parameters$: Sys_ui_form_parameters & {enterprise?: Ref<rest_enterprise>, period?: sys_standard_period, drill?: Drill, series?: Ref<rest_series>}
}

function FormJSX(f:FForm<Form>) {
    const {Form$,path_$:p,createMaterializedItems_$:items}=f
    const {Filters$, Panels$, Right$}=items(sys_ui_f_group_usual)
    const {Period$}=items(sys_ui_f_field_period)
    const {EnterpriseFilter$, SeriesFilter$}=items(sys_ui_f_field_input)
    const {Actions$}=items(sys_ui_f_group_command_bar)
    const {Generate$, Movements$, Print$, Refresh$, Expand$, Open$, Reset$, OriginsVariant$, UsesVariant$}=items(sys_ui_f_button)
    const {Status$, Totals$}=items(Decoration)
    const {Tree$}=items(sys_ui_f_tree_view<typeof f.nodes$>)
    const {List$}=items(sys_ui_f_dynamic_view<typeof f.details$>)
    const {Source$, Document$, Line$, Moment$, Enterprise$, Series$, Sku$, Warehouse$, Section$, LineKey$, Recipient$, Sold$, Units$, Cost$, Evidence$}=items(sys_ui_f_field)
    const {NodeCaption$, NodeDocument$, NodeSold$, NodeUnits$, NodeCost$, Margin$}=items(sys_ui_f_field)
    const pinned=f.parameters$.drill
    f.period$=pinned?.period ?? f.parameters$.period ?? allTime()
    f.enterprise$=pinned?.request.enterprise$ ?? f.parameters$.enterprise ?? f.enterprise$
    f.variant$=pinned?.request.variant$ ?? rest_report_variant.getRef$(rest_report_variant.origins$.ref$.ref_guid_$)
    f.series$ = pinned?.request.series$ ?? f.parameters$.series ?? f.series$
    const request=()=>rest_report_request.adjust_value$({...interval(f.period$),enterprise$:f.enterprise$,variant$:f.variant$,series$: f.series$})
    const control=reportController(f,Tree$,List$,Status$,Totals$,request,(node,q)=>{
        f.details$.set_parameter$("enterprise",q.enterprise$)
        f.details$.set_parameter$("since",q.since$)
        f.details$.set_parameter$("until",q.until$)
        f.details$.set_parameter$("variant",q.variant$)
        f.details$.set_parameter$("series",q.series$)
        f.details$.set_parameter$("node_enterprise",node.enterprise$)
        optionalKey(f.details$,"node_document",node.document$)
        f.details$.set_parameter$("node_line",node.line$)
    },Right$,pinned)
    f.details$.set_parameter$("depth",0)
    const readReport=List$.bind_report_$(()=>[],result=>{
        Totals$.title$=describe(result,[],false)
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
        await rest_series_path.open_$(options)
        if (!f.lifetime_signal_$.aborted) await control.generate()
    }
    function reset() {
        f.details$.settings$.firstRow?.filter$.items$.clear()
        List$.set_search_text_$("")
        return List$.refresh_$()
    }
    f.use$(Tree$.path$.current_data$)(control.activate)
    f.use$(p.period$,p.variant$,p.enterprise$, p.series$)(()=>void control.generate())
    if (pinned) List$.before_initial_load$=()=>{
        List$.apply_browser_query_settings_$(pinned.settings)
        if (pinned.search) List$.set_search_text_$(pinned.search)
    }
    void control.generate()
    return <Form$ title$={pinned?"Details":"Series trace"} auto_title$={false}>
        <Filters$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ visible$={!pinned} group$={ui_enum_child_form_items_group.horizontal_if_possible$}>
            <Period$ data_path$={p.period$} title$="Period" empty_caption$="All time"/>
            <EnterpriseFilter$ data_path$={p.enterprise$} title$="Enterprise" />
            <SeriesFilter$ data_path$={p.series$} title$="Series" />
        </Filters$>
        <Actions$ auto_fill$={false}>
            <Generate$ visible$={!pinned} command$={formCommand$("Generate",control.generate)}/>
            <Refresh$ command$={formCommand$("Refresh",control.generate)}/>
            <Expand$ visible$={!pinned} command$={formCommand$("Open details",detach)}/>
            <Open$ command$={formCommand$("Open document",open)}/>
            <Print$ command$={printDetails(f,"Series trace",()=>f.period$,readReport,()=>List$.visible$!==false && !!List$.source_$,()=>Status$.title$)}/>
            <Reset$ command$={formCommand$("Reset filters",reset)}/>
            <OriginsVariant$ visible$={!pinned} command$={formCommand$("Series origins",()=>{f.variant$=rest_report_variant.getRef$(rest_report_variant.origins$.ref$.ref_guid_$)})}/>
            <UsesVariant$ visible$={!pinned} command$={formCommand$("Series usage",()=>{f.variant$=rest_report_variant.getRef$(rest_report_variant.uses$.ref$.ref_guid_$)})}/>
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
                <NodeDocument$ data_path$={Tree$.rowPath_$.document$} title$="Document" width$={21}/>
                <NodeSold$ data_path$={Tree$.rowPath_$.sold$} title$="Movement qty" width$={10}/>
                <NodeUnits$ data_path$={Tree$.rowPath_$.units$} title$="Units" width$={14}/>
                <NodeCost$ data_path$={Tree$.rowPath_$.cost$} title$="Series cost" width$={10}/>

            </Tree$>
            <Right$ horizontal_stretch$ vertical_stretch$>
                <List$ data_path$={p.details$} title$="Details" read_only$ automatic_object_commands$={false}
                    on_selection$={e=>{e.standard_processing$=false;void open()}}
                    row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$} horizontal_stretch$ vertical_stretch$>
                <Source$ data_path$={List$.rowPath_$.source$} title$="Source" width$={14}/>
                <Document$ data_path$={List$.rowPath_$.document$} title$="Document" width$={21}/>
                <Line$ data_path$={List$.rowPath_$.line$} title$="Line" width$={10}/>
                <Moment$ data_path$={List$.rowPath_$.moment$} title$="Moment" width$={14}/>
                <Enterprise$ data_path$={List$.rowPath_$.enterprise$} title$="Enterprise" width$={14}/>
                <Series$ data_path$={List$.rowPath_$.series$} title$="Series" width$={14}/>
                <Sku$ data_path$={List$.rowPath_$.sku$} title$="SKU" width$={14}/>
                <Warehouse$ data_path$={List$.rowPath_$.warehouse$} title$="Warehouse" width$={14}/>
                <Section$ data_path$={List$.rowPath_$.section$} title$="Section" width$={14}/>
                <LineKey$ data_path$={List$.rowPath_$.line_key$} title$="Line key" width$={14}/>
                <Recipient$ data_path$={List$.rowPath_$.recipient$} title$="Recipient" width$={14}/>
                <Sold$ data_path$={List$.rowPath_$.sold$} title$="Movement qty" width$={10}/>
                <Units$ data_path$={List$.rowPath_$.units$} title$="Units" width$={14}/>
                <Cost$ data_path$={List$.rowPath_$.cost$} title$="Series cost" width$={10}/>
                <Evidence$ data_path$={List$.rowPath_$.evidence$} title$="Link" width$={14}/>
                </List$>
                <Totals$/>
            </Right$>
        </Panels$>
    </Form$>
}
