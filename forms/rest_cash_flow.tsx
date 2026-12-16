import {sys_standard_period} from "src/platform/ui/field/field-period/standard-period";
import {rest_document_movements} from "./rest_document_movements";
import {attr_dynamic_view, attr_ref, attr_ref_union, attr_scalar, attr_tree, attr_unknown, md_form, sys_include_in_interface, sys_integer, sys_string, sys_timestamp} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields, RU} from "typeser/types";
import type {FForm} from "typeser/ui";
import type {attr_tree_wrapper} from "typeser/tree-wrappers";
import {type Ref, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {sys_ui_f_button, sys_ui_f_field, sys_ui_f_field_input, sys_ui_f_field_period, sys_ui_f_group_command_bar, sys_ui_f_group_usual, sys_ui_f_tree_view} from "typeser/ui-items";
import {ui_enum_child_form_items_group, ui_enum_row_actions_show_type, ui_enum_form_item_title_location} from "typeser/ui-enums";
import {Decoration} from "typeser/ui/decoration";
import {type DynamicViewResultRow, md_dynamic_view, q_dynamic_list_key_type, q_dynamic_query_language} from "src/platform/query/dynamic-view";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {keyNames$} from "src/platform/core/key-names";
import {openReferenceObject$, referenceWindow$} from "src/platform/ui/form/reference-tools";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {app_site, rest_subsystems, rest_amount, rest_cash_flow_item, rest_cash_location_ref, rest_currency, rest_enterprise, rest_report_document, rest_report_node, rest_report_request, rest_report_variant, rest_currency_funds} from "../md";
import {printDetails, optionalKey, allTime, interval, reportController, describe, margin, type Drill} from "../shared-ui/reports";

// auto code here:
/*<<MD*/
function details$() {
    return {
        ref$: "00000000-0000-0000-0000-00050217ffec",
        custom_query$: true,
        query_language$: q_dynamic_query_language.sql$,
        key_type$: q_dynamic_list_key_type.row_key$,
        key_fields$: [{path$: [1]}, {path$: [2]}, {path$: [3]}],
        fields$: [{field$: {field$: keyNames$.source$ as "source$", title$: "Source", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.document$ as "document$", title$: "Document", value_role$: attr_ref_union, value_type$: rest_report_document}}, {field$: {field$: keyNames$.line$ as "line$", title$: "Line", source_type$: rest_currency_funds, source_field$: keyNames$.rn$ as "rn$"}}, {field$: {field$: keyNames$.moment$ as "moment$", title$: "Date", source_type$: rest_currency_funds, source_field$: keyNames$.period$ as "period$"}}, {field$: {field$: keyNames$.enterprise$ as "enterprise$", title$: "Enterprise", source_type$: rest_currency_funds}}, {field$: {field$: keyNames$.location$ as "location$", title$: "Location", source_type$: rest_currency_funds, source_field$: keyNames$.cash_location$ as "cash_location$"}}, {field$: {field$: keyNames$.currency$ as "currency$", title$: "Currency", source_type$: rest_currency_funds}}, {field$: {field$: keyNames$.opening$ as "opening$", title$: "Opening", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.inflow$ as "inflow$", title$: "In", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.outflow$ as "outflow$", title$: "Out", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.closing$ as "closing$", title$: "Balance", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.cash_item$ as "cash_item$", title$: "Cash item", source_type$: rest_currency_funds}}, {field$: {field$: keyNames$.foreign_amount$ as "foreign_amount$", title$: "Currency change", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.external_flow$ as "external_flow$", title$: "External flow", value_role$: attr_scalar, value_type$: rest_amount}}],
        settings$: [],
        data_parameters$: [{name$: "enterprise", value_type$: rest_enterprise}, {name$: "since", value_type$: sys_timestamp}, {name$: "until", value_type$: sys_timestamp}, {name$: "variant", value_type$: rest_report_variant}, {name$: "depth", value_type$: sys_integer}, {name$: "node_enterprise", value_type$: rest_enterprise}, {name$: "node_location", value_type$: rest_cash_location_ref}, {name$: "node_currency", value_type$: rest_currency}],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `SELECT m.source$::sys_string AS source$,
       m.document$::rest_report_document AS document$,
       m.line$::sys_integer AS line$,
       m.moment$::sys_timestamp AS moment$,
       m.enterprise$::rest_enterprise$_ref AS enterprise$,
       m.location$::rest_cash_location_ref AS location$,
       m.currency$::rest_currency$_ref AS currency$,
       m.opening$::rest_amount AS opening$,
       m.inflow$::rest_amount AS inflow$,
       m.outflow$::rest_amount AS outflow$,
       m.closing$::rest_amount AS closing$,
       m.cash_item$::rest_cash_flow_item$_ref AS cash_item$,
       m.foreign_amount$::rest_amount AS foreign_amount$,
       m.external_flow$::rest_amount AS external_flow$
FROM (
    SELECT CASE WHEN op.internal THEN 'Transfer' WHEN m.is_debit$ THEN 'Receipt' ELSE 'Payment' END AS source$,m.recorder$ AS document$,m.rn$ AS line$,m.period$ AS moment$,m.enterprise$,
           m.cash_location$ AS location$,m.currency$,m.cash_item$,CASE WHEN m.is_debit$ THEN m.currency_amount$ ELSE -m.currency_amount$ END AS foreign_amount$,
           CASE WHEN op.internal THEN 0 WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END AS external_flow$,
           CASE WHEN m.period$<($2->>'since')::timestamp THEN CASE WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END ELSE 0 END AS opening$,
           CASE WHEN NOT (m.period$<($2->>'since')::timestamp) AND m.is_debit$ THEN m.amount$ ELSE 0 END AS inflow$,
           CASE WHEN NOT (m.period$<($2->>'since')::timestamp) AND NOT m.is_debit$ THEN m.amount$ ELSE 0 END AS outflow$,
           CASE WHEN m.is_debit$ THEN m.amount$ ELSE -m.amount$ END AS closing$
    FROM rest_currency_funds m LEFT JOIN (
        SELECT h.ref$,o.predefined_name$='transfer$' AS internal FROM rest_cash_out h JOIN rest_expense_operation o ON o.ref$=h.operation$
        UNION ALL
        SELECT h.ref$,o.predefined_name$='transfer$' FROM rest_cash_in h JOIN rest_income_operation o ON o.ref$=h.operation$
    ) op ON op.ref$=m.recorder$
    WHERE m.active$ AND m.period$<=($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
) m
WHERE ($2->>'depth')::int BETWEEN 1 AND 3
  AND (($2->>'depth')::int < 1 OR (CASE WHEN m.enterprise$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.enterprise$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_enterprise')::uuid END))
  AND (($2->>'depth')::int < 2 OR (CASE WHEN m.location$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.location$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_location')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_location')::uuid END))
  AND (($2->>'depth')::int < 3 OR (CASE WHEN m.currency$::uuid>'00000000-0000-0000-0000-00000000ffff' THEN m.currency$::uuid END) IS NOT DISTINCT FROM (CASE WHEN ($2->>'node_currency')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'node_currency')::uuid END))`
        }:undefined,
    } as const
}

export type Form = typeof rest_cash_flow
export class rest_cash_flow extends md_form {
    declare static readonly render_form_$: typeof FormJSX
    declare period$: unknown
    declare enterprise$: Ref<rest_enterprise>
    declare variant$: Ref<rest_report_variant>
    declare nodes$: attr_tree_wrapper<rest_report_node>
    declare details$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof details$>>>
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({code$: 535, description$: "Direct cash flow", route_path$: "cash-flow", include_in_interface$: sys_include_in_interface.yes$, sub_system$: rest_subsystems.money_reports$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            period$: {role: attr_unknown, type: null, code$: 1, description$: "Period"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"},
            variant$: {role: attr_ref, type: rest_report_variant, code$: 3, description$: "Variant"},
            nodes$: {role: attr_tree, type: rest_report_node, code$: 4, description$: "Nodes"},
            details$: {role: attr_dynamic_view, type: details$, code$: 5, description$: "Details"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

export interface rest_cash_flow {
    parameters$: Sys_ui_form_parameters & {enterprise?: Ref<rest_enterprise>, period?: sys_standard_period, drill?: Drill, }
}

function FormJSX(f:FForm<Form>) {
    const {Form$,path_$:p,createMaterializedItems_$:items}=f
    const {Filters$, Panels$, Right$}=items(sys_ui_f_group_usual)
    const {Period$}=items(sys_ui_f_field_period)
    const {EnterpriseFilter$}=items(sys_ui_f_field_input)
    const {Actions$}=items(sys_ui_f_group_command_bar)
    const {Generate$, Movements$, Print$, Refresh$, Expand$, Open$, Reset$, }=items(sys_ui_f_button)
    const {Status$, Totals$}=items(Decoration)
    const {Tree$}=items(sys_ui_f_tree_view<typeof f.nodes$>)
    const {List$}=items(sys_ui_f_dynamic_view<typeof f.details$>)
    const {Source$, Document$, Line$, Moment$, Enterprise$, Location$, Currency$, Opening$, Inflow$, Outflow$, Closing$, CashItem$, ForeignAmount$, ExternalFlow$}=items(sys_ui_f_field)
    const {NodeCaption$, NodeOpening$, NodeInflow$, NodeOutflow$, NodeClosing$, Margin$}=items(sys_ui_f_field)
    const pinned=f.parameters$.drill
    f.period$=pinned?.period ?? f.parameters$.period ?? allTime()
    f.enterprise$=pinned?.request.enterprise$ ?? f.parameters$.enterprise ?? f.enterprise$
    f.variant$=pinned?.request.variant$ ?? rest_report_variant.getRef$(rest_report_variant.cash$.ref$.ref_guid_$)

    const request=()=>rest_report_request.adjust_value$({...interval(f.period$),enterprise$:f.enterprise$,variant$:f.variant$,})
    const control=reportController(f,Tree$,List$,Status$,Totals$,request,(node,q)=>{
        f.details$.set_parameter$("enterprise",q.enterprise$)
        f.details$.set_parameter$("since",q.since$)
        f.details$.set_parameter$("until",q.until$)
        f.details$.set_parameter$("variant",q.variant$)
        f.details$.set_parameter$("node_enterprise",node.enterprise$)
        optionalKey(f.details$,"node_location",node.location$)
        f.details$.set_parameter$("node_currency",node.currency$)
    },Right$,pinned)
    f.details$.set_parameter$("depth",0)
    const readReport=List$.bind_report_$(()=>[List$.rowPath_$.opening$, List$.rowPath_$.inflow$, List$.rowPath_$.outflow$, List$.rowPath_$.closing$],result=>{
        Totals$.title$=describe(result,["Opening", "In", "Out", "Balance"],false)
    })
    async function open() {
        const document=List$.current_data$?.document$
        if (!document || isEmptyRef$(document)) return
        await openReferenceObject$(f,document.ref_guid_$)
        if (!f.lifetime_signal_$.aborted) await control.generate()
    }
    async function detach() {
        const drill=control.drill(f.period$)
        if (!drill) return
        const options={...referenceWindow$(f),drill}
        await rest_cash_flow.open_$(options)
        if (!f.lifetime_signal_$.aborted) await control.generate()
    }
    function reset() {
        f.details$.settings$.firstRow?.filter$.items$.clear()
        List$.set_search_text_$("")
        return List$.refresh_$()
    }
    f.use$(Tree$.path$.current_data$)(control.activate)
    f.use$(p.period$,p.variant$,p.enterprise$)(()=>void control.generate())
    if (pinned) List$.before_initial_load$=()=>{
        List$.apply_browser_query_settings_$(pinned.settings)
        if (pinned.search) List$.set_search_text_$(pinned.search)
    }
    void control.generate()
    return <Form$ title$={pinned?"Details":"Direct cash flow"} auto_title$={false}>
        <Filters$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ visible$={!pinned} group$={ui_enum_child_form_items_group.horizontal_if_possible$}>
            <Period$ data_path$={p.period$} title$="Period" empty_caption$="All time"/>
            <EnterpriseFilter$ data_path$={p.enterprise$} title$="Enterprise" />
        </Filters$>
        <Actions$ auto_fill$={false}>
            <Generate$ visible$={!pinned} command$={formCommand$("Generate",control.generate)}/>
            <Refresh$ command$={formCommand$("Refresh",control.generate)}/>
            <Expand$ visible$={!pinned} command$={formCommand$("Open details",detach)}/>
            <Open$ command$={formCommand$("Open document",open)}/>
            <Print$ command$={printDetails(f,"Direct cash flow",()=>f.period$,readReport,()=>List$.visible$!==false && !!List$.source_$,()=>Status$.title$)}/>
            <Reset$ command$={formCommand$("Reset filters",reset)}/>

            <Movements$ command$={formCommand$("Movements",async()=>{
                if (!(f.period$ instanceof sys_standard_period)) return
                const document=List$.current_data$?.document$
                if (!document || isEmptyRef$(document)) return
                const options={...referenceWindow$(f),document}
                await rest_document_movements.open_$(options)
                if (!f.lifetime_signal_$.aborted) await control.generate()
            })}/>
        </Actions$>
        <Status$/>
        <Panels$ group$={ui_enum_child_form_items_group.horizontal$} horizontal_stretch$ vertical_stretch$>
            <Tree$ visible$={!pinned} data_path$={p.nodes$} initial_tree_view_level$={3} read_only$ vertical_stretch$ horizontal_stretch$
                on_selection$={e=>{e.standard_processing$=false;void detach()}}>
                <NodeCaption$ data_path$={Tree$.rowPath_$.caption$} title$="Group" width$={21}/>
                <NodeOpening$ data_path$={Tree$.rowPath_$.opening$} title$="Opening" width$={10}/>
                <NodeInflow$ data_path$={Tree$.rowPath_$.inflow$} title$="In" width$={10}/>
                <NodeOutflow$ data_path$={Tree$.rowPath_$.outflow$} title$="Out" width$={10}/>
                <NodeClosing$ data_path$={Tree$.rowPath_$.closing$} title$="Balance" width$={10}/>

            </Tree$>
            <Right$ horizontal_stretch$ vertical_stretch$>
                <List$ data_path$={p.details$} title$="Details" read_only$ automatic_object_commands$={false}
                    on_selection$={e=>{e.standard_processing$=false;void open()}}
                    row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$} horizontal_stretch$ vertical_stretch$>
                <Source$ data_path$={List$.rowPath_$.source$} title$="Source" width$={14}/>
                <Document$ data_path$={List$.rowPath_$.document$} title$="Document" width$={21}/>
                <Line$ data_path$={List$.rowPath_$.line$} title$="Line" width$={10}/>
                <Moment$ data_path$={List$.rowPath_$.moment$} title$="Date" width$={14}/>
                <Enterprise$ data_path$={List$.rowPath_$.enterprise$} title$="Enterprise" width$={14}/>
                <Location$ data_path$={List$.rowPath_$.location$} title$="Location" width$={14}/>
                <Currency$ data_path$={List$.rowPath_$.currency$} title$="Currency" width$={14}/>
                <Opening$ data_path$={List$.rowPath_$.opening$} title$="Opening" width$={10}/>
                <Inflow$ data_path$={List$.rowPath_$.inflow$} title$="In" width$={10}/>
                <Outflow$ data_path$={List$.rowPath_$.outflow$} title$="Out" width$={10}/>
                <Closing$ data_path$={List$.rowPath_$.closing$} title$="Balance" width$={10}/>
                <CashItem$ data_path$={List$.rowPath_$.cash_item$} title$="Cash item" width$={14}/>
                <ForeignAmount$ data_path$={List$.rowPath_$.foreign_amount$} title$="Currency change" width$={10}/>
                <ExternalFlow$ data_path$={List$.rowPath_$.external_flow$} title$="External flow" width$={10}/>
                </List$>
                <Totals$/>
            </Right$>
        </Panels$>
    </Form$>
}
