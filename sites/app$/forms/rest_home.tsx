import {attr_tree, md_form} from "typeser";
import type {MdModelClassSpec, SpecFields, SpecStatic, SpecStaticValues, BL, MU, RU, SpecChildren, SpecCommands, SpecTypes, SpecValues, U} from "typeser/types";
import type {FForm, Sys_ui_event} from "typeser/ui";
import type {attr_tree_wrapper} from "typeser/tree-wrappers";
import {rest_report_node, rest_report_request, rest_report_variant, trigger, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_attachment, rest_attachment_owner, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_department, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_document, rest_report_result, rest_report_type, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_stock_section, rest_subsystems, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_uom, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_warehouse, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods} from "../md";
import {sys_ui_f_button, sys_ui_f_field, sys_ui_f_field_label, sys_ui_f_group_page, sys_ui_f_group_pages, sys_ui_f_group_usual, sys_ui_f_table_view} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import {formCommand$, withObjectCommandErrors$} from "typeser/commands";
import {sameRef$, type Ref} from "typeser/ref";
import {errorMessage$} from "typeser/utils";
import {callCustomTrigger$} from "src/platform/runtime/custom-trigger-runtime";
import {operationResponseError$} from "src/platform/runtime/operation-messages";
import {openReferenceObject$, referenceWindow$} from "src/platform/ui/form/reference-tools";
import {allTime, interval} from "../../../shared-ui/reports";
import {rest_sales_profit} from "./rest_sales_profit";
import {rest_stock_statement} from "./rest_stock_statement";
import {formApplicationContext$} from "src/platform/runtime/application-context";
import {gAllOpenForms} from "src/platform/runtime/globals";
import type {RuntimeForm} from "src/platform/ui/form/runtime-form";
import type {app_manager} from "typeser/app-manager";

// auto code here:
/*<<MD*/
export type Form = typeof rest_home
export class rest_home extends md_form {
    declare batches$: attr_tree_wrapper<rest_report_node>
    declare products$: attr_tree_wrapper<rest_report_node>
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({route_path$: "home", main_home_form$: true, code$: 115, description$: "Home"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({batches$: {role: attr_tree, type: rest_report_node, code$: 2, description$: "Production batches"}, products$: {role: attr_tree, type: rest_report_node, code$: 1, description$: "Products"}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
function FormJSX(form: FForm<Form>) {
    const {Form$, createMaterializedItems_$: items} = form
    const {Page$, Story$, StoryLinks$, SummaryHead$, Totals$, Revenue$, Cost$, Profit$} = items(sys_ui_f_group_usual)
    const {Workspace$, Sales$, Trace$, Breakdown$, Links$, Legacy$, Roles$, Switcher$, LocalRun$} = items(sys_ui_f_group_usual)
    const {Title$} = items(sys_ui_f_field_label)
    const {LegacyText$, Acting$, Alert$, Status$, StoryText$, TraceText$} = items(Decoration)
    const {Kicker$, GitHub$, Platform$, Setup$, Branch$, Period$, Amount$, Spent$, Earned$, RevenueLabel$, CostLabel$, ProfitLabel$} = items(Decoration)
    const {SoldLabel$, Hint$, Name$, Question$, Lines$, Prices$, Intro$, Explore$, DemoInfo$, AllSales$} = items(Decoration)
    const {WriteInfo$, Docker$, Package$} = items(Decoration)
    const {OpenOutput$, OpenReturn$, Preparation$, WriteOff$, Stock$, Details$, Refresh$} = items(sys_ui_f_button)
    const {Guest$, Reader$, Writer$, Editor$} = items(sys_ui_f_button)
    const {Products$} = items(sys_ui_f_table_view<typeof form.products$>)
    const {Tabs$} = items(sys_ui_f_group_pages)
    const {ProductionPage$, SalesPage$} = items(sys_ui_f_group_page)
    const {BatchTotals$, BatchNumber$, PrepCost$, OutputCost$, BatchWorkspace$, Kitchen$, BatchDetail$, Ingredients$, BatchLinks$} = items(sys_ui_f_group_usual)
    const {BatchesLabel$, BatchCount$, PrepLabel$, PrepTotal$, OutputLabel$, OutputTotal$, NoBatches$, NoSales$, SelectedLine$} = items(Decoration)
    const {BatchLabel$, BatchHint$, Stages$, BatchName$, BatchQuestion$, BatchInfo$, InputNames$, InputPrices$} = items(Decoration)
    const {Batches$} = items(sys_ui_f_table_view<typeof form.batches$>)
    const {OpenBatch$, BatchStock$, OpenLine$} = items(sys_ui_f_button)
    const {Item$, Source$, Turnover$, Expense$, Dish$, Stage$, Made$, BatchCost$} = items(sys_ui_f_field)
    const dockerGuide = "https://github.com/tspoh/TypeSer/blob/main/docs/docker-dev.md#choose-a-configuration"
    const manager = form.layout_states_$?.manager$ as FForm<typeof app_manager> | undefined
    if (manager && manager.nav_tree_open$ === null) {
        manager.nav_tree_open$ = true
        manager.open_navigation_if_docked_$()
    }
    const init = manager && formApplicationContext$(form)?.init$
    const demo = !!init?.application_sites.some(site => site.site_id === 2 && site.request_mode === "www" && new URL(site.url).origin === window.location.origin)
    const showRoles = demo && init?.real_email === "<undefined>"
    const role = init?.email === "reader@example.invalid" ? "Reader E1" :
        init?.email === "mixed@example.invalid" ? "Writer E2" :
        init?.email === "editor@example.invalid" ? "Reference editor" : "Guest"
    const choose = (title: string, account?: string) => formCommand$(title, async () => {
        if (!manager || !showRoles) return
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

    const currency = new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})
    const money = (n:number) => (demo ? "$" : "")+currency.format(n)
    const quantity = (n:number) => n.toLocaleString("en-US",{maximumFractionDigits:6})
    const period = allTime()
    let data: rest_report_node[] = []
    let sales: rest_report_node[] = []
    let batches: rest_report_node[] = []
    let output: rest_report_node | undefined
    let returned: rest_report_node | undefined
    let preparation: rest_report_node | undefined
    let waste: rest_report_node | undefined

    const single = (rows:rest_report_node[]) => rows.length === 1 ? rows[0] : undefined
    const sum = (rows:rest_report_node[],value:(row:rest_report_node)=>number) =>
        rows.reduce((total,row)=>total+value(row),0)
    const cost = (row:rest_report_node) => row.cost$
    const inputs = (row:rest_report_node) => data.filter(n=>n.source$==="Input" && sameRef$(n.document$,row.document$))
        .sort((a,b)=>b.cost$-a.cost$)
    const outlet = (row:rest_report_node) => data.find(n=>n.source$==="Branch" && sameRef$(row.enterprise$,n.enterprise$))?.caption$
    const breakdown = (names:typeof Lines$,values:typeof Prices$,rows:{caption:string,cost:number}[]) => {
        names.title$ = rows.map(r=>r.caption).join("\n")
        values.title$ = rows.map(r=>money(r.cost)).join("\n")
    }
    function batchDetail() {
        const current = Batches$.current_data$
        BatchDetail$.visible$ = !!current
        if (!current) return
        const parts = inputs(current)
        const shared = batches.filter(n=>sameRef$(n.document$,current.document$)).length>1
        BatchName$.title$ = current.caption$
        BatchQuestion$.title$ = shared ? "Shared inputs for this batch" : "Where did "+money(current.cost$)+" go?"
        breakdown(InputNames$,InputPrices$,parts.map(n=>({caption:n.caption$,cost:n.cost$})))
        Ingredients$.visible$ = parts.length>0
        BatchInfo$.title$ = [
            outlet(current),
            quantity(current.produced$)+" made · "+money(current.cost$)+" total",
            current.source$==="Prep" ? "Prepared for stock" : "Issued against sales",
        ].join("\n")
    }
    function saleDetail() {
        const current = Products$.current_data$
        Trace$.visible$ = !!current
        if (!current) return
        const matches = (row:rest_report_node) => sameRef$(row.enterprise$,current.enterprise$) && sameRef$(row.sku$,current.sku$)
        const rows = sales.filter(row=>matches(row) && sameRef$(row.department$,current.department$))
        const sold = sum(rows,n=>n.sold$)
        const expense = sum(rows,cost)
        const balance = data.find(n=>n.source$==="Balance" && matches(n))
        output = single(rows.filter(n=>n.source$==="Output"))
        returned = single(rows.filter(n=>n.source$==="Return"))
        preparation = single(data.filter(n=>n.source$==="Prep" && matches(n)))
        waste = single(data.filter(n=>n.source$==="Write-off" && matches(n)))
        OpenOutput$.visible$ = !!output && current.source$!=="Output"
        OpenReturn$.visible$ = !!returned && current.source$!=="Return"
        Preparation$.visible$ = WriteOff$.visible$ = false
        Name$.title$ = current.caption$
        Question$.title$ = "Where did "+money(expense)+" go?"
        const facts = [quantity(sold)+" sold · "+money(sum(rows,n=>n.profit$))+" gross profit"]
        if (returned) facts.push(quantity(sold-returned.sold$)+" shipped · "+quantity(-returned.sold$)+" returned · "+money(-returned.revenue$)+" credited")
        // Only explain the full batch when the units and costs reconcile.
        const parts = output && batches.filter(n=>sameRef$(n.document$,output?.document$)).length===1 ? inputs(output) : []
        const costs = rows.filter(n=>n.cost$!==0)
        let lines = costs.length===1 && output && parts.length && Math.round(sum(parts,cost)*100)===Math.round(expense*100)
            ? parts.map(n=>({caption:n.caption$,cost:n.cost$}))
            : costs.map(n=>({caption:n.source$,cost:n.cost$}))
        if (output && preparation && waste && balance && output.produced$===sold &&
            Math.round((sold+waste.produced$+balance.produced$)*1e6)===Math.round(preparation.produced$*1e6) &&
            Math.round((expense+waste.cost$+balance.cost$)*100)===Math.round(preparation.cost$*100)) {
            Question$.title$ = "Where did all "+quantity(preparation.produced$)+" go?"
            lines = [
                {caption:quantity(preparation.produced$)+" prepared", cost:preparation.cost$},
                {caption:quantity(sold)+" sold", cost:expense},
                {caption:quantity(waste.produced$)+" written off", cost:waste.cost$},
                {caption:quantity(balance.produced$)+" left in stock", cost:balance.cost$},
            ]
            Preparation$.visible$ = WriteOff$.visible$ = true
        } else if (balance) facts.push(quantity(balance.produced$)+" left in stock · "+money(balance.cost$))
        breakdown(Lines$,Prices$,lines)
        Breakdown$.visible$ = !!lines.length
        TraceText$.title$ = facts.join("\n")
        SelectedLine$.title$ = [outlet(current),current.source$+" · "+quantity(current.sold$ || current.produced$)].join(" · ")
    }
    form.use$(Batches$.path$.current_data$)(batchDetail)
    form.use$(Products$.path$.current_data$)(saleDetail)

    function populate(grid:typeof Products$,table:typeof form.products$,rows:rest_report_node[],preferred:(r:rest_report_node)=>boolean) {
        const previous = grid.current_data$?.path_key$
        table.clear()
        for (const row of rows) table.addLast({
            path_key$:row.path_key$, caption$:row.caption$, enterprise$:row.enterprise$,
            department$:row.department$, sku$:row.sku$, sold$:row.sold$, produced$:row.produced$,
            revenue$:row.revenue$, cost$:row.cost$, profit$:row.profit$, document$:row.document$, source$:row.source$,
        })
        grid.class_name$ = rows.length<=4 ? "rh-grid rh-short" : rows.length<=7 ? "rh-grid rh-medium" : "rh-grid"
        grid.show_pager$ = rows.length>9
        grid.current_row$ = table.find(row=>previous ? row.path_key$===previous : preferred(row)) ?? table.firstRow
    }
    async function load() {
        Refresh$.enabled$ = false
        Tabs$.visible$ = false
        Alert$.title$ = "Loading posted documents…"
        Alert$.visible$ = true
        try {
            const request = rest_report_request.adjust_value$({...interval(period),variant$:rest_report_variant.cost_trace$.ref$})
            const result = await callCustomTrigger$(trigger.rest_report$,request)
            if (form.lifetime_signal_$.aborted) return
            if (!result.ok) throw operationResponseError$({msg:result.msg},"Report unavailable.")
            data = [...result.data.nodes$.iterate()]
            const branches = data.filter(n=>n.source$==="Branch")
            if (!branches.length) {
                Alert$.title$ = "No posted production or sales are visible for this account."
                return
            }
            Branch$.title$ = branches.length===1 ? branches[0].caption$ : "All locations"
            batches = data.filter(n=>n.source$==="Prep" || n.source$==="Output")
            sales = data.filter(n=>["Sale","Shift","Return","Return loss","Output"].includes(n.source$))
            BatchCount$.title$ = quantity(batches.length)
            PrepTotal$.title$ = money(sum(batches.filter(n=>n.source$==="Prep"),cost))
            OutputTotal$.title$ = money(sum(batches.filter(n=>n.source$==="Output"),cost))
            Amount$.title$ = money(sum(sales,n=>n.revenue$))
            Spent$.title$ = money(sum(sales,cost))
            Earned$.title$ = money(sum(sales,n=>n.profit$))
            populate(Batches$,form.batches$,batches,n=>n.caption$==="Flat white")
            populate(Products$,form.products$,sales,n=>n.source$==="Return")
            BatchWorkspace$.visible$ = !!batches.length
            NoBatches$.visible$ = !batches.length
            Workspace$.visible$ = !!sales.length
            NoSales$.visible$ = !sales.length
            Alert$.visible$ = false
            Tabs$.visible$ = true
        } catch (error) {
            if (!form.lifetime_signal_$.aborted) Alert$.title$ = errorMessage$(error)
        } finally {
            if (!form.lifetime_signal_$.aborted) Refresh$.enabled$ = true
        }
    }
    const openDocument = (node?:rest_report_node) => withObjectCommandErrors$(form,async()=>{
        if (node?.document$) await openReferenceObject$(form,node.document$.ref_guid_$)
    })
    async function report(row:rest_report_node | undefined,stock:boolean) {
        if (!row) return
        const options = {...referenceWindow$(form),period,enterprise:row.enterprise$,sku:row.sku$}
        if (stock) await rest_stock_statement.open_$(options)
        else await rest_sales_profit.open_$(options)
    }
    void load()
    return <Form$ title$="Home" auto_title$={false} class_name$="rest-home">
        <Page$ class_name$="rh-page">
            <Story$ class_name$="rh-story">
                <Kicker$ class_name$="rest-eyebrow" title$="TypeSer  /  TypeScript + PostgreSQL"/>
                <Title$ class_name$="rh-title" markdown$ title$="# Rebuild the workflows you need"/>
                <StoryText$ class_name$="rh-story-text" title$="You don’t have to be the original developer. Rewrite a legacy app or reverse-engineer a SaaS workflow by comparing what goes in and what comes out. Use this MIT template to try it on a real example."/>
                <StoryLinks$ class_name$="rh-links">
                    <GitHub$ class_name$="rh-primary" title$="Get the MIT template ↗" link$="https://github.com/tspoh/TypeSer-restaurant" target$="_blank" rel$="noopener noreferrer"/>
                    <Platform$ class_name$="rh-link" title$="TypeSer source ↗" link$="https://github.com/tspoh/TypeSer" target$="_blank" rel$="noopener noreferrer"/>
                    <Setup$ class_name$="rh-link" title$="Run locally ↗" link$={dockerGuide} target$="_blank" rel$="noopener noreferrer"/>
                </StoryLinks$>
            </Story$>
            <SummaryHead$ class_name$="rh-heading">
                <Branch$ class_name$="rh-branch" title$="Restaurant activity"/>
                <Period$ class_name$="rh-period" title$="All time"/>
                <Refresh$ class_name$="rh-refresh" command$={formCommand$("Refresh",load)}/>
            </SummaryHead$>
            <Alert$ class_name$="rh-alert"/>
            <Tabs$ class_name$="rh-tabs" title$="Restaurant activity">
                <ProductionPage$ class_name$="rh-summary" title$="Production">
                    <BatchTotals$ class_name$="rh-totals">
                        <BatchNumber$ class_name$="rh-total"><BatchesLabel$ title$="Batches"/><BatchCount$ class_name$="rh-figure"/></BatchNumber$>
                        <PrepCost$ class_name$="rh-total"><PrepLabel$ title$="Prep cost"/><PrepTotal$ class_name$="rh-figure"/></PrepCost$>
                        <OutputCost$ class_name$="rh-total"><OutputLabel$ title$="Output cost"/><OutputTotal$ class_name$="rh-figure"/></OutputCost$>
                    </BatchTotals$>
                    <NoBatches$ class_name$="rh-alert" title$="No posted batches are visible for this account."/>
                    <BatchWorkspace$ class_name$="rh-workspace">
                        <Kitchen$ class_name$="rh-sales">
                            <BatchLabel$ class_name$="rest-eyebrow" title$="Production by batch"/>
                            <BatchHint$ class_name$="rh-hint" title$="Select a batch to see what went into it."/>
                            <Batches$ data_path$={form.path_$.batches$} read_only$ class_name$="rh-grid"
                                on_selection$={e=>{e.standard_processing$=false;void openDocument(Batches$.current_data$)}}>
                                <Dish$ data_path$={Batches$.rowPath_$.caption$} horizontal_stretch$ width$={6} title$="Item"/>
                                <Stage$ data_path$={Batches$.rowPath_$.source$} width$={5} title$="Stage"/>
                                <Made$ data_path$={Batches$.rowPath_$.produced$} width$={3} title$="Made" custom_table_cell$={(use,r)=>quantity(use(r.produced$)[0])}/>
                                <BatchCost$ data_path$={Batches$.rowPath_$.cost$} width$={4} title$="Cost"/>
                            </Batches$>
                            <Stages$ class_name$="rh-hint" title$="Prep adds to stock. Output records the cost of orders."/>
                        </Kitchen$>
                        <BatchDetail$ class_name$="rh-trace">
                            <BatchName$ class_name$="rest-eyebrow"/>
                            <BatchQuestion$ class_name$="rh-question"/>
                            <Ingredients$ class_name$="rh-breakdown"><InputNames$ class_name$="rh-lines"/><InputPrices$ class_name$="rh-prices"/></Ingredients$>
                            <BatchInfo$ class_name$="rh-facts"/>
                            <BatchLinks$ class_name$="rh-links">
                                <OpenBatch$ class_name$="rh-action" command$={formCommand$("Open batch",()=>openDocument(Batches$.current_data$))}/>
                                <BatchStock$ class_name$="rh-action" command$={formCommand$("Stock",()=>report(Batches$.current_data$,true))}/>
                            </BatchLinks$>
                        </BatchDetail$>
                    </BatchWorkspace$>
                </ProductionPage$>
                <SalesPage$ class_name$="rh-summary" title$="Sales">
                    <Totals$ class_name$="rh-totals">
                        <Revenue$ class_name$="rh-total"><RevenueLabel$ title$="Revenue"/><Amount$ class_name$="rh-figure"/></Revenue$>
                        <Cost$ class_name$="rh-total"><CostLabel$ title$="Cost of sales"/><Spent$ class_name$="rh-figure"/></Cost$>
                        <Profit$ class_name$="rh-total"><ProfitLabel$ title$="Gross profit"/><Earned$ class_name$="rh-figure"/></Profit$>
                    </Totals$>
                    <NoSales$ class_name$="rh-alert" title$="No posted sales are visible for this account."/>
                    <Workspace$ class_name$="rh-workspace">
                        <Sales$ class_name$="rh-sales">
                            <SoldLabel$ class_name$="rest-eyebrow" title$="Sales by document"/>
                            <Hint$ class_name$="rh-hint" title$="Select a row to see the totals for that item."/>
                            <Products$ data_path$={form.path_$.products$} read_only$ class_name$="rh-grid"
                                on_selection$={e=>{e.standard_processing$=false;void openDocument(Products$.current_data$)}}>
                                <Item$ data_path$={Products$.rowPath_$.caption$} horizontal_stretch$ width$={5} title$="Item"/>
                                <Source$ data_path$={Products$.rowPath_$.source$} width$={4} title$="Type"/>
                                <Turnover$ data_path$={Products$.rowPath_$.revenue$} width$={4} title$="Sales"/>
                                <Expense$ data_path$={Products$.rowPath_$.cost$} width$={4} title$="Cost"/>
                            </Products$>
                            <AllSales$ class_name$="rh-link" link$="/sales-profit" onNavigate$={manager?.navigate_$} title$="Full sales report →"/>
                        </Sales$>
                        <Trace$ class_name$="rh-trace">
                            <Name$ class_name$="rest-eyebrow"/>
                            <Question$ class_name$="rh-question"/>
                            <Breakdown$ class_name$="rh-breakdown"><Lines$ class_name$="rh-lines"/><Prices$ class_name$="rh-prices"/></Breakdown$>
                            <TraceText$ class_name$="rh-facts"/>
                            <SelectedLine$ class_name$="rh-selection"/>
                            <Links$ class_name$="rh-links">
                                <OpenLine$ class_name$="rh-action" command$={formCommand$("Open document",()=>openDocument(Products$.current_data$))}/>
                                <OpenOutput$ class_name$="rh-action" command$={formCommand$("Output",()=>openDocument(output))}/>
                                <OpenReturn$ class_name$="rh-action" command$={formCommand$("Return",()=>openDocument(returned))}/>
                                <Preparation$ class_name$="rh-action" command$={formCommand$("Preparation",()=>openDocument(preparation))}/>
                                <WriteOff$ class_name$="rh-action" command$={formCommand$("Write-off",()=>openDocument(waste))}/>
                                <Details$ class_name$="rh-action" command$={formCommand$("Sales report",()=>report(Products$.current_data$,false))}/>
                                <Stock$ class_name$="rh-action" command$={formCommand$("Stock",()=>report(Products$.current_data$,true))}/>
                            </Links$>
                        </Trace$>
                    </Workspace$>
                </SalesPage$>
            </Tabs$>
            <Legacy$ class_name$="rh-legacy">
                <Intro$ class_name$="rh-question" title$="Start with one report you know well"/>
                <LegacyText$ class_name$="rh-copy" title$={"Run the same transactions in both systems and compare the results. The first pass at this restaurant ERP took two days with TypeSer and an AI coding agent.\n\n"+
                    "Borrow a single report or an entire workflow from this demo. You’ll find more working examples in the TypeSer repo, including the Warehouse demo and its Platform features section. Adapt them to build software that fits your business better than the original."}/>
                <Explore$ class_name$="rh-link" title$="Explore the examples ↗" link$="https://typeser.com/demo-features" target$="_blank" rel$="noopener noreferrer"/>
            </Legacy$>
            <Roles$ visible$={showRoles} class_name$="rh-roles">
                <Acting$ class_name$="rh-role-title" title$={"Acting as "+role}/>
                <DemoInfo$ class_name$="rh-hint" title$="Switch roles to see what each user can view. Saving is disabled in this public demo."/>
                <Switcher$ class_name$="rh-links">
                    <Guest$ command$={choose("Guest")}/>
                    <Reader$ command$={choose("Reader E1","reader")}/>
                    <Writer$ command$={choose("Writer E2","mixed")}/>
                    <Editor$ command$={choose("Reference editor","editor")}/>
                </Switcher$>
                <Status$ class_name$="rh-hint"/>
                <WriteInfo$ class_name$="rh-hint" title$="To test who can save and post documents, run Restaurant locally."/>
                <LocalRun$ class_name$="rh-links">
                    <Docker$ class_name$="rh-link" title$="Docker setup ↗" link$={dockerGuide} target$="_blank" rel$="noopener noreferrer"/>
                    <Package$ class_name$="rh-package" title$="TYPESER_DEMO_PACKAGE=@typeser/restaurant@latest"/>
                </LocalRun$>
            </Roles$>
        </Page$>
    </Form$>
}
