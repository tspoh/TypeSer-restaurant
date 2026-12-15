import {formCommand$} from "typeser/commands"
import {withObjectCommandErrors$} from "src/platform/ui/form/standard-object-actions"
import {referenceWindow$} from "src/platform/ui/form/reference-tools"
import type {RuntimeForm} from "src/platform/ui/form/runtime-form"
import type {DynamicViewReport$} from "src/platform/query/dynamic-view-ui"
import type {DocumentJson, Row} from "src/platform/spreadsheet/schema"
import {openPrintPreview$} from "src/platform/spreadsheet/preview-form"
import {formatStandardPeriod$} from "src/platform/ui/field/field-period/standard-period"

import {callCustomTrigger$} from "src/platform/runtime/custom-trigger-runtime"
import {operationResponseError$} from "src/platform/runtime/operation-messages"
import {errorMessage$} from "typeser/utils"
import {rest_report_variant,rest_report_request, type rest_report_node, trigger} from "../md"
import type {attr_tree_wrapper} from "typeser/tree-wrappers"
import type {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui"
import type {sys_ui_f_tree_view} from "typeser/ui-items"

import {resolveStandardPeriod$, sys_standard_period, sys_standard_period_variant} from "src/platform/ui/field/field-period/standard-period"
import type {DynamicViewTotals$} from "src/platform/query/dynamic-view-ui"
import type {md_dynamic_view} from "src/platform/query/dynamic-view"
import {type Ref,isEmptyRef$,sameRef$} from "typeser/ref"
import type {rest_enterprise} from "../md"

export function allTime() {
    return sys_standard_period.adjust_value$({variant$: sys_standard_period_variant.custom$})
}

// Empty polymorphic references have no wire tag. The path depth still distinguishes
// a selected blank dimension from a dimension outside the selected path.
export function optionalKey(view: md_dynamic_view, name: string, value: Parameters<md_dynamic_view["set_parameter$"]>[1]) {
    if (value != null) {
        view.set_parameter$(name,value)
        return
    }
    const item=view.parameters$.items$.find(row=>row.parameter$.name$===name)
    if (item) item.use$=false
}

export function interval(period: unknown) {
    if (!(period instanceof sys_standard_period)) throw Error("Choose a report period.")
    const {start_date$, end_date$} = resolveStandardPeriod$(period)
    const until = end_date$ ? new Date(end_date$) : new Date("9999-12-31T23:59:59.999Z")
    if (end_date$) until.setUTCHours(23,59,59,999)
    return {since$: start_date$ ?? new Date("0001-01-01T00:00:00.000Z"), until$: until}
}

export function bindPeriod(view: md_dynamic_view, period: unknown, enterprise: Ref<rest_enterprise>) {
    const range = interval(period)
    view.set_parameter$("since",range.since$)
    view.set_parameter$("until",range.until$)
    view.set_parameter$("enterprise",enterprise)
    return range
}

export function margin(profit: number, revenue: number) {
    return revenue ? (100 * profit / revenue).toFixed(2) + "%" : "—"
}

export function describe(result: DynamicViewTotals$ | "loading" | "failed", labels: string[], profit=false) {
    if (result === "loading") return "Loading…"
    if (result === "failed") return "Details unavailable. Refresh to try again."
    if (!result.count$) return "No matching records. Check the period, filters and posting status."
    const sums = result.sums$
    return [result.count$ + " rows", ...labels.map((label,i)=>label+" "+sums[i].toFixed(2)),
        profit && "Margin "+margin(sums[2],sums[0]), result.selection$,
        result.count$>50000 && "Narrow the selection to 50,000 rows before exporting."].filter(Boolean).join(" · ")
}

export type Drill = {
    request: rest_report_request
    node: rest_report_node
    period: sys_standard_period
    settings: ReturnType<sys_ui_f_dynamic_view["browser_query_settings_$"]>
    search: string
}

export function reportController<V extends md_dynamic_view>(
    form: {nodes$: attr_tree_wrapper<rest_report_node>, lifetime_signal_$: AbortSignal, details$: md_dynamic_view},
    tree: Pick<sys_ui_f_tree_view<attr_tree_wrapper<rest_report_node>>, "current_data$" | "current_row$">,
    list: sys_ui_f_dynamic_view<V>,
    status: {title$: string}, totals: {title$: string},
    request: ()=>rest_report_request,
    bind: (node: rest_report_node, request: rest_report_request)=>void,
    panel: {visible$: boolean|null}, pinned?: Drill,
) {
    let revision = 0
    let current: rest_report_request | undefined
    let path: string | undefined
    let selected: rest_report_node | undefined
    const narrow = pinned ? undefined : window.matchMedia?.("(max-width: 820px)")
    function show(node?: rest_report_node, force=false) {
        if (!force && selected===node) return
        selected = node
        if (current) path=node?.path_key$
        const active = !!current && !!node
        status.title$ = active ? node.caption$ : "Choose a group to view details."
        totals.title$ = ""
        panel.visible$ = list.visible$ = active && !narrow?.matches
        if (active) bind(node, current!)
        form.details$.set_parameter$("depth", active ? node.depth$ : 0)
        if (list.visible$ && list.source_$) void list.refresh_$()
    }
    function activate() {
        if (!pinned && current) show(tree.current_data$)
    }
    async function generate() {
        const ticket=++revision
        if (pinned) {
            current=pinned.request
            show(pinned.node,true)
            return
        }
        const previous = path
        current=undefined
        show(undefined,true)
        status.title$="Calculating…"
        try {
            const query=request()
            const variant=query.variant$
            if ((sameRef$(variant,rest_report_variant.origins$.ref$) || sameRef$(variant,rest_report_variant.uses$.ref$)) && isEmptyRef$(query.series$)) {
                form.nodes$.clear()
                status.title$="Choose a series to trace."
                return
            }
            if (sameRef$(variant,rest_report_variant.recipe$.ref$) && (isEmptyRef$(query.enterprise$)||isEmptyRef$(query.warehouse$))) {
                form.nodes$.clear()
                status.title$="Choose an enterprise and warehouse to compare recipes."
                return
            }
            const result=await callCustomTrigger$(trigger.rest_report$,query)
            if (ticket!==revision || form.lifetime_signal_$.aborted) return
            if (!result.ok) throw operationResponseError$({msg:result.msg},"Report unavailable.")
            form.nodes$=result.data.nodes$
            const row = previous?.startsWith(query.variant$.ref_guid_$+"/") ? Array.from(form.nodes$.iterate()).find(r=>r.path_key$===previous) : form.nodes$.firstRow
            tree.current_row$=row
            current=query
            show(row,true)
            if (!form.nodes$.length) status.title$="No matching records. Check the period, filters and posting status."
        } catch(error) {
            if (ticket!==revision || form.lifetime_signal_$.aborted) return
            form.nodes$.clear()
            status.title$=errorMessage$(error)
        }
    }
    if (narrow) {
        const resize=()=>show(selected,true)
        narrow.addEventListener("change",resize)
        form.lifetime_signal_$.addEventListener("abort",()=>narrow.removeEventListener("change",resize),{once:true})
    }
    return {activate,generate, drill(period:unknown) {
        if (!current || !selected || !(period instanceof sys_standard_period)) return
        return {request:current,node:selected,period,settings:list.browser_query_settings_$(),search:list.search_state_$.text$}
    }}
}


export function printDetails(form: RuntimeForm<any>, title: string, period: ()=>unknown,
                             read: ()=>Promise<DynamicViewReport$>, active: ()=>boolean, group?: ()=>string) {
    return formCommand$("Print / XLSX",async()=>{
        await withObjectCommandErrors$(form,async()=>{
            if (!active()) throw Error("Open details and wait for the list to load.")
            const date=period()
            const heading=[date instanceof sys_standard_period && formatStandardPeriod$(date,new Date(),"All time"),group?.()]
            const report=await read()
            if (form.lifetime_signal_$.aborted || !active()) return
            const rows: Row[]=[]
            function append(values: readonly (string|number)[], format=0, span=1) {
                rows.push({r:rows.length+1, height_mm:format?9:7, column_format_set_id:0,
                    cells:values.map((raw,i)=>({c:i+1,col_span:span,format,text:String(raw),
                        value:typeof raw==="number"?{kind:"number" as const,raw}:{kind:"string" as const,raw}}))})
            }
            append([title],1,report.columns$.length)
            append([[...heading,report.selection$,report.count$+" rows"].filter(Boolean).join(" · ")],0,report.columns$.length)
            append(report.columns$.map(c=>c.title$),1)
            for (const row of report.rows$) append(row)
            if(report.sums$.length) append(report.columns$.map(c=>c.sum$??""),1)
            const document: DocumentJson={
                schema_version:1,kind:"document",title,
                page_settings:{paper_size:"a4",orientation:"landscape",fit_to_page:true,repeat_rows:{from:3,to:3},
                    margins_mm:{top:10,bottom:10,left:10,right:10}},
                view_settings:{read_only:true,fixed_top_rows:3,fixed_left_cols:0},
                fonts:[{family:"Arial",size_pt:9},{family:"Arial",size_pt:10,bold:true}],
                borders:[{}],formats:[{font:0,border:0},{font:1,border:0,back_color:"#DEF0EC"}],
                column_format_sets:[{default_col_width_mm:34,columns:{}}],rows,drawings:[],named_areas:[],
                row_groups:[],column_groups:[],vertical_breaks:[]
            }
            await openPrintPreview$({...referenceWindow$(form),title$:title,sheets$:[{document}]})
        },"Print details")
    })
}
