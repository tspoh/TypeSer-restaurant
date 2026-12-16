import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../../../shared-ui/document";
import {sys_ui_f_group_popup, sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_field_check_box, sys_ui_f_button, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {entitySelector} from "../../../shared-ui/entities";
import {withObjectCommandErrors$, confirmObjectAction$} from "src/platform/ui/form/standard-object-actions";
import {postingTools} from "../../../shared-ui/posting";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, BL, MU, RU, SpecChildren, SpecCommands, SpecFields, SpecTypes, SpecValues, U} from "typeser/types";
import type {FForm, Sys_ui_event} from "typeser/ui";
import {sameRef$, isEmptyRef$, type Ref} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records} from "../../../shared-ui/records";
import {available, money} from "../../../shared-ui/cost";
import {sum} from "../../../shared-ui/lines";
import {rest_cash_out, rest_department, rest_income_operation, rest_expense_operation, rest_cash_location_ref, rest_till, rest_bank_account, rest_person, rest_partner, rest_cash_out_basis, rest_attachment, rest_attachment_owner, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_bank, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_operation, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_document, rest_report_node, rest_report_request, rest_report_result, rest_report_type, rest_report_variant, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_stock_section, rest_subsystems, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_uom, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_warehouse, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_cash_out$form_object
export class rest_cash_out$form_object extends md_form {
    static readonly owner$: typeof rest_cash_out
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({owner$: rest_cash_out, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, main_object_form$: true, code$: 467, description$: "Cash out"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_cash_out$form_object extends rest_cash_out {
    parameters$: Sys_ui_form_parameters & {main$: rest_cash_out}
}

function FormJSX(f: FForm<Form>) {
    const posting=postingTools(application)
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {FillMenu$}=items(sys_ui_f_group_popup)
    const edits=documentEdits(f,application)
    const {HeadingFields$, CompanyFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {PostingDetails$}=items(sys_ui_f_button)
    const {Commands$, PayrollBar$, PaymentDetailsBar$, OtherExpensesBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Operation$, Enterprise$, Organization$, Partner$, Department$}=items(sys_ui_f_field_input)
    const {OriginTransferFrom$}=items(sys_ui_f_field_input)
    const {Currency$, Basis$, PayrollEmployee$, PayrollDepartment$, PayrollAccrualPeriod$, PayrollAmount$, PaymentDetailsSettlementDocument$}=items(sys_ui_f_field_input)
    const {PaymentDetailsMultiplier$, PaymentDetailsExchangeRate$, PaymentDetailsVatRate$, PaymentDetailsVat$, PaymentDetailsPaymentAmount$, PaymentDetailsItem$, OtherExpensesMemo$}=items(sys_ui_f_field_input)
    const {OtherExpensesAmount$, PurchaseCurrency$, OffsetLocation$, OffsetOrganization$, ExchangeRate$, PurchaseRate$, CashLocation$}=items(sys_ui_f_field_input)
    const {CashItem$, Total$, PurchaseAmount$, Person$, Author$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {Header1$, Header2$, Header3$, Detail1$, Detail2$, Detail3$, Detail4$}=items(sys_ui_f_group_usual)
    const {Detail5$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Reconciliation$}=items(Decoration)
    const {Payroll$}=items(sys_ui_f_table_view<typeof f.payroll$>)
    const {PayrollPage$, PaymentDetailsPage$, OtherExpensesPage$, DetailsPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {PaymentDetails$}=items(sys_ui_f_table_view<typeof f.payment_details$>)
    const {OtherExpenses$}=items(sys_ui_f_table_view<typeof f.other_expenses$>)
    const {Posted$, OffsetCash$, Cash$}=items(sys_ui_f_field_check_box)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Pages$}=items(sys_ui_f_group_pages)
    let mode=f.operation$
    function payment(){
        const income=rest_income_operation,out=rest_expense_operation
        const transfer=sameRef$(mode,income.transfer$)||sameRef$(mode,out.transfer$)
        const exchange=sameRef$(mode,income.currency_sale$)||sameRef$(mode,out.currency_purchase$)
        const employee=sameRef$(mode,income.advance_refund$)||sameRef$(mode,out.advance$)
        const payroll=sameRef$(mode,out.payroll$)
        const other=sameRef$(mode,income.other$)||sameRef$(mode,out.other$)
        const partner=sameRef$(mode,income.customer_receipt$)||sameRef$(mode,income.supplier_refund$)||sameRef$(mode,out.pay_supplier$)||sameRef$(mode,out.customer_refund$)||sameRef$(mode,income.investment$)||sameRef$(mode,out.dividends$)
        OffsetLocation$.visible$=transfer||exchange
        Partner$.visible$=partner
        Person$.visible$=employee

        PaymentDetailsPage$.visible$=partner
        Basis$.visible$=partner||employee||payroll
        OtherExpensesPage$.visible$=other
        PayrollPage$.visible$=payroll
        PurchaseAmount$.visible$=PurchaseCurrency$.visible$=PurchaseRate$.visible$=exchange
        OffsetCash$.visible$=exchange||transfer
        const total=partner?sum(f.payment_details$,r=>r.payment_amount$):other?sum(f.other_expenses$,r=>r.amount$):payroll?sum(f.payroll$,r=>r.amount$):undefined
        Reconciliation$.title$="Document "+money(f.total$)+(total===undefined?"":" · Lines "+money(total)+" · Difference "+money(f.total$-total))
        return {partner,other,payroll,employee,exchange,transfer}
    }
    payment()
    async function changeOperation(){
        const next=f.operation$
        if(sameRef$(mode,next))return
        const old=mode
        mode=next
        const target=payment()
        const changes:string[]=[],apply:(()=>void)[]=[]
        const clear=(label:string,fn:()=>void)=>{changes.push(label);apply.push(fn)}
        if(!target.transfer&&!target.exchange&&!isEmptyRef$(f.offset_organization$))clear("Offset legal entity",()=>{f.offset_organization$=application.rest_organization.getRef$()})
        if(!target.partner&&!isEmptyRef$(f.partner$))clear("Partner",()=>{f.partner$=rest_partner.getRef$()})
        if(!target.employee&&!isEmptyRef$(f.person$))clear("Person",()=>{f.person$=rest_person.getRef$()})
        if(!target.transfer&&!target.exchange&&!isEmptyRef$(f.offset_location$))clear("Offset account / till",()=>{f.offset_location$=rest_cash_location_ref.adjust_value$(null)})
        if(!isEmptyRef$(f.basis$))clear("Basis",()=>{f.basis$=rest_cash_out_basis.adjust_value$(null)})
        if(!target.partner&&f.payment_details$.length)clear("Settlement lines "+f.payment_details$.length,()=>f.payment_details$.clear())
        if(!target.other&&f.other_expenses$.length)clear("Other lines "+f.other_expenses$.length,()=>f.other_expenses$.clear())
        if(!target.payroll&&f.payroll$.length)clear("Payroll "+f.payroll$.length,()=>f.payroll$.clear())
        if(changes.length){
            mode=old
            f.operation$=old
            payment()
            if(!await confirmObjectAction$(f,changes.join("\n"),"Clear incompatible details?"))return
            for(const clear of apply)clear()
            mode=next
            f.operation$=next
        }
        payment()
    }
    f.use$(p.operation$)(changeOperation)
    f.use$(p.total$,p.payment_details$.ver,p.other_expenses$.ver,p.payroll$.ver)(payment)
    let cash=f.cash$
    f.use$(p.cash$)(async()=>{
        const next=f.cash$
        if(next===cash)return
        const location=f.cash_location$
        if(!isEmptyRef$(location)&&(next?location instanceof rest_bank_account:location instanceof rest_till)){
            f.cash$=cash
            if(!await confirmObjectAction$(f,"Clear the selected account or till?","Change payment method"))return
            f.cash_location$=rest_cash_location_ref.adjust_value$(null)
        }
        cash=next
        f.cash$=next
    })
    let offset_cash=f.offset_cash$
    f.use$(p.offset_cash$)(async()=>{
        const next=f.offset_cash$
        if(next===offset_cash)return
        const location=f.offset_location$
        if(!isEmptyRef$(location)&&(next?location instanceof rest_bank_account:location instanceof rest_till)){
            f.offset_cash$=offset_cash
            if(!await confirmObjectAction$(f,"Clear the selected account or till?","Change payment method"))return
            f.offset_location$=rest_cash_location_ref.adjust_value$(null)
        }
        offset_cash=next
        f.offset_cash$=next
    })
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_cash_out.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_cash_out.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const {EntityNotice$}=items(Decoration)
    const entities=entitySelector(application,f,Organization$,EntityNotice$,()=>isEmptyRef$(f.parameters$.main$.ref$),
        {field:OffsetOrganization$,applies:()=>!!OffsetLocation$.visible$},
        (enterprise,primary,second,clear)=>{
            if((enterprise||primary)&&!isEmptyRef$(f.cash_location$))clear("Account / till · "+f.cash_location$,()=>{f.cash_location$=rest_cash_location_ref.adjust_value$(null)})
            if((enterprise||second)&&!isEmptyRef$(f.offset_location$))clear("Offset account / till · "+f.offset_location$,()=>{f.offset_location$=rest_cash_location_ref.adjust_value$(null)})
            if(!isEmptyRef$(f.basis$))clear("Basis · "+f.basis$,()=>{f.basis$=rest_cash_out_basis.adjust_value$(null)})
            if((enterprise||primary)&&f.payment_details$.length)clear("Settlement lines · "+f.payment_details$.length,()=>f.payment_details$.clear())
        })
    f.use$(p.enterprise$,p.organization$,p.ref$,p.offset_organization$,p.operation$,p.transfer_from$)(entities.refresh)
    const applyAuthor=edits.author({target:f,fields:{department:true,organization:true,warehouse:false,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        const problem=await entities.check()
        if(problem)event.report_error_$(p.enterprise$,problem)
        if(!isEmptyRef$(f.cash_location$)&&(f.cash$?f.cash_location$ instanceof rest_bank_account:f.cash_location$ instanceof rest_till))event.report_error_$(p.cash_location$,"Choose the payment method that matches this location.")
        if(!isEmptyRef$(f.offset_location$)&&(f.offset_cash$?f.offset_location$ instanceof rest_bank_account:f.offset_location$ instanceof rest_till))event.report_error_$(p.offset_location$,"Choose the payment method that matches this location.")
        if(!isEmptyRef$(f.cash_location$)&&sameRef$(f.cash_location$,f.offset_location$))event.report_error_$(p.offset_location$,"Select a different offset account.")
        if(!isEmptyRef$(f.department$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.department$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.department$,"Different enterprise.")
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
            <FillMenu$ title$="Fill">
                <PostingDetails$ command$={formCommand$("Open amounts",async()=>{await withObjectCommandErrors$(f,()=>posting.settlements(f,false),"Open amounts")})}/>
            </FillMenu$>
        </Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Code$ data_path$={p.code$} title$="Number"/>
                <Date$ data_path$={p.date$} width$={20}/>
                <Operation$ data_path$={p.operation$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
            <CompanyFields$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                <Organization$ list_choice_mode$ data_path$={p.organization$} horizontal_stretch$ auto_max_width$={false}/>
            </CompanyFields$>
            <EntityNotice$/>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Partner$ data_path$={p.partner$} horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
            <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Department$ data_path$={p.department$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_department,path$:path<typeof rest_department>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
                <Currency$ data_path$={p.currency$} horizontal_stretch$ auto_max_width$={false}/>
                <Basis$ data_path$={p.basis$} horizontal_stretch$ auto_max_width$={false}/>
            </Header3$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <PayrollPage$ title$="Payroll" vertical_stretch$ horizontal_stretch$ >
            <Payroll$ data_path$={p.payroll$} use_alternation_row_color$ height_in_table_rows$={8} >
            <PayrollBar$ command_source$={Payroll$}></PayrollBar$>
            <PayrollEmployee$ data_path$={Payroll$.rowPath_$.employee$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={22}/>
            <PayrollDepartment$ data_path$={Payroll$.rowPath_$.department$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <PayrollAccrualPeriod$ data_path$={Payroll$.rowPath_$.accrual_period$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <PayrollAmount$ data_path$={Payroll$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Payroll$>
            </PayrollPage$>
            <PaymentDetailsPage$ title$="Payment details" vertical_stretch$ horizontal_stretch$ >
            <PaymentDetails$ data_path$={p.payment_details$} use_alternation_row_color$ height_in_table_rows$={8} >
            <PaymentDetailsBar$ command_source$={PaymentDetails$}></PaymentDetailsBar$>
            <PaymentDetailsSettlementDocument$ data_path$={PaymentDetails$.rowPath_$.settlement_document$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <PaymentDetailsMultiplier$ data_path$={PaymentDetails$.rowPath_$.multiplier$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <PaymentDetailsExchangeRate$ data_path$={PaymentDetails$.rowPath_$.exchange_rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <PaymentDetailsVatRate$ data_path$={PaymentDetails$.rowPath_$.vat_rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9}/>
            <PaymentDetailsVat$ data_path$={PaymentDetails$.rowPath_$.vat$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <PaymentDetailsPaymentAmount$ data_path$={PaymentDetails$.rowPath_$.payment_amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <PaymentDetailsItem$ data_path$={PaymentDetails$.rowPath_$.item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </PaymentDetails$>
            </PaymentDetailsPage$>
            <OtherExpensesPage$ title$="Other expenses" vertical_stretch$ horizontal_stretch$ >
            <OtherExpenses$ data_path$={p.other_expenses$} use_alternation_row_color$ height_in_table_rows$={8} >
            <OtherExpensesBar$ command_source$={OtherExpenses$}></OtherExpensesBar$>
            <OtherExpensesMemo$ data_path$={OtherExpenses$.rowPath_$.memo$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <OtherExpensesAmount$ data_path$={OtherExpenses$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </OtherExpenses$>
            </OtherExpensesPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Posted$ data_path$={p.posted$} read_only$/>
                    <OriginTransferFrom$ data_path$={p.transfer_from$} horizontal_stretch$ auto_max_width$={false}/>
                    <PurchaseCurrency$ data_path$={p.purchase_currency$} horizontal_stretch$ auto_max_width$={false}/>
                    <OffsetLocation$ data_path$={p.offset_location$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <OffsetCash$ data_path$={p.offset_cash$}/>
                    <OffsetOrganization$ list_choice_mode$ data_path$={p.offset_organization$} horizontal_stretch$ auto_max_width$={false}/>
                    <ExchangeRate$ data_path$={p.exchange_rate$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail2$>
                <Detail3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <PurchaseRate$ data_path$={p.purchase_rate$} horizontal_stretch$ auto_max_width$={false}/>
                    <CashLocation$ data_path$={p.cash_location$} horizontal_stretch$ auto_max_width$={false}/>
                    <Cash$ data_path$={p.cash$}/>
                </Detail3$>
                <Detail4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <CashItem$ data_path$={p.cash_item$} horizontal_stretch$ auto_max_width$={false}/>
                    <PurchaseAmount$ data_path$={p.purchase_amount$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail4$>
                <Detail5$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Person$ data_path$={p.person$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail5$>
            </DetailFields$>
            </DetailsPage$>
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
        <Reconciliation$/>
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
