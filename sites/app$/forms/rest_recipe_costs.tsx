import {sys_standard_period, sys_standard_period_variant} from "src/platform/ui/field/field-period/standard-period";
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
import {rest_subsystems, rest_decimal_6, rest_enterprise, rest_recipe, rest_report_document, rest_report_node, rest_report_request, rest_report_variant, rest_sku, rest_uom, rest_warehouse, rest_active_recipe, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_attachment, rest_attachment_owner, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_department, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe$ingredients, rest_report_content, rest_report_result, rest_report_type, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_stock_section, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";
import {printDetails, interval, reportController, describe, margin, type Drill} from "../../../shared-ui/reports";

// auto code here:
/*<<MD*/
function details$() {
    return {
        ref$: "00000000-0000-0000-0000-0007021cffec",
        custom_query$: true,
        query_language$: q_dynamic_query_language.sql$,
        key_type$: q_dynamic_list_key_type.row_key$,
        key_fields$: [{path$: [1]}, {path$: [2]}, {path$: [3]}, {path$: [4]}],
        fields$: [{field$: {field$: keyNames$.source$ as "source$", title$: "Source", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.document$ as "document$", title$: "Document", value_role$: attr_ref_union, value_type$: rest_report_document}}, {field$: {field$: keyNames$.line$ as "line$", title$: "Line", value_role$: attr_scalar, value_type$: sys_integer}}, {field$: {field$: keyNames$.moment$ as "moment$", title$: "As of", value_role$: attr_scalar, value_type$: sys_timestamp}}, {field$: {field$: keyNames$.enterprise$ as "enterprise$", title$: "Enterprise", source_type$: rest_enterprise, source_field$: keyNames$.ref$ as "ref$"}}, {field$: {field$: keyNames$.sku$ as "sku$", title$: "Sku", source_type$: rest_active_recipe}}, {field$: {field$: keyNames$.ingredient$ as "ingredient$", title$: "Ingredient", value_role$: attr_ref, value_type$: rest_sku}}, {field$: {field$: keyNames$.units$ as "units$", title$: "Units", value_role$: attr_ref, value_type$: rest_uom}}, {field$: {field$: keyNames$.sold$ as "sold$", title$: "Ingredient qty", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.yield_qty$ as "yield_qty$", title$: "Recipe output", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.status$ as "status$", title$: "Status", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.average$ as "average$", title$: "List / base unit", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.cost$ as "cost$", title$: "List / output", value_role$: attr_scalar, value_type$: rest_decimal_6}}],
        settings$: [],
        data_parameters$: [{name$: "enterprise", value_type$: rest_enterprise}, {name$: "since", value_type$: sys_timestamp}, {name$: "until", value_type$: sys_timestamp}, {name$: "variant", value_type$: rest_report_variant}, {name$: "sku", value_type$: rest_sku}, {name$: "warehouse", value_type$: rest_warehouse}, {name$: "depth", value_type$: sys_integer}, {name$: "node_enterprise", value_type$: rest_enterprise}, {name$: "node_sku", value_type$: rest_sku}, {name$: "node_month", value_type$: sys_timestamp}, {name$: "node_recipe", value_type$: rest_recipe}, {name$: "node_ingredient", value_type$: rest_sku}],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `SELECT m.source$::sys_string AS source$,
       m.document$::rest_report_document AS document$,
       m.line$::sys_integer AS line$,
       m.moment$::sys_timestamp AS moment$,
       m.enterprise$::rest_enterprise$_ref AS enterprise$,
       m.sku$::rest_sku$_ref AS sku$,
       m.ingredient$::rest_sku$_ref AS ingredient$,
       m.units$::rest_uom$_ref AS units$,
       m.sold$::rest_decimal_6 AS sold$,
       m.yield_qty$::rest_decimal_6 AS yield_qty$,
       m.status$::sys_string AS status$,
       m.average$::rest_decimal_6 AS average$,
       m.cost$::rest_decimal_6 AS cost$
FROM (
    WITH marks AS (SELECT DISTINCT d FROM (VALUES (($2->>'since')::timestamp),(($2->>'until')::timestamp)) x(d)),
    versions AS (
        SELECT DISTINCT ON (d,m.sku$) d,m.sku$,m.recipe$
        FROM marks JOIN rest_active_recipe m ON m.period$<=d AND m.active$ WHERE ((CASE WHEN ($2->>'sku')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'sku')::uuid END) IS NULL OR m.sku$=(CASE WHEN ($2->>'sku')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'sku')::uuid END))
        ORDER BY d,m.sku$,m.period$ DESC,m.recorder$ DESC
    )
    SELECT 'Estimated' AS source$,r.ref$ AS document$,g.ordinality AS line$,v.d AS moment$,e.ref$ AS enterprise$,v.sku$,
           v.d AS month$,r.ref$ AS recipe$,g.sku$ AS ingredient$,g.uom$ AS units$,g.quantity$ AS sold$,r.input_norm$ AS yield_qty$,
           CASE WHEN b.price IS NULL THEN 'No compatible list price' ELSE 'Latest supplier price' END AS status$,
           b.price AS average$,
           g.quantity$*u.factor$/nullif(base.factor$,0)*b.price/nullif(r.input_norm$,0) AS cost$
    FROM versions v JOIN rest_recipe r ON r.ref$=v.recipe$
    CROSS JOIN LATERAL unnest(r.ingredients$) WITH ORDINALITY g
    JOIN rest_sku s ON s.ref$=g.sku$ JOIN rest_uom base ON base.ref$=s.uom$ JOIN rest_uom u ON u.ref$=g.uom$
    JOIN rest_enterprise e ON e.ref$=($2->>'enterprise')::uuid
    LEFT JOIN LATERAL (
        SELECT x.gross_price$ AS price
        FROM rest_supplier_price x LEFT JOIN rest_partner_sku ps ON ps.ref$=x.supplier_sku$
        WHERE x.active$ AND x.period$<=v.d AND x.supplier_unit$=s.uom$
          AND (x.supplier_sku$=s.ref$ OR ps.sku$=s.ref$)
        ORDER BY x.period$ DESC,x.recorder$ DESC,x.rn$ DESC LIMIT 1
    ) b ON true
) m
WHERE ($2->>'depth')::int BETWEEN 1 AND 5
  AND (($2->>'depth')::int < 1 OR (CASE WHEN m.enterprise$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.enterprise$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_enterprise')::uuid END))
  AND (($2->>'depth')::int < 2 OR (CASE WHEN m.sku$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.sku$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_sku')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_sku')::uuid END))
  AND (($2->>'depth')::int < 3 OR m.month$ IS NOT DISTINCT FROM ($2->>'node_month')::timestamp)
  AND (($2->>'depth')::int < 4 OR (CASE WHEN m.recipe$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.recipe$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_recipe')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_recipe')::uuid END))
  AND (($2->>'depth')::int < 5 OR (CASE WHEN m.ingredient$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.ingredient$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_ingredient')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_ingredient')::uuid END))`
        }:undefined,
    } as const
}

export type Form = typeof rest_recipe_costs
export class rest_recipe_costs extends md_form {
    declare period$: unknown
    declare enterprise$: Ref<rest_enterprise>
    declare sku$: Ref<rest_sku>
    declare warehouse$: Ref<rest_warehouse>
    declare variant$: Ref<rest_report_variant>
    declare nodes$: attr_tree_wrapper<rest_report_node>
    declare details$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof details$>>>
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({route_path$: "recipe-costs", include_in_interface$: sys_include_in_interface.yes$, sub_system$: rest_subsystems.production_reports$, code$: 540, description$: "Recipe estimates · shared stock and supplier prices"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({period$: {role: attr_unknown, type: null, code$: 1, description$: "Period"}, enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"}, sku$: {role: attr_ref, type: rest_sku, code$: 3, description$: "Sku"}, warehouse$: {role: attr_ref, type: rest_warehouse, code$: 4, description$: "Warehouse"}, variant$: {role: attr_ref, type: rest_report_variant, code$: 5, description$: "Variant"}, nodes$: {role: attr_tree, type: rest_report_node, code$: 6, description$: "Nodes"}, details$: {role: attr_dynamic_view, type: details$, code$: 7, description$: "Details"}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

export interface rest_recipe_costs {
    parameters$: Sys_ui_form_parameters & {enterprise?: Ref<rest_enterprise>, period?: sys_standard_period, drill?: Drill, sku?: Ref<rest_sku>, warehouse?: Ref<rest_warehouse>}
}

function FormJSX(f:FForm<Form>) {
    const {Form$,path_$:p,createMaterializedItems_$:items}=f
    const {Filters$, Panels$, Right$}=items(sys_ui_f_group_usual)
    const {Period$}=items(sys_ui_f_field_period)
    const {EnterpriseFilter$, SkuFilter$, WarehouseFilter$}=items(sys_ui_f_field_input)
    const {Actions$}=items(sys_ui_f_group_command_bar)
    const {Generate$, Print$, Refresh$, Expand$, Open$, Reset$, }=items(sys_ui_f_button)
    const {Notice$, Totals$}=items(Decoration)
    const {Tree$}=items(sys_ui_f_tree_view<typeof f.nodes$>)
    const {List$}=items(sys_ui_f_dynamic_view<typeof f.details$>)
    const {Source$, Document$, Line$, Moment$, Enterprise$, Sku$, Ingredient$, Units$, Sold$, YieldQty$, Status$, Average$, Cost$}=items(sys_ui_f_field)
    const {NodeCaption$, NodeStock$, NodeCost$, Margin$}=items(sys_ui_f_field)
    const pinned=f.parameters$.drill
    const today=()=>sys_standard_period.adjust_value$({variant$:sys_standard_period_variant.today$})
    f.period$=pinned?.period ?? f.parameters$.period ?? today()
    f.enterprise$=pinned?.request.enterprise$ ?? f.parameters$.enterprise ?? f.enterprise$
    f.variant$=pinned?.request.variant$ ?? rest_report_variant.getRef$(rest_report_variant.recipe$.ref$.ref_guid_$)
    f.sku$ = pinned?.request.sku$ ?? f.parameters$.sku ?? f.sku$
    f.warehouse$ = pinned?.request.warehouse$ ?? f.parameters$.warehouse ?? f.warehouse$
    const request=()=>{
        const range=interval(f.period$)
        if(range.until$.getUTCFullYear()===9999)range.until$=interval(today()).until$
        if(range.since$.getUTCFullYear()===1||range.since$.toISOString().slice(0,10)===range.until$.toISOString().slice(0,10))
            range.since$=range.until$
        return rest_report_request.adjust_value$({...range,enterprise$:f.enterprise$,variant$:f.variant$,sku$:f.sku$,warehouse$:f.warehouse$})
    }
    const control=reportController(f,Tree$,List$,Notice$,Totals$,request,(node,q)=>{
        f.details$.set_parameter$("enterprise",q.enterprise$)
        f.details$.set_parameter$("since",q.since$)
        f.details$.set_parameter$("until",q.until$)
        f.details$.set_parameter$("variant",q.variant$)
        f.details$.set_parameter$("sku",q.sku$)
        f.details$.set_parameter$("warehouse",q.warehouse$)
        f.details$.set_parameter$("node_enterprise",node.enterprise$)
        f.details$.set_parameter$("node_sku",node.sku$)
        f.details$.set_parameter$("node_month",node.month$)
        f.details$.set_parameter$("node_recipe",node.recipe$)
        f.details$.set_parameter$("node_ingredient",node.ingredient$)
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
        await rest_recipe_costs.open_$(options)
        if (!f.lifetime_signal_$.aborted) await control.generate()
    }
    function reset() {
        f.details$.settings$.firstRow?.filter$.items$.clear()
        List$.set_search_text_$("")
        return List$.refresh_$()
    }
    f.use$(Tree$.path$.current_data$)(control.activate)
    f.use$(p.period$,p.variant$,p.enterprise$, p.sku$, p.warehouse$)(()=>void control.generate())
    if (pinned) List$.before_initial_load$=()=>{
        List$.apply_browser_query_settings_$(pinned.settings)
        if (pinned.search) List$.set_search_text_$(pinned.search)
    }
    void control.generate()
    return <Form$ title$={pinned?"Details":"Recipe estimates · shared stock and supplier prices"} auto_title$={false}>
        <Filters$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ visible$={!pinned} group$={ui_enum_child_form_items_group.horizontal_if_possible$}>
            <Period$ data_path$={p.period$} title$="Period" empty_caption$="Today"/>
            <EnterpriseFilter$ data_path$={p.enterprise$} title$="Enterprise" />
            <SkuFilter$ data_path$={p.sku$} title$="SKU" />
            <WarehouseFilter$ data_path$={p.warehouse$} title$="Warehouse" />
        </Filters$>
        <Actions$ auto_fill$={false}>
            <Generate$ visible$={!pinned} command$={formCommand$("Generate",control.generate)}/>
            <Refresh$ command$={formCommand$("Refresh",control.generate)}/>
            <Expand$ visible$={!pinned} command$={formCommand$("Open details",detach)}/>
            <Open$ command$={formCommand$("Open document",open)}/>
            <Print$ command$={printDetails(f,"Recipe estimates · shared stock and supplier prices",()=>f.period$,readReport,()=>List$.visible$!==false && !!List$.source_$,()=>Notice$.title$)}/>
            <Reset$ command$={formCommand$("Reset filters",reset)}/>

        </Actions$>
        <Notice$/>
        <Panels$ group$={ui_enum_child_form_items_group.horizontal$} horizontal_stretch$ vertical_stretch$>
            <Tree$ visible$={!pinned} data_path$={p.nodes$} initial_tree_view_level$={3} read_only$ vertical_stretch$ horizontal_stretch$
                on_selection$={e=>{e.standard_processing$=false;void detach()}}>
                <NodeCaption$ data_path$={Tree$.rowPath_$.caption$} title$="Group" width$={21}/>
                <NodeStock$ data_path$={Tree$.rowPath_$.stock_estimate$} title$="Stock / output" width$={12}/>
                <NodeCost$ data_path$={Tree$.rowPath_$.cost$} title$="List / output" width$={10}/>

            </Tree$>
            <Right$ horizontal_stretch$ vertical_stretch$>
                <List$ data_path$={p.details$} title$="Details" read_only$ automatic_object_commands$={false}
                    on_selection$={e=>{e.standard_processing$=false;void open()}}
                    row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$} horizontal_stretch$ vertical_stretch$>
                <Source$ data_path$={List$.rowPath_$.source$} title$="Source" width$={14}/>
                <Document$ data_path$={List$.rowPath_$.document$} title$="Document" width$={21}/>
                <Line$ data_path$={List$.rowPath_$.line$} title$="Line" width$={10}/>
                <Moment$ data_path$={List$.rowPath_$.moment$} title$="As of" width$={14}/>
                <Enterprise$ data_path$={List$.rowPath_$.enterprise$} title$="Enterprise" width$={14}/>
                <Sku$ data_path$={List$.rowPath_$.sku$} title$="SKU" width$={14}/>
                <Ingredient$ data_path$={List$.rowPath_$.ingredient$} title$="Ingredient" width$={14}/>
                <Units$ data_path$={List$.rowPath_$.units$} title$="Units" width$={14}/>
                <Sold$ data_path$={List$.rowPath_$.sold$} title$="Ingredient qty" width$={10}/>
                <YieldQty$ data_path$={List$.rowPath_$.yield_qty$} title$="Recipe output" width$={10}/>
                <Status$ data_path$={List$.rowPath_$.status$} title$="Status" width$={14}/>
                <Average$ data_path$={List$.rowPath_$.average$} title$="List / base unit" width$={10}/>
                <Cost$ data_path$={List$.rowPath_$.cost$} title$="List / output" width$={10}/>
                </List$>
                <Totals$/>
            </Right$>
        </Panels$>
    </Form$>
}
