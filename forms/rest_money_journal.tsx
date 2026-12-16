import {attr_dynamic_view, attr_ref, attr_ref_union, attr_scalar, attr_tree, attr_unknown, md_form, sys_include_in_interface, sys_bool, sys_string, sys_timestamp} from "typeser";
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
import {app_site, rest_subsystems, rest_amount, rest_cash_flow_item, rest_cash_location_ref, rest_cash_operation, rest_currency, rest_enterprise, rest_organization, rest_partner, rest_report_document} from "../md";
import {rest_document_movements} from "./rest_document_movements";
import {printDetails, allTime, bindPeriod, describe} from "../shared-ui/reports";
import {sys_standard_period} from "src/platform/ui/field/field-period/standard-period";

// auto code here:
/*<<MD*/
function details$() {
    return {
        ref$: "00000000-0000-0000-0000-0003020affec",
        custom_query$: true,
        query_language$: q_dynamic_query_language.sql$,
        key_type$: q_dynamic_list_key_type.row_key$,
        key_fields$: [{path$: [1]}],
        fields$: [
            {field$: {field$: keyNames$.document$ as "document$", title$: "Document", value_role$: attr_ref_union, value_type$: rest_report_document}},
            {field$: {field$: keyNames$.moment$ as "moment$", title$: "Date", value_role$: attr_scalar, value_type$: sys_timestamp}},
            {field$: {field$: keyNames$.number$ as "number$", title$: "Number", value_role$: attr_scalar, value_type$: sys_string}},
            {field$: {field$: keyNames$.kind$ as "kind$", title$: "Kind", value_role$: attr_scalar, value_type$: sys_string}},
            {field$: {field$: keyNames$.state$ as "state$", title$: "State", value_role$: attr_scalar, value_type$: sys_string}},
            {field$: {field$: keyNames$.enterprise$ as "enterprise$", title$: "Enterprise", value_role$: attr_ref, value_type$: rest_enterprise}},
            {field$: {field$: keyNames$.organization$ as "organization$", title$: "Legal entity", value_role$: attr_ref, value_type$: rest_organization}},
            {field$: {field$: keyNames$.location$ as "location$", title$: "Location", value_role$: attr_ref_union, value_type$: rest_cash_location_ref}},
            {field$: {field$: keyNames$.cash$ as "cash$", title$: "Cash", value_role$: attr_scalar, value_type$: sys_bool}},
            {field$: {field$: keyNames$.operation$ as "operation$", title$: "Operation", value_role$: attr_ref_union, value_type$: rest_cash_operation}},
            {field$: {field$: keyNames$.cash_item$ as "cash_item$", title$: "Cash item", value_role$: attr_ref, value_type$: rest_cash_flow_item}},
            {field$: {field$: keyNames$.partner$ as "partner$", title$: "Partner", value_role$: attr_ref, value_type$: rest_partner}},
            {field$: {field$: keyNames$.basis$ as "basis$", title$: "Basis", value_role$: attr_ref_union, value_type$: rest_report_document}},
            {field$: {field$: keyNames$.currency$ as "currency$", title$: "Currency", value_role$: attr_ref, value_type$: rest_currency}},
            {field$: {field$: keyNames$.incoming$ as "incoming$", title$: "Incoming", value_role$: attr_scalar, value_type$: rest_amount}},
            {field$: {field$: keyNames$.outgoing$ as "outgoing$", title$: "Outgoing", value_role$: attr_scalar, value_type$: rest_amount}}
        ],
        settings$: [],
        data_parameters$: [
            {name$: "enterprise", value_type$: rest_enterprise},
            {name$: "since", value_type$: sys_timestamp},
            {name$: "until", value_type$: sys_timestamp}
        ],
        ...__IS_DEV__ ? {
            query_text$: /* language=SQL */ `SELECT r.document$::rest_report_document AS document$,
       r.moment$::sys_timestamp AS moment$,
       r.number$::sys_string AS number$,
       r.kind$::sys_string AS kind$,
       r.state$::sys_string AS state$,
       r.enterprise$::rest_enterprise$_ref AS enterprise$,
       r.organization$::rest_organization$_ref AS organization$,
       r.location$::rest_cash_location_ref AS location$,
       r.cash$::sys_bool AS cash$,
       r.operation$::rest_cash_operation AS operation$,
       r.cash_item$::rest_cash_flow_item$_ref AS cash_item$,
       r.partner$::rest_partner$_ref AS partner$,
       r.basis$::rest_report_document AS basis$,
       r.currency$::rest_currency$_ref AS currency$,
       r.incoming$::rest_amount AS incoming$,
       r.outgoing$::rest_amount AS outgoing$
FROM (
    SELECT m.ref$ AS document$, m.date$ AS moment$, m.code$ AS number$, 'Cash in' AS kind$, CASE WHEN m.is_deleted$ THEN 'Marked for deletion' WHEN m.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, m.enterprise$ AS enterprise$, m.organization$ AS organization$, m.cash_location$ AS location$, m.cash$ AS cash$, m.operation$ AS operation$, m.cash_item$ AS cash_item$, m.partner$ AS partner$, b.ref$ AS basis$, m.currency$ AS currency$, m.total$ AS incoming$, 0 AS outgoing$
    FROM rest_cash_in m LEFT JOIN (SELECT ref$ FROM rest_opening UNION ALL SELECT ref$ FROM rest_sale UNION ALL SELECT ref$ FROM rest_shift UNION ALL SELECT ref$ FROM rest_supplier_return UNION ALL SELECT ref$ FROM rest_expense_report UNION ALL SELECT ref$ FROM rest_receipt UNION ALL SELECT ref$ FROM rest_service_receipt UNION ALL SELECT ref$ FROM rest_customer_return UNION ALL SELECT ref$ FROM rest_payroll UNION ALL SELECT ref$ FROM rest_dividends) b ON b.ref$=m.basis$
    WHERE m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
    UNION ALL
    SELECT m.ref$ AS document$, m.date$ AS moment$, m.code$ AS number$, 'Cash out' AS kind$, CASE WHEN m.is_deleted$ THEN 'Marked for deletion' WHEN m.posted$ THEN 'Posted' ELSE 'Draft' END AS state$, m.enterprise$ AS enterprise$, m.organization$ AS organization$, m.cash_location$ AS location$, m.cash$ AS cash$, m.operation$ AS operation$, m.cash_item$ AS cash_item$, m.partner$ AS partner$, b.ref$ AS basis$, m.currency$ AS currency$, 0 AS incoming$, m.total$ AS outgoing$
    FROM rest_cash_out m LEFT JOIN (SELECT ref$ FROM rest_opening UNION ALL SELECT ref$ FROM rest_sale UNION ALL SELECT ref$ FROM rest_shift UNION ALL SELECT ref$ FROM rest_supplier_return UNION ALL SELECT ref$ FROM rest_expense_report UNION ALL SELECT ref$ FROM rest_receipt UNION ALL SELECT ref$ FROM rest_service_receipt UNION ALL SELECT ref$ FROM rest_customer_return UNION ALL SELECT ref$ FROM rest_payroll UNION ALL SELECT ref$ FROM rest_dividends) b ON b.ref$=m.basis$
    WHERE m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
) r`
        } : undefined,
    } as const
}

export type Form = typeof rest_money_journal
export class rest_money_journal extends md_form {
    declare static readonly render_form_$: typeof FormJSX
    declare period$: unknown
    declare enterprise$: Ref<rest_enterprise>
    declare details$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof details$>>>
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({code$: 522, description$: "Money journal", route_path$: "money-journal", include_in_interface$: sys_include_in_interface.yes$, sub_system$: rest_subsystems.money_documents$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            period$: {role: attr_unknown, type: null, code$: 1, description$: "Period"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"},
            details$: {role: attr_dynamic_view, type: details$, code$: 3, description$: "Details"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

export interface rest_money_journal {
    parameters$: Sys_ui_form_parameters & {enterprise?: Ref<rest_enterprise>, period?: sys_standard_period}
}

function FormJSX(f:FForm<Form>) {
    const {Form$,path_$:p,createMaterializedItems_$:items}=f
    const {Filters$}=items(sys_ui_f_group_usual)
    const {Period$}=items(sys_ui_f_field_period)
    const {EnterpriseFilter$}=items(sys_ui_f_field_input)
    const {Actions$}=items(sys_ui_f_group_command_bar)
    const {Generate$, Print$, Refresh$, Open$, Reset$, Movements$}=items(sys_ui_f_button)
    const {Totals$}=items(Decoration)
    const {List$}=items(sys_ui_f_dynamic_view<typeof f.details$>)
    const {Document$, Moment$, Number$, Kind$, State$, Enterprise$, Organization$, Location$, Cash$, Operation$, CashItem$, Partner$, Basis$, Currency$, Incoming$, Outgoing$}=items(sys_ui_f_field)
    f.period$=f.parameters$.period ?? allTime()
    if(f.parameters$.enterprise) f.enterprise$=f.parameters$.enterprise
    function apply() {
        bindPeriod(f.details$,f.period$,f.enterprise$)

    }
    function refresh() {
        apply()
        if (List$.source_$) return List$.refresh_$()
    }
    async function open() {
        const ref=List$.current_data$?.document$
        if (!ref || isEmptyRef$(ref)) return
        await openReferenceObject$(f,ref.ref_guid_$)
        if (!f.lifetime_signal_$.aborted) await refresh()
    }
    function reset() {
        f.details$.settings$.firstRow?.filter$.items$.clear()
        List$.set_search_text_$("")
        return refresh()
    }
    const readReport=List$.bind_report_$(()=>[],result=>{Totals$.title$=describe(result,[])})
    apply()
    f.use$(p.period$,p.enterprise$)(()=>void refresh())
    return <Form$ title$="Money journal" auto_title$={false}>
        <Filters$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ group$={ui_enum_child_form_items_group.horizontal_if_possible$}>
            <Period$ data_path$={p.period$} title$="Period" empty_caption$="All time"/>
            <EnterpriseFilter$ data_path$={p.enterprise$} title$="Enterprise" />
        </Filters$>
        <Actions$ auto_fill$={false}>
            <Generate$ command$={formCommand$("Generate",refresh)}/>
            <Refresh$ command$={formCommand$("Refresh",refresh)}/>
            <Open$ command$={formCommand$("Open",open)}/>
            <Print$ command$={printDetails(f,"Money journal",()=>f.period$,readReport,()=>List$.visible$!==false && !!List$.source_$)}/>
            <Reset$ command$={formCommand$("Reset filters",reset)}/>
            <Movements$ command$={formCommand$("Movements",async()=>{
                const document=List$.current_data$?.document$
                if(document) {const options={...referenceWindow$(f),document}; await rest_document_movements.open_$(options)}
            })}/>
        </Actions$>
        <List$ data_path$={p.details$} read_only$ automatic_object_commands$={false}
            on_selection$={e=>{e.standard_processing$=false;void open()}}
            row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$} horizontal_stretch$ vertical_stretch$>
                <Document$ data_path$={List$.rowPath_$.document$} title$="Document" width$={21}/>
                <Moment$ data_path$={List$.rowPath_$.moment$} title$="Date" width$={14}/>
                <Number$ data_path$={List$.rowPath_$.number$} title$="Number" width$={14}/>
                <Kind$ data_path$={List$.rowPath_$.kind$} title$="Kind" width$={14}/>
                <State$ data_path$={List$.rowPath_$.state$} title$="State" width$={14}/>
                <Enterprise$ data_path$={List$.rowPath_$.enterprise$} title$="Enterprise" width$={14}/>
                <Organization$ data_path$={List$.rowPath_$.organization$} title$="Legal entity" width$={14}/>
                <Location$ data_path$={List$.rowPath_$.location$} title$="Location" width$={14}/>
                <Cash$ data_path$={List$.rowPath_$.cash$} title$="Cash" width$={10}/>
                <Operation$ data_path$={List$.rowPath_$.operation$} title$="Operation" width$={14}/>
                <CashItem$ data_path$={List$.rowPath_$.cash_item$} title$="Cash item" width$={14}/>
                <Partner$ data_path$={List$.rowPath_$.partner$} title$="Partner" width$={14}/>
                <Basis$ data_path$={List$.rowPath_$.basis$} title$="Basis" width$={14}/>
                <Currency$ data_path$={List$.rowPath_$.currency$} title$="Currency" width$={14}/>
                <Incoming$ data_path$={List$.rowPath_$.incoming$} title$="Incoming" width$={10}/>
                <Outgoing$ data_path$={List$.rowPath_$.outgoing$} title$="Outgoing" width$={10}/>
        </List$>
        <Totals$/>
    </Form$>
}
