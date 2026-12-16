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
import {app_site, rest_subsystems, rest_decimal_6, rest_enterprise, rest_report_document, rest_sku, rest_uom, rest_warehouse, rest_inventory} from "../md";
import {rest_document_movements} from "./rest_document_movements";
import {printDetails, allTime, bindPeriod, describe} from "../shared-ui/reports";
import {sys_standard_period} from "src/platform/ui/field/field-period/standard-period";

// auto code here:
/*<<MD*/
function details$() {
    return {
        ref$: "00000000-0000-0000-0000-00030215ffec",
        custom_query$: true,
        query_language$: q_dynamic_query_language.sql$,
        key_type$: q_dynamic_list_key_type.row_key$,
        key_fields$: [{path$: [1]}, {path$: [2]}],
        fields$: [{field$: {field$: keyNames$.document$ as "document$", title$: "Document", value_role$: attr_ref_union, value_type$: rest_report_document}}, {field$: {field$: keyNames$.line$ as "line$", title$: "Line", value_role$: attr_scalar, value_type$: sys_integer}}, {field$: {field$: keyNames$.moment$ as "moment$", title$: "Moment", value_role$: attr_scalar, value_type$: sys_timestamp}}, {field$: {field$: keyNames$.enterprise$ as "enterprise$", title$: "Enterprise", source_type$: rest_inventory}}, {field$: {field$: keyNames$.warehouse$ as "warehouse$", title$: "Warehouse", source_type$: rest_inventory}}, {field$: {field$: keyNames$.sku$ as "sku$", title$: "Sku", value_role$: attr_ref, value_type$: rest_sku}}, {field$: {field$: keyNames$.unit$ as "unit$", title$: "Unit", value_role$: attr_ref, value_type$: rest_uom}}, {field$: {field$: keyNames$.book$ as "book$", title$: "Book", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.actual$ as "actual$", title$: "Actual", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.surplus$ as "surplus$", title$: "Surplus", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.shortage$ as "shortage$", title$: "Shortage", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.method$ as "method$", title$: "Method", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.posted_change$ as "posted_change$", title$: "Posted change", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.series_change$ as "series_change$", title$: "Series change", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.acts$ as "acts$", title$: "Acts", value_role$: attr_scalar, value_type$: sys_string}}],
        settings$: [],
        data_parameters$: [{name$: "enterprise", value_type$: rest_enterprise}, {name$: "since", value_type$: sys_timestamp}, {name$: "until", value_type$: sys_timestamp}],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `SELECT r.document$::rest_report_document AS document$,
       r.line$::sys_integer AS line$,
       r.moment$::sys_timestamp AS moment$,
       r.enterprise$::rest_enterprise$_ref AS enterprise$,
       r.warehouse$::rest_warehouse$_ref AS warehouse$,
       r.sku$::rest_sku$_ref AS sku$,
       r.unit$::rest_uom$_ref AS unit$,
       r.book$::rest_decimal_6 AS book$,
       r.actual$::rest_decimal_6 AS actual$,
       r.surplus$::rest_decimal_6 AS surplus$,
       r.shortage$::rest_decimal_6 AS shortage$,
       r.method$::sys_string AS method$,
       r.posted_change$::rest_decimal_6 AS posted_change$,
       r.series_change$::rest_decimal_6 AS series_change$,
       r.acts$::sys_string AS acts$
FROM (
    SELECT m.ref$ AS document$,g.ordinality AS line$,m.date$ AS moment$,m.enterprise$,m.warehouse$,g.sku$,g.uom$ AS unit$,
           g.book_quantity$ AS book$,g.actual_quantity$ AS actual$,greatest(0,g.actual_quantity$-g.book_quantity$) AS surplus$,
           greatest(0,g.book_quantity$-g.actual_quantity$) AS shortage$,
           CASE WHEN m.separate_acts$ THEN 'Separate acts' ELSE 'Direct' END AS method$,
           (SELECT sum(CASE WHEN b.is_debit$ THEN b.quantity$ ELSE -b.quantity$ END)
            FROM rest_stock_cost b WHERE b.active$ AND b.recorder$=m.ref$ AND b.line_key$=g.line_key$) AS posted_change$,
           (SELECT sum(CASE WHEN b.is_debit$ THEN b.quantity$ ELSE -b.quantity$ END)
            FROM rest_series_stock b WHERE b.active$ AND b.recorder$=m.ref$ AND b.line_key$=g.line_key$) AS series_change$,
           (SELECT string_agg(kind||code$,', ' ORDER BY kind,code$) FROM (
               SELECT 'Surplus ' AS kind,code$ FROM rest_surplus WHERE inventory$=m.ref$ AND posted$
               UNION ALL SELECT 'Write-off ',code$ FROM rest_write_off WHERE inventory$=m.ref$ AND posted$
           ) linked) AS acts$
    FROM rest_inventory m CROSS JOIN LATERAL unnest(m.stock$) WITH ORDINALITY g
    WHERE m.posted$ AND NOT m.is_deleted$ AND m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
) r`
        }:undefined,
    } as const
}

export type Form = typeof rest_inventory_results
export class rest_inventory_results extends md_form {
    declare static readonly render_form_$: typeof FormJSX
    declare period$: unknown
    declare enterprise$: Ref<rest_enterprise>
    declare details$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof details$>>>
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({code$: 533, description$: "Inventory variances", route_path$: "inventory-results", include_in_interface$: sys_include_in_interface.yes$, sub_system$: rest_subsystems.inventory_reports$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            period$: {role: attr_unknown, type: null, code$: 1, description$: "Period"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"},
            details$: {role: attr_dynamic_view, type: details$, code$: 3, description$: "Details"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

export interface rest_inventory_results {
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
    const {Document$, Line$, Moment$, Enterprise$, Warehouse$, Sku$, Unit$, Book$, Actual$, Surplus$, Shortage$, Method$, PostedChange$, SeriesChange$, Acts$}=items(sys_ui_f_field)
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
    return <Form$ title$="Inventory variances" auto_title$={false}>
        <Filters$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ group$={ui_enum_child_form_items_group.horizontal_if_possible$}>
            <Period$ data_path$={p.period$} title$="Period" empty_caption$="All time"/>
            <EnterpriseFilter$ data_path$={p.enterprise$} title$="Enterprise" />
        </Filters$>
        <Actions$ auto_fill$={false}>
            <Generate$ command$={formCommand$("Generate",refresh)}/>
            <Refresh$ command$={formCommand$("Refresh",refresh)}/>
            <Open$ command$={formCommand$("Open",open)}/>
            <Print$ command$={printDetails(f,"Inventory variances",()=>f.period$,readReport,()=>List$.visible$!==false && !!List$.source_$)}/>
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
                <Line$ data_path$={List$.rowPath_$.line$} title$="Line" width$={10}/>
                <Moment$ data_path$={List$.rowPath_$.moment$} title$="Moment" width$={14}/>
                <Enterprise$ data_path$={List$.rowPath_$.enterprise$} title$="Enterprise" width$={14}/>
                <Warehouse$ data_path$={List$.rowPath_$.warehouse$} title$="Warehouse" width$={14}/>
                <Sku$ data_path$={List$.rowPath_$.sku$} title$="SKU" width$={14}/>
                <Unit$ data_path$={List$.rowPath_$.unit$} title$="Unit" width$={14}/>
                <Book$ data_path$={List$.rowPath_$.book$} title$="Book" width$={10}/>
                <Actual$ data_path$={List$.rowPath_$.actual$} title$="Actual" width$={10}/>
                <Surplus$ data_path$={List$.rowPath_$.surplus$} title$="Surplus" width$={10}/>
                <Shortage$ data_path$={List$.rowPath_$.shortage$} title$="Shortage" width$={10}/>
                <Method$ data_path$={List$.rowPath_$.method$} title$="Method" width$={14}/>
                <PostedChange$ data_path$={List$.rowPath_$.posted_change$} title$="Posted change" width$={10}/>
                <SeriesChange$ data_path$={List$.rowPath_$.series_change$} title$="Series change" width$={10}/>
                <Acts$ data_path$={List$.rowPath_$.acts$} title$="Acts" width$={14}/>
        </List$>
        <Totals$/>
    </Form$>
}
