import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../../../shared-ui/document";
import {sys_ui_f_group_popup, sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_button, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {withObjectCommandErrors$} from "src/platform/ui/form/standard-object-actions";
import {postingTools} from "../../../shared-ui/posting";
import {md_form, sys_include_in_interface, attr_ref, attr_scalar, sys_data_time} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields, BL, MU, RU, SpecChildren, SpecCommands, SpecTypes, SpecValues, U} from "typeser/types";
import type {FForm, Sys_ui_event} from "typeser/ui";
import {type Ref, sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, preview, datedView} from "../../../shared-ui/records";
import {available, money} from "../../../shared-ui/cost";
import {sum, shiftDay} from "../../../shared-ui/lines";
import {rest_cash_plan, rest_payment_calendar, rest_flow_direction, rest_cash_flow_item, rest_attachment, rest_attachment_owner, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_department, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_document, rest_report_node, rest_report_request, rest_report_result, rest_report_type, rest_report_variant, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_stock_section, rest_subsystems, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_uom, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_warehouse, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_cash_plan$form_object
export class rest_cash_plan$form_object extends md_form {
    declare week$: Date
    declare article$: Ref<rest_cash_flow_item>
    static readonly owner$: typeof rest_cash_plan
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({owner$: rest_cash_plan, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, main_object_form$: true, code$: 470, description$: "Cash plan"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({week$: {role: attr_scalar, type: sys_data_time, code$: 1, description$: "Week starting"}, article$: {role: attr_ref, type: rest_cash_flow_item, code$: 2, description$: "Missing item"}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_cash_plan$form_object extends rest_cash_plan {
    parameters$: Sys_ui_form_parameters & {main$: rest_cash_plan}
}

function FormJSX(f: FForm<Form>) {
    const posting=postingTools(application)
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {FillMenu$}=items(sys_ui_f_group_popup)
    const edits=documentEdits(f,application)
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {PostingDetails$}=items(sys_ui_f_button)
    const {Commands$, IncomeBar$, ExpenditureBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Article$, IncomeCashFlowItem$, IncomeAmount$, ExpenditureCashFlowItem$}=items(sys_ui_f_field_input)
    const {ExpenditureAmount$, Week$, Interval$, PlanStart$, Total$, Comment$, Author$}=items(sys_ui_f_field_input)
    const {Editor$}=items(sys_ui_f_field_input)
    const {Posted$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, AddArticle$, WeekSelection$, Detail1$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Balance$}=items(Decoration)
    const {AddMissing$, Prev$, Next$, AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Income$}=items(sys_ui_f_table_view<typeof f.income$>)
    const {IncomePage$, ExpenditurePage$, PaymentsPage$, DetailsPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {Expenditure$}=items(sys_ui_f_table_view<typeof f.expenditure$>)
    const {Calendar$, AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    function balance(){
        const income=sum(f.income$,r=>r.amount$),expense=sum(f.expenditure$,r=>r.amount$)
        Balance$.title$="Income "+money(income)+" · Expenditure "+money(expense)+" · Balance "+money(income-expense)
    }
    balance()
    f.use$(p.income$.ver,p.expenditure$.ver)(balance)
    function startWeek(){
        const start=f.plan_start$.getUTCFullYear()>1?f.plan_start$:f.date$
        f.week$=shiftDay(start,0)
    }
    startWeek()
    f.use$(p.plan_start$)(startWeek)
    function week(){
        Calendar$.data_path$=datedView(rest_payment_calendar,rest_payment_calendar.fields_$.period$,shiftDay(f.week$,0),shiftDay(f.week$,7),rest_payment_calendar.fields_$.enterprise$,f.enterprise$)
    }
    week()
    f.use$(p.week$,p.enterprise$)(week)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_cash_plan.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_cash_plan.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const applyAuthor=edits.author({target:f,fields:{department:false,organization:false,warehouse:false,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
            <FillMenu$ title$="Fill">
                <PostingDetails$ command$={formCommand$("Fill missing items",async()=>{await withObjectCommandErrors$(f,()=>posting.plan(f,true),"Fill missing items")})}/>
            </FillMenu$>
        </Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Code$ data_path$={p.code$} title$="Number"/>
                <Date$ data_path$={p.date$} width$={20}/>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header2$>
        </HeadingFields$>
        <AddArticle$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
        <Article$ data_path$={p.article$}/><AddMissing$ command$={formCommand$("Add missing item", async()=>{
            const item=f.article$
            if(isEmptyRef$(item)||[...f.income$,...f.expenditure$].some(r=>sameRef$(r.cash_flow_item$,item)))throw Error("Choose a new cash flow item.")
            const doc=await item.get_object_$().then(available)
            const inflow=sameRef$(doc.direction$,rest_flow_direction.inflow$)
            await preview(f,"Add item?",[doc.description$+(inflow?" · Income":" · Expenditure")],()=>{(inflow?f.income$:f.expenditure$).addLast({cash_flow_item$:item});f.modified$=true})
        })}/>
        </AddArticle$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <IncomePage$ title$="Income" vertical_stretch$ horizontal_stretch$ >
            <Income$ data_path$={p.income$} use_alternation_row_color$ height_in_table_rows$={8} >
            <IncomeBar$ command_source$={Income$}></IncomeBar$>
            <IncomeCashFlowItem$ data_path$={Income$.rowPath_$.cash_flow_item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <IncomeAmount$ data_path$={Income$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Income$>
            </IncomePage$>
            <ExpenditurePage$ title$="Expenditure" vertical_stretch$ horizontal_stretch$ >
            <Expenditure$ data_path$={p.expenditure$} use_alternation_row_color$ height_in_table_rows$={8} >
            <ExpenditureBar$ command_source$={Expenditure$}></ExpenditureBar$>
            <ExpenditureCashFlowItem$ data_path$={Expenditure$.rowPath_$.cash_flow_item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ExpenditureAmount$ data_path$={Expenditure$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Expenditure$>
            </ExpenditurePage$>
            <PaymentsPage$ title$="Payment calendar" vertical_stretch$ horizontal_stretch$ >
            <WeekSelection$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
            <Prev$ command$={formCommand$("Previous week", ()=>{f.week$=shiftDay(f.week$,-7)})}/><Week$ data_path$={p.week$}/><Next$ command$={formCommand$("Next week", ()=>{f.week$=shiftDay(f.week$,7)})}/>
            </WeekSelection$>
            <Calendar$ automatic_object_commands$={false} read_only$ vertical_stretch$ horizontal_stretch$/>
            </PaymentsPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Interval$ data_path$={p.interval$} horizontal_stretch$ auto_max_width$={false}/>
                    <PlanStart$ data_path$={p.plan_start$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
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
        <Balance$/>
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
