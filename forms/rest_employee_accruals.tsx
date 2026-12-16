import {rest_document_movements} from "./rest_document_movements";
import {attr_dynamic_view, attr_ref, attr_ref_union, attr_scalar, attr_tree, attr_unknown, md_form, sys_include_in_interface, sys_integer, sys_timestamp} from "typeser";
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
import {app_site, rest_subsystems, rest_accrual_type, rest_amount, rest_decimal_6, rest_department, rest_enterprise, rest_person, rest_position, rest_report_document, rest_payroll} from "../md";
import {printDetails, allTime, bindPeriod, describe} from "../shared-ui/reports";
import {sys_standard_period} from "src/platform/ui/field/field-period/standard-period";

// auto code here:
/*<<MD*/
function details$() {
    return {
        ref$: "00000000-0000-0000-0000-0004021affec",
        custom_query$: true,
        query_language$: q_dynamic_query_language.sql$,
        key_type$: q_dynamic_list_key_type.row_key$,
        key_fields$: [{path$: [1]}, {path$: [2]}],
        fields$: [{field$: {field$: keyNames$.document$ as "document$", title$: "Document", value_role$: attr_ref_union, value_type$: rest_report_document}}, {field$: {field$: keyNames$.line$ as "line$", title$: "Line", value_role$: attr_scalar, value_type$: sys_integer}}, {field$: {field$: keyNames$.moment$ as "moment$", title$: "Moment", value_role$: attr_scalar, value_type$: sys_timestamp}}, {field$: {field$: keyNames$.month$ as "month$", title$: "Month", value_role$: attr_scalar, value_type$: sys_timestamp}}, {field$: {field$: keyNames$.enterprise$ as "enterprise$", title$: "Enterprise", source_type$: rest_payroll}}, {field$: {field$: keyNames$.department$ as "department$", title$: "Department", source_type$: rest_payroll}}, {field$: {field$: keyNames$.person$ as "person$", title$: "Person", value_role$: attr_ref, value_type$: rest_person}}, {field$: {field$: keyNames$.position$ as "position$", title$: "Position", value_role$: attr_ref, value_type$: rest_position}}, {field$: {field$: keyNames$.accrual$ as "accrual$", title$: "Accrual", value_role$: attr_ref, value_type$: rest_accrual_type}}, {field$: {field$: keyNames$.quantity$ as "quantity$", title$: "Quantity", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.rate$ as "rate$", title$: "Rate", value_role$: attr_scalar, value_type$: rest_decimal_6}}, {field$: {field$: keyNames$.amount$ as "amount$", title$: "Amount", value_role$: attr_scalar, value_type$: rest_amount}}, {field$: {field$: keyNames$.posted_amount$ as "posted_amount$", title$: "Posted amount", value_role$: attr_scalar, value_type$: rest_amount}}],
        settings$: [],
        data_parameters$: [{name$: "enterprise", value_type$: rest_enterprise}, {name$: "since", value_type$: sys_timestamp}, {name$: "until", value_type$: sys_timestamp}, {name$: "person", value_type$: rest_person}],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `SELECT r.document$::rest_report_document AS document$,
       r.line$::sys_integer AS line$,
       r.moment$::sys_timestamp AS moment$,
       r.month$::sys_timestamp AS month$,
       r.enterprise$::rest_enterprise$_ref AS enterprise$,
       r.department$::rest_department$_ref AS department$,
       r.person$::rest_person$_ref AS person$,
       r.position$::rest_position$_ref AS position$,
       r.accrual$::rest_accrual_type$_ref AS accrual$,
       r.quantity$::rest_decimal_6 AS quantity$,
       r.rate$::rest_decimal_6 AS rate$,
       r.amount$::rest_amount AS amount$,
       r.posted_amount$::rest_amount AS posted_amount$
FROM (
    SELECT m.ref$ AS document$,l.ordinality AS line$,m.date$ AS moment$,m.accrual_period$ AS month$,m.enterprise$,m.department$,l.person$,l.position$,l.accrual_type$ AS accrual$,l.quantity$,l.rate$,l.amount$,
           CASE WHEN count(*) OVER(PARTITION BY m.ref$,l.person$,l.accrual_type$)=1 THEN
             (SELECT sum(b.amount$) FROM rest_payroll_balance b WHERE b.active$ AND b.recorder$=m.ref$ AND b.employee$=l.person$ AND b.accrual_type$=l.accrual_type$ AND b.is_debit$) END AS posted_amount$
    FROM rest_payroll m CROSS JOIN LATERAL unnest(m.employees$) WITH ORDINALITY l
    WHERE m.posted$ AND NOT m.is_deleted$ AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END)) AND ((CASE WHEN ($2->>'person')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'person')::uuid END) IS NULL OR l.person$=(CASE WHEN ($2->>'person')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'person')::uuid END)) AND m.date$ BETWEEN ($2->>'since')::timestamp AND ($2->>'until')::timestamp
) r`
        }:undefined,
    } as const
}

export type Form = typeof rest_employee_accruals
export class rest_employee_accruals extends md_form {
    declare static readonly render_form_$: typeof FormJSX
    declare period$: unknown
    declare enterprise$: Ref<rest_enterprise>
    declare person$: Ref<rest_person>
    declare details$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof details$>>>
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({code$: 538, description$: "Employee accruals", route_path$: "employee-accruals", include_in_interface$: sys_include_in_interface.yes$, sub_system$: rest_subsystems.personnel_reports$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            period$: {role: attr_unknown, type: null, code$: 1, description$: "Period"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"},
            person$: {role: attr_ref, type: rest_person, code$: 3, description$: "Person"},
            details$: {role: attr_dynamic_view, type: details$, code$: 4, description$: "Details"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

export interface rest_employee_accruals {
    parameters$: Sys_ui_form_parameters & {enterprise?: Ref<rest_enterprise>, person?: Ref<rest_person>, period?: sys_standard_period}
}

function FormJSX(f:FForm<Form>) {
    const {Form$,path_$:p,createMaterializedItems_$:items}=f
    const {Filters$}=items(sys_ui_f_group_usual)
    const {Period$}=items(sys_ui_f_field_period)
    const {EnterpriseFilter$, PersonFilter$}=items(sys_ui_f_field_input)
    const {Actions$}=items(sys_ui_f_group_command_bar)
    const {Generate$, Print$, Refresh$, Open$, Reset$, Movements$}=items(sys_ui_f_button)
    const {Totals$}=items(Decoration)
    const {List$}=items(sys_ui_f_dynamic_view<typeof f.details$>)
    const {Document$, Line$, Moment$, Month$, Enterprise$, Department$, Person$, Position$, Accrual$, Quantity$, Rate$, Amount$, PostedAmount$}=items(sys_ui_f_field)
    f.period$=f.parameters$.period ?? allTime()
    if(f.parameters$.enterprise) f.enterprise$=f.parameters$.enterprise
    if(f.parameters$.person) f.person$=f.parameters$.person
    function apply() {
        bindPeriod(f.details$,f.period$,f.enterprise$)
        f.details$.set_parameter$("person",f.person$)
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
    const readReport=List$.bind_report_$(()=>[List$.rowPath_$.amount$],result=>{Totals$.title$=describe(result,["Amount"])})
    apply()
    f.use$(p.period$,p.enterprise$, p.person$)(()=>void refresh())
    return <Form$ title$="Employee accruals" auto_title$={false}>
        <Filters$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ group$={ui_enum_child_form_items_group.horizontal_if_possible$}>
            <Period$ data_path$={p.period$} title$="Period" empty_caption$="All time"/>
            <EnterpriseFilter$ data_path$={p.enterprise$} title$="Enterprise" />
            <PersonFilter$ data_path$={p.person$} title$="Person" />
        </Filters$>
        <Actions$ auto_fill$={false}>
            <Generate$ command$={formCommand$("Generate",refresh)}/>
            <Refresh$ command$={formCommand$("Refresh",refresh)}/>
            <Open$ command$={formCommand$("Open",open)}/>
            <Print$ command$={printDetails(f,"Employee accruals",()=>f.period$,readReport,()=>List$.visible$!==false && !!List$.source_$)}/>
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
                <Month$ data_path$={List$.rowPath_$.month$} title$="Month" width$={14}/>
                <Enterprise$ data_path$={List$.rowPath_$.enterprise$} title$="Enterprise" width$={14}/>
                <Department$ data_path$={List$.rowPath_$.department$} title$="Department" width$={14}/>
                <Person$ data_path$={List$.rowPath_$.person$} title$="Person" width$={14}/>
                <Position$ data_path$={List$.rowPath_$.position$} title$="Position" width$={14}/>
                <Accrual$ data_path$={List$.rowPath_$.accrual$} title$="Accrual" width$={14}/>
                <Quantity$ data_path$={List$.rowPath_$.quantity$} title$="Quantity" width$={10}/>
                <Rate$ data_path$={List$.rowPath_$.rate$} title$="Rate" width$={10}/>
                <Amount$ data_path$={List$.rowPath_$.amount$} title$="Amount" width$={10}/>
                <PostedAmount$ data_path$={List$.rowPath_$.posted_amount$} title$="Posted amount" width$={10}/>
        </List$>
        <Totals$/>
    </Form$>
}
