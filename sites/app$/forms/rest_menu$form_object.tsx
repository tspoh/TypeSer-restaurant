import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../../../shared-ui/document";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {FForm, Sys_ui_event} from "typeser/ui";
import {md_form, sys_include_in_interface, attr_ref, attr_scalar, sys_bool} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields, BL, MU, RU, SpecChildren, SpecCommands, SpecTypes, SpecValues, U} from "typeser/types";
import {type Ref, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_button, sys_ui_f_group_pages} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, preview, openRecipe, metrics} from "../../../shared-ui/records";
import {money} from "../../../shared-ui/cost";
import {rest_menu, rest_department, rest_recipe, rest_norm, rest_attachment, rest_attachment_owner, type rest_menu$list, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu$departments, rest_menu_price, rest_mobile_report, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe$ingredients, rest_report_content, rest_report_document, rest_report_node, rest_report_request, rest_report_result, rest_report_type, rest_report_variant, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_stock_section, rest_subsystems, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_uom, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_warehouse, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_menu$form_object
export class rest_menu$form_object extends md_form {
    declare version_pick$: Ref<rest_recipe>
    declare target_markup$: number
    declare by_department$: boolean
    static readonly owner$: typeof rest_menu
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({owner$: rest_menu, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, main_object_form$: true, code$: 443, description$: "Menu"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({version_pick$: {role: attr_ref, type: rest_recipe, code$: 1, description$: "Recipe version"}, target_markup$: {role: attr_scalar, type: rest_norm, code$: 2, description$: "Markup %"}, by_department$: {role: attr_scalar, type: sys_bool, code$: 3, description$: "Department price"}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_menu$form_object extends rest_menu {
    parameters$: Sys_ui_form_parameters & {main$: rest_menu}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {ListAdd$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const {HeadingFields$}=items(sys_ui_f_group_usual)
    const {Commands$, ListBar$, ListDepartmentsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Partner$, Department$, Till$, ListSku$}=items(sys_ui_f_field_input)
    const {ListPrice$, ListVatRate$, ListDepartmentsPrice$, ListDepartmentsVatRate$, ListDepartmentsDepartment$, VersionPick$, ByDepartment$}=items(sys_ui_f_field_input)
    const {TargetMarkup$, Author$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {Posted$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, ListDepartmentsGroup$, Pricing$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {List$}=items(sys_ui_f_table_view<typeof f.list$>)
    const {ListDepartments$}=items(sys_ui_f_table_view<rest_menu$list["departments$"]>)
    const {ListPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {Quote$}=items(Decoration)
    const {Estimate$, Suggest$, AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    const estimates=new WeakMap<object,{cost:number,sku:string,version:string,department?:string}>()
    function estimate(row:object){
        const saved=estimates.get(row)
        if(!saved||saved.sku!==List$.current_data$?.sku$.ref_guid_$||saved.version!==f.version_pick$.ref_guid_$)return
        if(f.by_department$&&saved.department!==ListDepartments$.current_data$?.department$.ref_guid_$)return
        return saved.cost
    }
    const target=()=>f.by_department$?ListDepartments$.current_data$:List$.current_data$
    function quote(){
        const row=target()
        Quote$.title$=row?metrics(estimate(row),row.price$):"Select a price row."
    }
    quote()
    f.use$(List$.path$.current_data$,ListDepartments$.path$.current_data$,p.by_department$,p.list$.ver,p.version_pick$)(quote)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_menu.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_menu.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const applyAuthor=edits.author({target:f,fields:{department:true,organization:false,warehouse:false,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
        </Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Code$ data_path$={p.code$} title$="Number"/>
                <Date$ data_path$={p.date$} width$={20}/>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Partner$ data_path$={p.partner$} horizontal_stretch$ auto_max_width$={false}/>
                <Department$ data_path$={p.department$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_department,path$:path<typeof rest_department>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
                <Till$ data_path$={p.till$} horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
            <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header3$>
        </HeadingFields$>
        <Pricing$ horizontal_stretch$ >
        <VersionPick$ data_path$={p.version_pick$}/>
        <ByDepartment$ data_path$={p.by_department$}/>
        <TargetMarkup$ data_path$={p.target_markup$}/>
        </Pricing$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <ListPage$ title$="Dishes" vertical_stretch$ horizontal_stretch$ >
            <List$ data_path$={p.list$} use_alternation_row_color$ height_in_table_rows$={5} >
            <ListBar$ command_source$={List$}>
                <ListAdd$ command_source$={List$} standard_command_key$={keyNames$.add_row$}/>
                <Estimate$ command$={formCommand$("Estimate", async()=>{const item=List$.current_data$,row=target();if(!row||!item)return;await openRecipe(f,f.version_pick$,item.sku$, {price:row.price$,report:cost=>{if(cost===undefined)estimates.delete(row)
            else estimates.set(row,{cost,sku:item.sku$.ref_guid_$,version:f.version_pick$.ref_guid_$,department:f.by_department$?ListDepartments$.current_data$?.department$.ref_guid_$:undefined})
            quote()}})})}/>
                <Suggest$ command$={formCommand$("Propose price", async()=>{const row=target(),cost=row&&estimate(row);if(!row||cost===undefined){Quote$.title$="Complete the estimate for this price first.";return}const price=Number((cost*(1+f.target_markup$/100)).toFixed(2));await preview(f,"Apply price?",[money(row.price$)+" → "+money(price)],()=>{row.price$=price;f.modified$=true;quote()})})}/>
            </ListBar$>
            <ListSku$ data_path$={List$.rowPath_$.sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="SKU"/>
            <ListPrice$ data_path$={List$.rowPath_$.price$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ListVatRate$ data_path$={List$.rowPath_$.vat_rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9}/>
            </List$>
            <ListDepartmentsGroup$ title$="Departments" vertical_stretch$ horizontal_stretch$ visible$={List$.path$.has_current_data_$}>
            <ListDepartments$ data_path$={List$.path$.current_data$!.departments$} use_alternation_row_color$ height_in_table_rows$={5} >
            <ListDepartmentsBar$ command_source$={ListDepartments$}/>
            <ListDepartmentsPrice$ data_path$={ListDepartments$.rowPath_$.price$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ListDepartmentsVatRate$ data_path$={ListDepartments$.rowPath_$.vat_rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9}/>
            <ListDepartmentsDepartment$ data_path$={ListDepartments$.rowPath_$.department$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </ListDepartments$>
            </ListDepartmentsGroup$>
            </ListPage$>
            <AttachmentRelatedPage$ title$="Attachments" vertical_stretch$ horizontal_stretch$ >
            <AttachmentRelated$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$
                row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$}
                on_create_object$={draft=>{
                    if(draft instanceof rest_attachment)draft.owner$=rest_attachment_owner.adjust_value$(f.parameters$.main$.ref$)
                }}>
                <AttachmentRelatedBar$ command_source$={AttachmentRelated$} auto_fill$={false}>
                    <AttachmentRelatedNew$ command_source$={AttachmentRelated$} standard_command_key$={keyNames$.add_catalog$} title$="Add"/>
                    <AttachmentRelatedOpen$ command$={formCommand$("Open", ()=>AttachmentRelated$.open_current_row_$())}/>
                </AttachmentRelatedBar$>
            </AttachmentRelated$>
            </AttachmentRelatedPage$>
        </Pages$>
        <Quote$/>
        <Extra1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} child_items_width$={ui_enum_child_form_items_width.equal$} representation$={ui_enum_usual_group_representation.normal_separation$} horizontal_stretch$>
            <Author$ on_change$={applyAuthor} data_path$={p.author$} horizontal_stretch$/>
            <Editor$ data_path$={p.editor$} horizontal_stretch$/>
        </Extra1$>
        <Extra2$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <Comment$ data_path$={p.comment$} horizontal_stretch$ auto_max_width$={false}/>
        </Extra2$>
    </Form$>
}
