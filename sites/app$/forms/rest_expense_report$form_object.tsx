import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../../../shared-ui/document";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {entitySelector} from "../../../shared-ui/entities";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, BL, MU, RU, SpecChildren, SpecCommands, SpecFields, SpecTypes, SpecValues, U} from "typeser/types";
import type {FForm, Sys_ui_event} from "typeser/ui";
import {sameRef$, isEmptyRef$, type Ref} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_button, sys_ui_f_group_pages} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {confirmObjectAction$} from "src/platform/ui/form/standard-object-actions";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records} from "../../../shared-ui/records";
import {available, money} from "../../../shared-ui/cost";
import {sum, round} from "../../../shared-ui/lines";
import {rest_expense_report, rest_department, rest_advance_operation, rest_expense_report_operations_row_item_type, rest_supplier_basis, rest_person, rest_partner, rest_opening, rest_payroll, rest_service_receipt, rest_receipt, rest_expense_item, rest_attachment, rest_attachment_owner, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report$operations, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_document, rest_report_node, rest_report_request, rest_report_result, rest_report_type, rest_report_variant, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_stock_section, rest_subsystems, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_uom, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_warehouse, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_expense_report$form_object
export class rest_expense_report$form_object extends md_form {
    static readonly owner$: typeof rest_expense_report
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({owner$: rest_expense_report, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, main_object_form$: true, code$: 468, description$: "Expense report"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_expense_report$form_object extends rest_expense_report {
    parameters$: Sys_ui_form_parameters & {main$: rest_expense_report}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const {HeadingFields$, CompanyFields$}=items(sys_ui_f_group_usual)
    const {Commands$, OperationsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Organization$, Department$, Employee$, OperationsOperation$}=items(sys_ui_f_field_input)
    const {OperationsItem$, OperationsAccrualPeriod$, OperationsAmount$, OperationsSupplier$, OperationsBasis$, OperationsPayee$, Total$}=items(sys_ui_f_field_input)
    const {Author$, Comment$, Editor$}=items(sys_ui_f_field_input)
    const {Posted$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Expenses$}=items(Decoration)
    const {Operations$}=items(sys_ui_f_table_view<typeof f.operations$>)
    const {OperationsPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Pages$}=items(sys_ui_f_group_pages)
    const modes=rest_advance_operation
    const previous=new WeakMap<object,NonNullable<typeof Operations$.current_data$>["operation$"]>()
    async function changeRow(){
        for(const r of f.operations$){
            const op=r.operation$,old=previous.get(r)
            previous.set(r,op)
            if(!old||sameRef$(op,old))continue
            const supplier=sameRef$(op,modes.supplier_payment$)
            const fields:string[]=[],actions:(()=>void)[]=[]
            if(!supplier&&!isEmptyRef$(r.supplier$)){fields.push("Supplier");actions.push(()=>{r.supplier$=rest_partner.getRef$()})}
            if(!supplier&&!sameRef$(op,modes.receipt$)&&!isEmptyRef$(r.basis$)){fields.push("Basis");actions.push(()=>{r.basis$=rest_supplier_basis.adjust_value$(null)})}
            if(!supplier&&!sameRef$(op,modes.expense$)&&!isEmptyRef$(r.item$)){fields.push("Item");actions.push(()=>{r.item$=rest_expense_report_operations_row_item_type.adjust_value$(null)})}
            if(!sameRef$(op,modes.payroll$)&&(!isEmptyRef$(r.payee$)||r.accrual_period$.getUTCFullYear()>1)){
                fields.push("Payee and period")
                actions.push(()=>{r.payee$=rest_person.getRef$();r.accrual_period$=new Date("0001-01-01T00:00:00Z")})
            }
            if(!fields.length)continue
            previous.set(r,old)
            r.operation$=rest_advance_operation.getRef$(old.ref_guid_$)
            if(!await confirmObjectAction$(f,fields.join(", "),"Clear incompatible details?"))return
            for(const apply of actions)apply()
            previous.set(r,op)
            r.operation$=op
            expenses()
        }
    }
    void changeRow()
    f.use$(p.operations$.ver)(changeRow)
    function expenses(){
        const op=Operations$.current_data$?.operation$
        const supplier=sameRef$(op,modes.supplier_payment$)
        OperationsSupplier$.visible$=supplier
        OperationsBasis$.visible$=supplier||sameRef$(op,modes.receipt$)
        OperationsItem$.visible$=supplier||sameRef$(op,modes.expense$)
        OperationsPayee$.visible$=OperationsAccrualPeriod$.visible$=sameRef$(op,modes.payroll$)
        Expenses$.title$="Operations "+money(sum(f.operations$,r=>r.amount$))+" · Document "+money(f.total$)
    }
    expenses()
    f.use$(Operations$.path$.current_data$,p.operations$.ver,p.total$)(expenses)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_expense_report.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_expense_report.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const {EntityNotice$}=items(Decoration)
    const entities=entitySelector(application,f,Organization$,EntityNotice$,()=>isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.enterprise$,p.organization$,p.ref$)(entities.refresh)
    const applyAuthor=edits.author({target:f,fields:{department:true,organization:true,warehouse:false,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        const problem=await entities.check()
        if(problem)event.report_error_$(p.enterprise$,problem)
        for(const r of f.operations$){
            if(sameRef$(r.operation$,modes.supplier_payment$)&&isEmptyRef$(r.supplier$))event.report_table_error_$(Operations$,r,OperationsSupplier$,"Select a supplier.")
            if(sameRef$(r.operation$,modes.supplier_payment$)&&r.basis$&&!isEmptyRef$(r.basis$)){
                const ref=r.basis$,id=ref.ref_guid_$
                const basis=available(await (ref instanceof rest_opening?rest_opening.getRef$(id):ref instanceof rest_receipt?rest_receipt.getRef$(id):
                    ref instanceof rest_payroll?rest_payroll.getRef$(id):rest_service_receipt.getRef$(id)).get_object_$())
                const valid=basis instanceof rest_opening?[...basis.partner_balances$].some(b=>sameRef$(b.partner$,r.supplier$)&&(isEmptyRef$(r.item$)||sameRef$(b.item$,r.item$))):sameRef$(basis.partner$,r.supplier$)
                if(!valid)event.report_table_error_$(Operations$,r,OperationsBasis$,"Supplier mismatch.")
            }
            if(sameRef$(r.operation$,modes.expense$)&&!(r.item$ instanceof rest_expense_item))event.report_table_error_$(Operations$,r,OperationsItem$,"Choose an expense item.")
            if(sameRef$(r.operation$,modes.payroll$)&&isEmptyRef$(r.payee$))event.report_table_error_$(Operations$,r,OperationsPayee$,"Choose a payee.")
            if(sameRef$(r.operation$,modes.receipt$)&&!(r.basis$ instanceof rest_receipt))event.report_table_error_$(Operations$,r,OperationsBasis$,"Choose a goods receipt.")
        }
        if(round(sum(f.operations$,r=>r.amount$))!==f.total$)event.report_error_$(p.total$,"Check operation amounts.")
        if(!isEmptyRef$(f.department$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.department$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.department$,"Different enterprise.")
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
            </Header1$>
            <CompanyFields$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                <Organization$ list_choice_mode$ data_path$={p.organization$} horizontal_stretch$ auto_max_width$={false}/>
            </CompanyFields$>
            <EntityNotice$/>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Department$ data_path$={p.department$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_department,path$:path<typeof rest_department>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
                <Employee$ data_path$={p.employee$} horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
            <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header3$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <OperationsPage$ title$="Operations" vertical_stretch$ horizontal_stretch$ >
            <Operations$ data_path$={p.operations$} use_alternation_row_color$ height_in_table_rows$={8} >
            <OperationsBar$ command_source$={Operations$}></OperationsBar$>
            <OperationsOperation$ data_path$={Operations$.rowPath_$.operation$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <OperationsItem$ data_path$={Operations$.rowPath_$.item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <OperationsAccrualPeriod$ data_path$={Operations$.rowPath_$.accrual_period$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <OperationsAmount$ data_path$={Operations$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <OperationsSupplier$ data_path$={Operations$.rowPath_$.supplier$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <OperationsBasis$ data_path$={Operations$.rowPath_$.basis$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <OperationsPayee$ data_path$={Operations$.rowPath_$.payee$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Operations$>
            </OperationsPage$>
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
        <Expenses$/>
        <Extra1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} child_items_width$={ui_enum_child_form_items_width.equal$} representation$={ui_enum_usual_group_representation.normal_separation$} horizontal_stretch$>
            <Author$ on_change$={applyAuthor} data_path$={p.author$} horizontal_stretch$/>
            <Editor$ data_path$={p.editor$} horizontal_stretch$/>
            <Total$ data_path$={p.total$} width$={15}/>
        </Extra1$>
        <Extra2$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <Comment$ data_path$={p.comment$} horizontal_stretch$ auto_max_width$={false}/>
        </Extra2$>
    </Form$>
}
