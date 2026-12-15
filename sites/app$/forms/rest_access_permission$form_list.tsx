import {attr_dynamic_view, attr_ref, attr_scalar, md_form, sys_bool, sys_include_in_interface, sys_string100} from "typeser";
import type {MdModelClassSpec, SpecFields, SpecStatic, SpecStaticValues, BL, MU, RU, SpecChildren, SpecCommands, SpecTypes, SpecValues, U} from "typeser/types";
import type {FForm, Sys_ui_event} from "typeser/ui";
import {getRef$, isEmptyRef$, sameRef$, type Ref} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {sys_ui_f_button, sys_ui_f_field, sys_ui_f_field_check_box, sys_ui_f_field_input, sys_ui_f_field_label, sys_ui_f_group_command_bar, sys_ui_f_group_usual} from "typeser/ui-items";
import {ui_enum_child_form_items_group} from "typeser/ui-enums";
import {keyNames$} from "src/platform/core/key-names";
import {type DynamicViewResultRow, md_dynamic_view} from "src/platform/query/dynamic-view";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {notifyChanged$} from "src/platform/runtime/data-change-notification";
import {callCustomTrigger$} from "src/platform/runtime/custom-trigger-runtime";
import {operationResponseError$} from "src/platform/runtime/operation-messages";
import {confirmObjectAction$} from "src/platform/ui/form/standard-object-actions";
import {app_user, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_lookup, rest_enterprise, trigger, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_attachment, rest_attachment_owner, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_department, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_issue_method, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_document, rest_report_node, rest_report_request, rest_report_result, rest_report_type, rest_report_variant, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_stock_section, rest_subsystems, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_uom, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_warehouse, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods} from "../md";

// auto code here:
/*<<MD*/
function permissions$() {
    return {
        ref$: "00000000-0000-0000-0000-00010208ffec",
        main_table$: rest_access_permission,
        data_parameters$: [],
        settings$: [],
        key_fields$: [],
        fields$: [],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `--no sql`
        }:undefined,
    } as const
}

function groups$() {
    return {
        ref$: "00000000-0000-0000-0000-00020208ffec",
        main_table$: rest_access_group,
        custom_query$: true,
        data_parameters$: [{name$: "permission", value_type$: rest_access_permission}, {name$: "enterprise", value_type$: rest_enterprise}],
        settings$: [],
        key_fields$: [],
        fields$: [{field$: {field$: keyNames$.ref$ as "ref$"}}, {field$: {field$: keyNames$.description$ as "description$"}}, {field$: {field$: keyNames$.active$ as "active$"}}, {field$: {field$: keyNames$.has_grant$ as "has_grant$", value_role$: attr_scalar, value_type$: sys_bool}}],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `SELECT g.ref$, g.description$, g.active$,
                (CASE WHEN p.predefined_name$='edit_reference$' THEN g.edit_reference$
                      ELSE a.access_group$ IS NOT NULL END)::sys_bool AS has_grant$
                FROM rest_access_group g
                LEFT JOIN rest_access_permission p ON p.ref$=($2::jsonb->>'permission')::uuid
                LEFT JOIN rest_access_grant a ON a.access_group$=g.ref$ AND a.permission$=p.ref$
                    AND a.enterprise$=($2::jsonb->>'enterprise')::uuid`
        }:undefined,
    } as const
}

function members$() {
    return {
        ref$: "00000000-0000-0000-0000-00030208ffec",
        main_table$: rest_access_membership,
        custom_query$: true,
        data_parameters$: [{name$: "group", value_type$: rest_access_group}],
        settings$: [],
        key_fields$: [],
        fields$: [{field$: {field$: keyNames$.member$ as "member$"}}, {field$: {field$: keyNames$.access_group$ as "access_group$"}}],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `SELECT m.member$,m.access_group$ FROM rest_access_membership m
                WHERE m.access_group$=($2::jsonb->>'group')::uuid`
        }:undefined,
    } as const
}

export type Form = typeof rest_access_permission$form_list
export class rest_access_permission$form_list extends md_form {
    declare permissions$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof permissions$>>>
    declare groups$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof groups$>>>
    declare members$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof members$>>>
    declare enterprise$: Ref<rest_enterprise>
    declare account$: Ref<app_user>
    declare group_name$: string
    static readonly owner$: typeof rest_access_permission
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({owner$: rest_access_permission, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, main_list_form$: true, code$: 520, description$: "Access permissions"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({permissions$: {role: attr_dynamic_view, type: permissions$, description$: "Permissions", main_field$: true, code$: 1}, groups$: {role: attr_dynamic_view, type: groups$, description$: "Access groups", code$: 2}, members$: {role: attr_dynamic_view, type: members$, description$: "Members of selected group", code$: 3}, enterprise$: {role: attr_ref, type: rest_enterprise, description$: "Enterprise", code$: 7}, account$: {role: attr_ref, type: app_user, description$: "Application user", code$: 5}, group_name$: {role: attr_scalar, type: sys_string100, description$: "New group name", code$: 6}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
function FormJSX(f: FForm<Form>) {
    const {Form$, path_$: p, use$, createMaterializedItems_$: items}=f
    const {Permissions$}=items(sys_ui_f_dynamic_view<typeof f.permissions$>)
    const {Groups$}=items(sys_ui_f_dynamic_view<typeof f.groups$>)
    const {Members$}=items(sys_ui_f_dynamic_view<typeof f.members$>)
    const {Content$, Grants$, People$}=items(sys_ui_f_group_usual)
    const {Assignments$, Membership$, Creation$}=items(sys_ui_f_group_command_bar)
    const {Set$, Delete$, Toggle$, Create$, Add$, Remove$, Refresh$}=items(sys_ui_f_button)
    const {Enterprise$, Account$, Name$}=items(sys_ui_f_field_input)
    const {Permission$, Group$, Member$}=items(sys_ui_f_field)
    const {Granted$, Active$}=items(sys_ui_f_field_check_box)
    const {Summary$}=items(sys_ui_f_field_label)
    f.set_main_item_$(Permissions$)

    const permission=()=>getRef$(rest_access_permission,Permissions$.current_data$?.ref$?.ref_guid_$)
    const group=()=>getRef$(rest_access_group,Groups$.current_data$?.ref$?.ref_guid_$)
    const global=()=>sameRef$(permission(),rest_access_permission.edit_reference$.ref$)
    const selectedGroup=()=>{
        const ref=group()
        if(isEmptyRef$(ref))throw Error("Select a group.")
        return ref
    }
    function scope(){
        const scoped=!global()
        Enterprise$.visible$=scoped
        f.groups$.parameters$.items$.clear()
        f.groups$.set_parameter$("permission",permission())
        if(scoped)f.groups$.set_parameter$("enterprise",f.enterprise$)
    }
    let revision=0
    async function summary(){
        const ticket=++revision
        Summary$.title$="Select an application user to see effective permissions."
        if(isEmptyRef$(f.account$))return
        const request$=JSON.stringify({action:"access",user:f.account$.ref_guid_$})
        const reply=await callCustomTrigger$(trigger.rest_lookup$,rest_lookup.adjust_value$({request$}))
        if(ticket!==revision||f.lifetime_signal_$.aborted)return
        if(!reply.ok)throw operationResponseError$(reply,"Could not read permissions.")
        Summary$.title$="Effective permissions · "+f.account$+"\n"+reply.data.answer$
    }
    function membership(){
        f.members$.set_parameter$("group",group())
    }
    scope()
    membership()
    use$(Permissions$.path$.current_row$,p.enterprise$)(()=>{
        scope()
        void Groups$.refresh_$()
    })
    use$(Groups$.path$.current_row$)(()=>{
        membership()
        void Members$.refresh_$()
    })
    use$(Members$.path$.current_row$)(()=>{
        const member=Members$.current_data$?.member$
        if(member&&!sameRef$(member,f.account$))f.account$=getRef$(app_user,member.ref_guid_$)
    })
    use$(p.account$)(()=>{void summary()})
    async function refresh(){
        await Groups$.refresh_$()
        membership()
        await Members$.refresh_$()
        await summary()
    }
    async function create(){
        const name=f.group_name$.trim()
        if(!name)throw Error("Enter a group name.")
        const record=rest_access_group.create_new_$()
        record.description$=name
        record.active$=true
        await record.write_$()
        f.group_name$=""
        await Groups$.refresh_$({kind$:"seek",ref$:getRef$(rest_access_group,record.ref$.ref_guid_$)})
    }
    async function changeGroup(edit?:boolean){
        const record=await selectedGroup().get_object_$()
        if(!record)throw Error("Group unavailable.")
        if(edit===undefined)record.active$=!record.active$
        else record.edit_reference$=edit
        await record.write_$()
        await refresh()
    }
    async function assign(set:boolean){
        const access_group$=selectedGroup(),permission$=permission(),enterprise$=f.enterprise$
        if(isEmptyRef$(permission$))throw Error("Select a permission.")
        if(global())return changeGroup(set)
        if(isEmptyRef$(enterprise$))throw Error("Select an enterprise.")
        const manager=rest_access_grant.create_record_manager_$({access_group$,permission$,enterprise$})
        if(set)await manager.write_$()
        else{
            if(!await confirmObjectAction$(f,"Remove this assignment and keep the group?","Delete assignment"))return
            await manager.read_$()
            await manager.delete_$()
        }
        await notifyChanged$(rest_access_grant)
        await refresh()
    }
    async function member(add:boolean){
        const access_group$=selectedGroup()
        const member$=add?f.account$:Members$.current_data$?.member$
        if(!member$||isEmptyRef$(member$))throw Error(add?"Choose an application user.":"Select a member.")
        const manager=rest_access_membership.create_record_manager_$({access_group$,member$})
        if(add)await manager.write_$()
        else{
            if(!await confirmObjectAction$(f,"Remove "+member$+" from this group?","Remove member"))return
            await manager.read_$()
            await manager.delete_$()
        }
        await notifyChanged$(rest_access_membership)
        await Members$.refresh_$()
        f.account$=member$
        await summary()
    }
    return <Form$ group$={ui_enum_child_form_items_group.vertical$}>
        <Content$ group$={ui_enum_child_form_items_group.horizontal$} vertical_stretch$ horizontal_stretch$>
            <Permissions$ data_path$={p.permissions$} read_only$ horizontal_stretch$ vertical_stretch$>
                <Permission$ title$="Permission" data_path$={Permissions$.rowPath_$.description$}/>
            </Permissions$>
            <Grants$ group$={ui_enum_child_form_items_group.vertical$} horizontal_stretch$ vertical_stretch$>
                <Enterprise$ data_path$={p.enterprise$}/>
                <Assignments$ auto_fill$={false}>
                    <Set$ command$={formCommand$("Set",()=>assign(true))}/>
                    <Delete$ command$={formCommand$("Delete",()=>assign(false))}/>
                    <Toggle$ command$={formCommand$("Activate / deactivate",()=>changeGroup())}/>
                </Assignments$>
                <Groups$ data_path$={p.groups$} read_only$ horizontal_stretch$ vertical_stretch$>
                    <Granted$ title$="Assigned" data_path$={Groups$.rowPath_$.has_grant$}/>
                    <Group$ title$="Access group" data_path$={Groups$.rowPath_$.description$}/>
                    <Active$ title$="Active" data_path$={Groups$.rowPath_$.active$}/>
                </Groups$>
                <Name$ data_path$={p.group_name$}/>
                <Creation$ auto_fill$={false}><Create$ command$={formCommand$("Create group",create)}/></Creation$>
            </Grants$>
            <People$ group$={ui_enum_child_form_items_group.vertical$} horizontal_stretch$ vertical_stretch$>
                <Account$ data_path$={p.account$}/>
                <Membership$ auto_fill$={false}>
                    <Add$ command$={formCommand$("Add member",()=>member(true))}/>
                    <Remove$ command$={formCommand$("Remove member",()=>member(false))}/>
                    <Refresh$ command$={formCommand$("Refresh",refresh)}/>
                </Membership$>
                <Members$ data_path$={p.members$} read_only$ horizontal_stretch$ vertical_stretch$>
                    <Member$ title$="Members of selected group" data_path$={Members$.rowPath_$.member$}/>
                </Members$>
            </People$>
        </Content$>
        <Summary$ title$="Select an application user to see effective permissions."/>
    </Form$>
}
