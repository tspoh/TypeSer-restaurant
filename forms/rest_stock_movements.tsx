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
import {app_site, rest_subsystems, rest_amount, rest_decimal_6, rest_enterprise, rest_report_document, rest_sku, rest_uom, rest_warehouse, rest_stock_cost} from "../md";
import {rest_document_movements} from "./rest_document_movements";
import {printDetails, allTime, bindPeriod, describe} from "../shared-ui/reports";
import {sys_standard_period} from "src/platform/ui/field/field-period/standard-period";

// auto code here:
/*<<MD*/
function details$() {
    return {
        ref$: "00000000-0000-0000-0000-0005020effec",
        custom_query$: true,
        query_language$: q_dynamic_query_language.sql$,
        key_type$: q_dynamic_list_key_type.row_key$,
        key_fields$: [{path$: [1]}, {path$: [2]}],
        fields$: [{field$: {field$: keyNames$.document$ as "document$", title$: "Document", value_role$: attr_ref_union, value_type$: rest_report_document}}, {field$: {field$: keyNames$.line$ as "line$", title$: "Line", source_type$: rest_stock_cost, source_field$: keyNames$.rn$ as "rn$"}}, {field$: {field$: keyNames$.moment$ as "moment$", title$: "Moment", source_type$: rest_stock_cost, source_field$: keyNames$.period$ as "period$"}}, {field$: {field$: keyNames$.enterprise$ as "enterprise$", title$: "Enterprise", source_type$: rest_stock_cost}}, {field$: {field$: keyNames$.warehouse$ as "warehouse$", title$: "Warehouse", source_type$: rest_stock_cost}}, {field$: {field$: keyNames$.sku$ as "sku$", title$: "Sku", source_type$: rest_stock_cost}}, {field$: {field$: keyNames$.unit$ as "unit$", title$: "Unit", source_type$: rest_sku, source_field$: keyNames$.uom$ as "uom$"}}, {field$: {field$: keyNames$.direction$ as "direction$", title$: "Direction", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.quantity$ as "quantity$", title$: "Quantity", source_type$: rest_stock_cost}}, {field$: {field$: keyNames$.cost$ as "cost$", title$: "Cost", source_type$: rest_stock_cost}}, {field$: {field$: keyNames$.line_key$ as "line_key$", title$: "Line key", value_role$: attr_scalar, value_type$: sys_string}}],
        settings$: [],
        data_parameters$: [{name$: "enterprise", value_type$: rest_enterprise}, {name$: "since", value_type$: sys_timestamp}, {name$: "until", value_type$: sys_timestamp}, {name$: "warehouse", value_type$: rest_warehouse}, {name$: "sku", value_type$: rest_sku}],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `SELECT r.document$::rest_report_document AS document$,
       r.line$::sys_integer AS line$,
       r.moment$::sys_timestamp AS moment$,
       r.enterprise$::rest_enterprise$_ref AS enterprise$,
       r.warehouse$::rest_warehouse$_ref AS warehouse$,
       r.sku$::rest_sku$_ref AS sku$,
       r.unit$::rest_uom$_ref AS unit$,
       r.direction$::sys_string AS direction$,
       r.quantity$::rest_decimal_6 AS quantity$,
       r.cost$::rest_amount AS cost$,
       r.line_key$::sys_string AS line_key$
FROM (
    SELECT m.recorder$ AS document$,m.rn$ AS line$,m.period$ AS moment$,m.enterprise$,m.warehouse$,m.sku$,s.uom$ AS unit$,
           CASE WHEN m.is_debit$ THEN 'In' ELSE 'Out' END AS direction$, m.quantity$,m.cost$,m.line_key$::text
    FROM rest_stock_cost m JOIN rest_sku s ON s.ref$=m.sku$ WHERE m.active$ AND m.period$<=($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END)) AND ((CASE WHEN ($2->>'warehouse')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'warehouse')::uuid END) IS NULL OR m.warehouse$=(CASE WHEN ($2->>'warehouse')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'warehouse')::uuid END)) AND ((CASE WHEN ($2->>'sku')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'sku')::uuid END) IS NULL OR m.sku$=(CASE WHEN ($2->>'sku')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'sku')::uuid END)) AND m.period$>=($2->>'since')::timestamp
) r`
        }:undefined,
    } as const
}

export type Form = typeof rest_stock_movements
export class rest_stock_movements extends md_form {
    declare static readonly render_form_$: typeof FormJSX
    declare period$: unknown
    declare enterprise$: Ref<rest_enterprise>
    declare warehouse$: Ref<rest_warehouse>
    declare sku$: Ref<rest_sku>
    declare details$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof details$>>>
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({code$: 526, description$: "Accessible stock movements", route_path$: "stock-movements", include_in_interface$: sys_include_in_interface.yes$, sub_system$: rest_subsystems.inventory_reports$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            period$: {role: attr_unknown, type: null, code$: 1, description$: "Period"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 3, description$: "Warehouse"},
            sku$: {role: attr_ref, type: rest_sku, code$: 4, description$: "Sku"},
            details$: {role: attr_dynamic_view, type: details$, code$: 5, description$: "Details"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

export interface rest_stock_movements {
    parameters$: Sys_ui_form_parameters & {enterprise?: Ref<rest_enterprise>, warehouse?: Ref<rest_warehouse>, sku?: Ref<rest_sku>, period?: sys_standard_period}
}

function FormJSX(f:FForm<Form>) {
    const {Form$,path_$:p,createMaterializedItems_$:items}=f
    const {Filters$}=items(sys_ui_f_group_usual)
    const {Period$}=items(sys_ui_f_field_period)
    const {EnterpriseFilter$, WarehouseFilter$, SkuFilter$}=items(sys_ui_f_field_input)
    const {Actions$}=items(sys_ui_f_group_command_bar)
    const {Generate$, Print$, Refresh$, Open$, Reset$, Movements$}=items(sys_ui_f_button)
    const {Totals$}=items(Decoration)
    const {List$}=items(sys_ui_f_dynamic_view<typeof f.details$>)
    const {Document$, Line$, Moment$, Enterprise$, Warehouse$, Sku$, Unit$, Direction$, Quantity$, Cost$, LineKey$}=items(sys_ui_f_field)
    f.period$=f.parameters$.period ?? allTime()
    if(f.parameters$.enterprise) f.enterprise$=f.parameters$.enterprise
    if(f.parameters$.warehouse) f.warehouse$=f.parameters$.warehouse
    if(f.parameters$.sku) f.sku$=f.parameters$.sku
    function apply() {
        bindPeriod(f.details$,f.period$,f.enterprise$)
        f.details$.set_parameter$("warehouse",f.warehouse$)
        f.details$.set_parameter$("sku",f.sku$)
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
    f.use$(p.period$,p.enterprise$, p.warehouse$, p.sku$)(()=>void refresh())
    return <Form$ title$="Accessible stock movements" auto_title$={false}>
        <Filters$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ group$={ui_enum_child_form_items_group.horizontal_if_possible$}>
            <Period$ data_path$={p.period$} title$="Period" empty_caption$="All time"/>
            <EnterpriseFilter$ data_path$={p.enterprise$} title$="Enterprise" />
            <WarehouseFilter$ data_path$={p.warehouse$} title$="Warehouse" />
            <SkuFilter$ data_path$={p.sku$} title$="SKU" />
        </Filters$>
        <Actions$ auto_fill$={false}>
            <Generate$ command$={formCommand$("Generate",refresh)}/>
            <Refresh$ command$={formCommand$("Refresh",refresh)}/>
            <Open$ command$={formCommand$("Open",open)}/>
            <Print$ command$={printDetails(f,"Accessible stock movements",()=>f.period$,readReport,()=>List$.visible$!==false && !!List$.source_$)}/>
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
                <Direction$ data_path$={List$.rowPath_$.direction$} title$="Direction" width$={14}/>
                <Quantity$ data_path$={List$.rowPath_$.quantity$} title$="Quantity" width$={10}/>
                <Cost$ data_path$={List$.rowPath_$.cost$} title$="Cost" width$={10}/>
                <LineKey$ data_path$={List$.rowPath_$.line_key$} title$="Line key" width$={14}/>
        </List$>
        <Totals$/>
    </Form$>
}
