import {md_form} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, BL, MU, RU, SpecChildren, SpecCommands, SpecFields, SpecTypes, SpecValues, U} from "typeser/types";
import type {FForm, Sys_ui_event} from "typeser/ui";
import {rest_setup, trigger, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_attachment, rest_attachment_owner, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_department, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_issue_method, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_document, rest_report_node, rest_report_request, rest_report_result, rest_report_type, rest_report_variant, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_stock_section, rest_subsystems, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_uom, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_warehouse, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods} from "../md";
import * as model from "../md";
import {batches, version} from "../../../setup/plan";
import {sys_ui_f_button, sys_ui_f_field_label, sys_ui_f_group_command_bar} from "src/platform/ui/model/ui-items";
import {formCommand$} from "typeser/commands";
import {callCustomTrigger$} from "src/platform/runtime/custom-trigger-runtime";
import {operationResponseError$} from "src/platform/runtime/operation-messages";
import {formApplicationContext$} from "src/platform/runtime/application-context";
import {gAllOpenForms} from "src/platform/runtime/globals";
import type {RuntimeForm} from "src/platform/ui/form/runtime-form";
import type {app_manager} from "typeser/app-manager";
import {Decoration} from "typeser/ui/decoration";
import type {Ref} from "typeser/ref";

// auto code here:
/*<<MD*/
export type Form = typeof rest_home
export class rest_home extends md_form {
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({route_path$: "home", main_home_form$: true, code$: 115, description$: "Home"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
function FormJSX(form: FForm<Form>) {
    const {Form$, createMaterializedItems_$} = form
    const {Heading$, Status$} = createMaterializedItems_$(sys_ui_f_field_label)
    const {Feedback$} = createMaterializedItems_$(Decoration)
    const {Actions$} = createMaterializedItems_$(sys_ui_f_group_command_bar)
    const {Small$, Large$, Resume$, Pause$, Refresh$} = createMaterializedItems_$(sys_ui_f_button)
    const manager = form.layout_states_$?.manager$ as FForm<typeof app_manager> | undefined
    const init = manager && formApplicationContext$(form)?.init$
    if (manager && init?.application_sites.some(site => site.site_id === 2 && site.request_mode === "www" && new URL(site.url).origin === window.location.origin)) {
        if (init.real_email !== "<undefined>") return <Form$><Heading$ title$="Restaurant demo"/></Form$>
        const {Guest$, Reader$, Writer$, Editor$} = createMaterializedItems_$(sys_ui_f_button)
        const role = init.email === "reader@example.invalid" ? "Reader E1" :
            init.email === "mixed@example.invalid" ? "Writer E2" :
            init.email === "editor@example.invalid" ? "Reference editor" : "Guest"
        const choose = (title: string, account?: string) => formCommand$(title, async () => {
            const pending = Array.from(gAllOpenForms as Set<RuntimeForm<any>>).some(open =>
                open.layout_states_$.manager$ === manager && (open.modified$ || open.layout_states_$.blocked$ ||
                    open.row_pending_$() || open.fill_check_state_$.check_request$ || open.fill_check_state_$.accept_request$))
            if (pending || manager.long_operation_active$) {
                Status$.title$ = "Finish pending work and discard unsaved edits before switching."
                return
            }
            if (!manager.navigate_$ || !await manager.navigate_$("/home")) return
            const url = new URL("/home",window.location.origin)
            if (account) url.searchParams.set("by_user",account+"@example.invalid")
            window.location.assign(url.href)
        })
        return <Form$>
            <Heading$ markdown$ title$={"# Restaurant\n\nActing as " + role}/>
            <Actions$ auto_fill$={false} hide_all_actions$>
                <Guest$ command$={choose("Guest")}/>
                <Reader$ command$={choose("Reader E1","reader")}/>
                <Writer$ command$={choose("Writer E2","mixed")}/>
                <Editor$ command$={choose("Reference editor","editor")}/>
            </Actions$>
            <Status$ markdown$/>
        </Form$>
    }
    let state: rest_setup | undefined
    let busy = false
    let paused = false
    function render() {
        const allowed = !busy && !!state?.allowed$
        const pending = !!state && state.loaded$ > 0 && state.loaded$ < state.planned$
        Small$.enabled$ = allowed && (!pending || !state?.large$)
        Large$.enabled$ = allowed && (!pending || !!state?.large$)
        Resume$.enabled$ = allowed && pending
        Pause$.enabled$ = busy && !paused
        Refresh$.enabled$ = !busy
        if (!state) return
        const name = state.large$ ? "Large" : "Small"
        Status$.title$ = state.allowed$
            ? [name, state.revision$, state.stage$, state.loaded$ + " of " + state.planned$ + " records",
                pending ? "Resume available" : ""].filter(Boolean).join(" · ")
            : state.stage$
    }
    async function request(large=false, batch=0, payload="") {
        const input = rest_setup.adjust_value$({large$:large, batch$:batch, payload$:payload,
            expected$:state?.loaded$ ?? 0, revision$:version})
        const reply = await callCustomTrigger$(trigger.rest_load$,input)
        if (!reply.ok) throw operationResponseError$({msg:reply.msg},"Initial setup failed.")
        state = reply.data
        if (!form.lifetime_signal_$.aborted) render()
        return state
    }
    async function run(large?:boolean) {
        if (busy) return
        busy = true
        paused = false
        Feedback$.title$ = "Reading server status…"
        render()
        try {
            const initial = await request()
            if (form.lifetime_signal_$.aborted) return
            Feedback$.title$ = ""
            if (large===undefined || !initial.allowed$) return
            let chunk = 0
            for (const payload of batches(model,large)) {
                if (paused || form.lifetime_signal_$.aborted) break
                Feedback$.title$ = (++chunk <= initial.batch$ ? "Verifying" : "Loading") + " batch " + chunk + "…"
                await request(large,chunk,payload)
            }
            if (!form.lifetime_signal_$.aborted) Feedback$.title$ = paused ? "Paused after a confirmed batch."
                : !large && initial.large$ ? "Small is already included in Large." : "All records confirmed."
        } catch (error) {
            if (form.lifetime_signal_$.aborted) return
            Feedback$.title$ = error instanceof Error ? error.message : String(error)
            try { await request() }
            catch { state=undefined; Status$.title$="Server status unavailable. Refresh before resuming." }
        } finally {
            busy = false
            if (!form.lifetime_signal_$.aborted) render()
        }
    }
    void run()
    return <Form$>
        <Heading$ markdown$ title$={"# Restaurant\n\n## Initial setup\n\nSmall covers January 2025 with 60 items and 40 unposted documents. Large includes Small and covers 2025 with 3,600 items and 10,000 unposted documents. Repeating a load verifies saved records."}/>
        <Status$ markdown$/>
        <Actions$ auto_fill$={false} hide_all_actions$>
            <Small$ command$={formCommand$("Load small data",()=>run(false))}/>
            <Large$ command$={formCommand$("Load large data",()=>run(true))}/>
            <Resume$ command$={formCommand$("Resume",()=>run(state?.large$))}/>
            <Pause$ command$={formCommand$("Pause",()=>{paused=true; render()})}/>
            <Refresh$ command$={formCommand$("Refresh status",()=>run())}/>
        </Actions$>
        <Feedback$/>
    </Form$>
}
