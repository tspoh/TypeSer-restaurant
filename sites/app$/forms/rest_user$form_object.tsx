import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, BL, MU, RU, SpecChildren, SpecCommands, SpecFields, SpecTypes, SpecValues, U} from "typeser/types";
import type {FForm, Sys_ui_event} from "typeser/ui";
import {sameRef$, isEmptyRef$, type Ref} from "typeser/ref";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_field_check_box, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {available} from "../../../shared-ui/cost";
import {rest_user, rest_user$contacts, rest_department, rest_warehouse, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_attachment, rest_attachment_owner, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_document, rest_report_node, rest_report_request, rest_report_result, rest_report_type, rest_report_variant, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_stock_section, rest_subsystems, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_uom, rest_vat_rate, rest_venue, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_user$form_object
export class rest_user$form_object extends md_form {
    static readonly owner$: typeof rest_user
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({owner$: rest_user, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, main_object_form$: true, code$: 475, description$: "User"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_user$form_object extends rest_user {
    parameters$: Sys_ui_form_parameters & {main$: rest_user}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, ContactsBar$, ContactsFieldsBar$}=items(sys_ui_f_group_command_bar)
    const {Description$, ContactsCategory$, ContactsKind$, ContactsRepresentation$, ContactsCountry$, ContactsRegion$, ContactsCity$}=items(sys_ui_f_field_input)
    const {ContactsEmail$, ContactsDomain$, ContactsPhoneNumber$, ContactsLocalPhone$, ContactsFieldsName$, ContactsFieldsValue$, DatabaseUser$}=items(sys_ui_f_field_input)
    const {ServiceUser$, DefaultEnterprise$, DefaultOrganization$, DefaultDepartment$, DefaultWarehouse$}=items(sys_ui_f_field_input)
    const {Header1$, ContactsFieldsGroup$, Detail1$, Detail2$, Detail3$, Detail4$}=items(sys_ui_f_group_usual)
    const {Contacts$}=items(sys_ui_f_table_view<typeof f.contacts$>)
    const {ContactsFields$}=items(sys_ui_f_table_view<rest_user$contacts["fields$"]>)
    const {ContactsPage$, DetailsPage$}=items(sys_ui_f_group_page)
    const {Invalid$, Service$}=items(sys_ui_f_field_check_box)
    const {Pages$}=items(sys_ui_f_group_pages)
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!isEmptyRef$(f.default_department$)&&!sameRef$((await f.default_department$.get_object_$().then(available)).owner$,f.default_enterprise$))event.report_error_$(p.default_department$,"Different enterprise.")
        if(!isEmptyRef$(f.default_warehouse$)&&!sameRef$((await f.default_warehouse$.get_object_$().then(available)).owner$,f.default_enterprise$))event.report_error_$(p.default_warehouse$,"Different enterprise.")
        if(!isEmptyRef$(f.default_organization$)&&!isEmptyRef$(f.default_enterprise$)){
            const enterprise=await f.default_enterprise$.get_object_$().then(available)
            if(![...enterprise.organizations$].some(r=>sameRef$(r.organization$,f.default_organization$)))event.report_error_$(p.default_organization$,"Choose an enterprise legal entity.")
        }
    }}>
        <Commands$></Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Description$ data_path$={p.description$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <DatabaseUser$ read_only$ data_path$={p.database_user$} horizontal_stretch$ auto_max_width$={false}/>
                    <ServiceUser$ read_only$ data_path$={p.service_user$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Invalid$ data_path$={p.invalid$}/>
                    <Service$ data_path$={p.service$}/>
                </Detail2$>
                <Detail3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <DefaultEnterprise$ data_path$={p.default_enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                    <DefaultOrganization$ data_path$={p.default_organization$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail3$>
                <Detail4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <DefaultDepartment$ data_path$={p.default_department$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_department,path$:path<typeof rest_department>().owner$}},source$:p.default_enterprise$,change_mode$:"DontChange"}]}/>
                    <DefaultWarehouse$ data_path$={p.default_warehouse$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_warehouse,path$:path<typeof rest_warehouse>().owner$}},source$:p.default_enterprise$,change_mode$:"DontChange"}]}/>
                </Detail4$>
            </DetailFields$>
            </DetailsPage$>
            <ContactsPage$ title$="Contacts" vertical_stretch$ horizontal_stretch$ >
            <Contacts$ data_path$={p.contacts$} use_alternation_row_color$ height_in_table_rows$={5} >
            <ContactsBar$ command_source$={Contacts$}></ContactsBar$>
            <ContactsCategory$ data_path$={Contacts$.rowPath_$.category$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ContactsKind$ data_path$={Contacts$.rowPath_$.kind$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ContactsRepresentation$ data_path$={Contacts$.rowPath_$.representation$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsCountry$ data_path$={Contacts$.rowPath_$.country$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsRegion$ data_path$={Contacts$.rowPath_$.region$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsCity$ data_path$={Contacts$.rowPath_$.city$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsEmail$ data_path$={Contacts$.rowPath_$.email$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsDomain$ data_path$={Contacts$.rowPath_$.domain$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsPhoneNumber$ data_path$={Contacts$.rowPath_$.phone_number$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsLocalPhone$ data_path$={Contacts$.rowPath_$.local_phone$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Contacts$>
            <ContactsFieldsGroup$ title$="Fields" vertical_stretch$ horizontal_stretch$ visible$={Contacts$.path$.has_current_data_$}>
            <ContactsFields$ data_path$={Contacts$.path$.current_data$!.fields$} use_alternation_row_color$ height_in_table_rows$={5} >
            <ContactsFieldsBar$ command_source$={ContactsFields$}></ContactsFieldsBar$>
            <ContactsFieldsName$ data_path$={ContactsFields$.rowPath_$.name$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsFieldsValue$ data_path$={ContactsFields$.rowPath_$.value$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </ContactsFields$>
            </ContactsFieldsGroup$>
            </ContactsPage$>
        </Pages$>
    </Form$>
}
