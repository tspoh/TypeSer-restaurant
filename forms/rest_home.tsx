import {attr_tree, md_form} from "typeser";
import type {MdModelClassSpec, SpecFields, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import type {attr_tree_wrapper} from "typeser/tree-wrappers";
import {app_site, rest_report_node, rest_report_request, rest_report_variant, trigger} from "../md";
import {sys_ui_f_button, sys_ui_f_field, sys_ui_f_field_label, sys_ui_f_group_page, sys_ui_f_group_pages, sys_ui_f_group_usual, sys_ui_f_table_view} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import {formCommand$, withObjectCommandErrors$} from "typeser/commands";
import {sameRef$} from "typeser/ref";
import {errorMessage$} from "typeser/utils";
import {callCustomTrigger$} from "src/platform/runtime/custom-trigger-runtime";
import {operationResponseError$} from "src/platform/runtime/operation-messages";
import {openReferenceObject$, referenceWindow$} from "src/platform/ui/form/reference-tools";
import {allTime, interval} from "../shared-ui/reports";
import {rest_sales_profit} from "./rest_sales_profit";
import {rest_stock_statement} from "./rest_stock_statement";
import {formApplicationContext$} from "src/platform/runtime/application-context";
import {gAllOpenForms} from "src/platform/runtime/globals";
import type {RuntimeForm} from "src/platform/ui/form/runtime-form";
import type {app_manager} from "typeser/app-manager";

// auto code here:
/*<<MD*/
export type Form = typeof rest_home;
export class rest_home extends md_form {
    declare static readonly render_form_$: typeof FormJSX;
    declare batches$: attr_tree_wrapper<rest_report_node>;
    declare products$: attr_tree_wrapper<rest_report_node>;
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({code$: 115, description$: "Home", route_path$: "home", sites$: [app_site.app$], main_home_form$: true} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            batches$: {role: attr_tree, type: rest_report_node, code$: 2, description$: "Production batches"},
            products$: {role: attr_tree, type: rest_report_node, code$: 1, description$: "Products"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>;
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
