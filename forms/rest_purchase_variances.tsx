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
import {app_site, rest_subsystems, rest_amount, rest_decimal_6, rest_enterprise, rest_partner, rest_report_document, rest_sku, rest_sku_or_partner_sku, rest_supplier_prices, rest_uom, rest_vat_rate, rest_receipt, rest_supplier_price} from "../md";
import {printDetails, allTime, bindPeriod, describe} from "../shared-ui/reports";
import {sys_standard_period} from "src/platform/ui/field/field-period/standard-period";

// auto code here:
/*<<MD*/
function details$() {
    return {
        ref$: "00000000-0000-0000-0000-00030214ffec",
        custom_query$: true,
        query_language$: q_dynamic_query_language.sql$,
        key_type$: q_dynamic_list_key_type.row_key$,
        key_fields$: [{path$: [1]}, {path$: [2]}],
        fields$: [{field$: {field$: keyNames$.document$ as "document$", title$: "Document", value_role$: attr_ref_union, value_type$: rest_report_document}}, {field$: {field$: keyNames$.line$ as "line$", title$: "Line", value_role$: attr_scalar, value_type$: sys_integer}}, {field$: {field$: keyNames$.moment$ as "moment$", title$: "Moment", value_role$: attr_scalar, value_type$: sys_timestamp}}, {field$: {field$: keyNames$.enterprise$ as "enterprise$", title$: "Enterprise", source_type$: rest_receipt}}, {field$: {field$: keyNames$.partner$ as "partner$", title$: "Partner", source_type$: rest_receipt}}, {field$: {field$: keyNames$.sku$ as "sku$", title$: "Sku", value_role$: attr_ref, value_type$: rest_sku}}, {field$: {field$: keyNames$.article$ as "article$", title$: "Article", value_role$: attr_ref_union, value_type$: rest_sku_or_partner_sku}}, {field$: {field$: keyNames$.unit$ as "unit$", title$: "Unit", value_role$: attr_ref, value_type$: rest_uom}}, {field$: {field$: keyNames$.vat$ as "vat$", title$: "Vat", value_role$: attr_ref, value_type$: rest_vat_rate}}, {field$: {field$: keyNames$.quantity$ as "quantity$", title$: "Quantity", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.actual$ as "actual$", title$: "Actual", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.listed$ as "listed$", title$: "Listed", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.difference$ as "difference$", title$: "Difference", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.status$ as "status$", title$: "Status", value_role$: attr_scalar, value_type$: sys_string}}, {field$: {field$: keyNames$.price_list$ as "price_list$", title$: "Price list", source_type$: rest_supplier_price, source_field$: keyNames$.recorder$ as "recorder$"}}, {field$: {field$: keyNames$.effective$ as "effective$", title$: "Effective", source_type$: rest_supplier_price, source_field$: keyNames$.period$ as "period$"}}],
        settings$: [],
        data_parameters$: [{name$: "enterprise", value_type$: rest_enterprise}, {name$: "since", value_type$: sys_timestamp}, {name$: "until", value_type$: sys_timestamp}],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `SELECT r.document$::rest_report_document AS document$,
       r.line$::sys_integer AS line$,
       r.moment$::sys_timestamp AS moment$,
       r.enterprise$::rest_enterprise$_ref AS enterprise$,
       r.partner$::rest_partner$_ref AS partner$,
       r.sku$::rest_sku$_ref AS sku$,
       r.article$::rest_sku_or_partner_sku AS article$,
       r.unit$::rest_uom$_ref AS unit$,
       r.vat$::rest_vat_rate$_ref AS vat$,
       r.quantity$::rest_decimal_6 AS quantity$,
       r.actual$::rest_amount AS actual$,
       r.listed$::rest_amount AS listed$,
       r.difference$::rest_amount AS difference$,
       r.status$::sys_string AS status$,
       r.price_list$::rest_supplier_prices$_ref AS price_list$,
       r.effective$::sys_timestamp AS effective$
FROM (
    SELECT m.ref$ AS document$,g.ordinality AS line$,m.date$ AS moment$,m.enterprise$,m.partner$,g.stock_sku$ AS sku$,
           g.partner_sku$ AS article$,g.uom$ AS unit$,g.vat_rate$ AS vat$,g.quantity$,
           CASE WHEN a.price_includes_vat$ THEN g.gross_price$ ELSE g.net_price$ END AS actual$,
           CASE WHEN a.price_includes_vat$ THEN a.gross_price$ ELSE a.price$ END AS listed$,
           CASE WHEN a.price_includes_vat$ THEN g.gross_price$-a.gross_price$ ELSE g.net_price$-a.price$ END AS difference$,
           CASE WHEN a.recorder$ IS NULL THEN 'No price' WHEN a.price_includes_vat$ THEN 'Gross' ELSE 'Net' END AS status$,
           a.recorder$ AS price_list$,a.period$ AS effective$
    FROM rest_receipt m CROSS JOIN LATERAL unnest(m.goods$) WITH ORDINALITY g
    LEFT JOIN LATERAL (SELECT * FROM rest_supplier_price x WHERE x.active$ AND x.supplier$=m.partner$
        AND x.supplier_sku$=g.partner_sku$ AND x.supplier_unit$=g.uom$ AND x.period$<=m.date$
        ORDER BY x.period$ DESC,x.recorder$ DESC,x.rn$ DESC LIMIT 1) a ON true
    WHERE m.posted$ AND NOT m.is_deleted$ AND m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END))
) r`
        }:undefined,
    } as const
}

export type Form = typeof rest_purchase_variances
export class rest_purchase_variances extends md_form {
    declare static readonly render_form_$: typeof FormJSX
    declare period$: unknown
    declare enterprise$: Ref<rest_enterprise>
    declare details$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof details$>>>
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({code$: 532, description$: "Purchase price variances", route_path$: "purchase-variances", include_in_interface$: sys_include_in_interface.yes$, sub_system$: rest_subsystems.inventory_reports$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            period$: {role: attr_unknown, type: null, code$: 1, description$: "Period"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"},
            details$: {role: attr_dynamic_view, type: details$, code$: 3, description$: "Details"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

export interface rest_purchase_variances {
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
    const {Document$, Line$, Moment$, Enterprise$, Partner$, Sku$, Article$, Unit$, Vat$, Quantity$, Actual$, Listed$, Difference$, Status$, PriceList$, Effective$}=items(sys_ui_f_field)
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
    return <Form$ title$="Purchase price variances" auto_title$={false}>
        <Filters$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ group$={ui_enum_child_form_items_group.horizontal_if_possible$}>
            <Period$ data_path$={p.period$} title$="Period" empty_caption$="All time"/>
            <EnterpriseFilter$ data_path$={p.enterprise$} title$="Enterprise" />
        </Filters$>
        <Actions$ auto_fill$={false}>
            <Generate$ command$={formCommand$("Generate",refresh)}/>
            <Refresh$ command$={formCommand$("Refresh",refresh)}/>
            <Open$ command$={formCommand$("Open",open)}/>
            <Print$ command$={printDetails(f,"Purchase price variances",()=>f.period$,readReport,()=>List$.visible$!==false && !!List$.source_$)}/>
            <Reset$ command$={formCommand$("Reset filters",reset)}/>

            <Movements$ command$={formCommand$("Movements",async()=>{
                if (!(f.period$ instanceof sys_standard_period)) return
                const document=List$.current_data$?.document$
                if (!document || isEmptyRef$(document)) return
                const options={...referenceWindow$(f),document}
                await rest_document_movements.open_$(options)
                if (!f.lifetime_signal_$.aborted) await refresh()
            })}/>
        </Actions$>
        <List$ data_path$={p.details$} read_only$ automatic_object_commands$={false}
            on_selection$={e=>{e.standard_processing$=false;void open()}}
            row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$} horizontal_stretch$ vertical_stretch$>
                <Document$ data_path$={List$.rowPath_$.document$} title$="Document" width$={21}/>
                <Line$ data_path$={List$.rowPath_$.line$} title$="Line" width$={10}/>
                <Moment$ data_path$={List$.rowPath_$.moment$} title$="Moment" width$={14}/>
                <Enterprise$ data_path$={List$.rowPath_$.enterprise$} title$="Enterprise" width$={14}/>
                <Partner$ data_path$={List$.rowPath_$.partner$} title$="Partner" width$={14}/>
                <Sku$ data_path$={List$.rowPath_$.sku$} title$="SKU" width$={14}/>
                <Article$ data_path$={List$.rowPath_$.article$} title$="Article" width$={14}/>
                <Unit$ data_path$={List$.rowPath_$.unit$} title$="Unit" width$={14}/>
                <Vat$ data_path$={List$.rowPath_$.vat$} title$="Vat" width$={14}/>
                <Quantity$ data_path$={List$.rowPath_$.quantity$} title$="Quantity" width$={10}/>
                <Actual$ data_path$={List$.rowPath_$.actual$} title$="Actual" width$={10}/>
                <Listed$ data_path$={List$.rowPath_$.listed$} title$="Listed" width$={10}/>
                <Difference$ data_path$={List$.rowPath_$.difference$} title$="Difference" width$={10}/>
                <Status$ data_path$={List$.rowPath_$.status$} title$="Status" width$={14}/>
                <PriceList$ data_path$={List$.rowPath_$.price_list$} title$="Price list" width$={14}/>
                <Effective$ data_path$={List$.rowPath_$.effective$} title$="Effective" width$={14}/>
        </List$>
        <Totals$/>
    </Form$>
}
