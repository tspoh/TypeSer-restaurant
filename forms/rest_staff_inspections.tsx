import {attr_dynamic_view, attr_ref, attr_ref_union, attr_scalar, attr_tree, attr_unknown, md_form, sys_include_in_interface, sys_string, sys_timestamp} from "typeser";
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
import {app_site, rest_subsystems, rest_department, rest_enterprise, rest_person, rest_position, rest_report_document, rest_staff_check, rest_employee, rest_inspection_history} from "../md";
import {printDetails, allTime, bindPeriod, describe} from "../shared-ui/reports";
import {sys_standard_period} from "src/platform/ui/field/field-period/standard-period";

// auto code here:
/*<<MD*/
function details$() {
    return {
        ref$: "00000000-0000-0000-0000-0004021bffec",
        custom_query$: true,
        query_language$: q_dynamic_query_language.sql$,
        key_type$: q_dynamic_list_key_type.row_key$,
        key_fields$: [{path$: [2]}, {path$: [4]}, {path$: [5]}, {path$: [6]}],
        fields$: [{field$: {field$: keyNames$.document$ as "document$", title$: "Document", value_role$: attr_ref_union, value_type$: rest_report_document}}, {field$: {field$: keyNames$.enterprise$ as "enterprise$", title$: "Enterprise", source_type$: rest_employee}}, {field$: {field$: keyNames$.department$ as "department$", title$: "Department", source_type$: rest_employee}}, {field$: {field$: keyNames$.person$ as "person$", title$: "Person", source_type$: rest_employee, source_field$: keyNames$.employee$ as "employee$"}}, {field$: {field$: keyNames$.position$ as "position$", title$: "Position", source_type$: rest_employee}}, {field$: {field$: keyNames$.inspection$ as "inspection$", title$: "Inspection", source_type$: rest_staff_check, source_field$: keyNames$.ref$ as "ref$"}}, {field$: {field$: keyNames$.checked$ as "checked$", title$: "Checked", source_type$: rest_inspection_history, source_field$: keyNames$.period$ as "period$"}}, {field$: {field$: keyNames$.expiration$ as "expiration$", title$: "Expiration", value_role$: attr_scalar, value_type$: sys_timestamp}}, {field$: {field$: keyNames$.status$ as "status$", title$: "Status", value_role$: attr_scalar, value_type$: sys_string}}],
        settings$: [],
        data_parameters$: [{name$: "enterprise", value_type$: rest_enterprise}, {name$: "since", value_type$: sys_timestamp}, {name$: "until", value_type$: sys_timestamp}, {name$: "person", value_type$: rest_person}],
        ...__IS_DEV__?{
            query_text$: /* language=SQL */
            `SELECT r.document$::rest_report_document AS document$,
       r.enterprise$::rest_enterprise$_ref AS enterprise$,
       r.department$::rest_department$_ref AS department$,
       r.person$::rest_person$_ref AS person$,
       r.position$::rest_position$_ref AS position$,
       r.inspection$::rest_staff_check$_ref AS inspection$,
       r.checked$::sys_timestamp AS checked$,
       r.expiration$::sys_timestamp AS expiration$,
       r.status$::sys_string AS status$
FROM (
    WITH as_of AS (SELECT CASE WHEN ($2->>'until')::timestamp::date='9999-12-31' THEN current_date ELSE ($2->>'until')::timestamp::date END AS day),
    jobs AS (
        SELECT DISTINCT ON (m.enterprise$,m.employee$,m.position$) m.*
        FROM rest_employee m,as_of
        WHERE m.active$ AND m.period$<=as_of.day AND ((CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END) IS NULL OR m.enterprise$=(CASE WHEN ($2->>'enterprise')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'enterprise')::uuid END)) AND ((CASE WHEN ($2->>'person')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'person')::uuid END) IS NULL OR m.employee$=(CASE WHEN ($2->>'person')::uuid>'00000000-0000-0000-0000-00000000ffff' THEN ($2->>'person')::uuid END))
        ORDER BY m.enterprise$,m.employee$,m.position$,m.period$ DESC,m.recorder$ DESC
    )
    SELECT coalesce(h.recorder$,j.recorder$) AS document$,j.enterprise$,j.department$,j.employee$ AS person$,j.position$,
           c.ref$ AS inspection$,h.period$ AS checked$,h.expiration$,
           CASE WHEN h.period$ IS NULL THEN 'No inspection' WHEN h.expiration$<a.day THEN 'Expired' ELSE 'Valid' END AS status$
    FROM jobs j JOIN rest_change_reason r ON r.ref$=j.reason$ AND r.predefined_name$='hiring$'
    CROSS JOIN as_of a CROSS JOIN rest_staff_check c
    LEFT JOIN LATERAL (
        SELECT * FROM rest_inspection_history m WHERE m.active$ AND m.employee$=j.employee$ AND m.inspection$=c.ref$ AND m.period$<=a.day
        ORDER BY m.period$ DESC,m.recorder$ DESC LIMIT 1
    ) h ON true WHERE NOT c.is_deleted$
) r`
        }:undefined,
    } as const
}

export type Form = typeof rest_staff_inspections
export class rest_staff_inspections extends md_form {
    declare static readonly render_form_$: typeof FormJSX
    declare period$: unknown
    declare enterprise$: Ref<rest_enterprise>
    declare person$: Ref<rest_person>
    declare details$: md_dynamic_view<DynamicViewResultRow<ReturnType<typeof details$>>>
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({code$: 539, description$: "Staff inspection deadlines", route_path$: "staff-inspections", include_in_interface$: sys_include_in_interface.yes$, sub_system$: rest_subsystems.personnel_reports$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            period$: {role: attr_unknown, type: null, code$: 1, description$: "Period"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"},
            person$: {role: attr_ref, type: rest_person, code$: 3, description$: "Person"},
            details$: {role: attr_dynamic_view, type: details$, code$: 4, description$: "Details"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

export interface rest_staff_inspections {
    parameters$: Sys_ui_form_parameters & {enterprise?: Ref<rest_enterprise>, person?: Ref<rest_person>, period?: sys_standard_period}
}

function FormJSX(f:FForm<Form>) {
    const {Form$,path_$:p,createMaterializedItems_$:items}=f
    const {Filters$}=items(sys_ui_f_group_usual)
    const {Period$}=items(sys_ui_f_field_period)
    const {EnterpriseFilter$, PersonFilter$}=items(sys_ui_f_field_input)
    const {Actions$}=items(sys_ui_f_group_command_bar)
    const {Generate$, Print$, Refresh$, Open$, Reset$}=items(sys_ui_f_button)
    const {Totals$}=items(Decoration)
    const {List$}=items(sys_ui_f_dynamic_view<typeof f.details$>)
    const {Document$, Enterprise$, Department$, Person$, Position$, Inspection$, Checked$, Expiration$, Status$}=items(sys_ui_f_field)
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
    const readReport=List$.bind_report_$(()=>[],result=>{Totals$.title$=describe(result,[])})
    apply()
    f.use$(p.period$,p.enterprise$, p.person$)(()=>void refresh())
    return <Form$ title$="Staff inspection deadlines" auto_title$={false}>
        <Filters$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ group$={ui_enum_child_form_items_group.horizontal_if_possible$}>
            <Period$ data_path$={p.period$} title$="Period" empty_caption$="All time"/>
            <EnterpriseFilter$ data_path$={p.enterprise$} title$="Enterprise" />
            <PersonFilter$ data_path$={p.person$} title$="Person" />
        </Filters$>
        <Actions$ auto_fill$={false}>
            <Generate$ command$={formCommand$("Generate",refresh)}/>
            <Refresh$ command$={formCommand$("Refresh",refresh)}/>
            <Open$ command$={formCommand$("Open",open)}/>
            <Print$ command$={printDetails(f,"Staff inspection deadlines",()=>f.period$,readReport,()=>List$.visible$!==false && !!List$.source_$)}/>
            <Reset$ command$={formCommand$("Reset filters",reset)}/>

        </Actions$>
        <List$ data_path$={p.details$} read_only$ automatic_object_commands$={false}
            on_selection$={e=>{e.standard_processing$=false;void open()}}
            row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$} horizontal_stretch$ vertical_stretch$>
                <Document$ data_path$={List$.rowPath_$.document$} title$="Document" width$={21}/>
                <Enterprise$ data_path$={List$.rowPath_$.enterprise$} title$="Enterprise" width$={14}/>
                <Department$ data_path$={List$.rowPath_$.department$} title$="Department" width$={14}/>
                <Person$ data_path$={List$.rowPath_$.person$} title$="Person" width$={14}/>
                <Position$ data_path$={List$.rowPath_$.position$} title$="Position" width$={14}/>
                <Inspection$ data_path$={List$.rowPath_$.inspection$} title$="Inspection" width$={14}/>
                <Checked$ data_path$={List$.rowPath_$.checked$} title$="Checked" width$={14}/>
                <Expiration$ data_path$={List$.rowPath_$.expiration$} title$="Expiration" width$={14}/>
                <Status$ data_path$={List$.rowPath_$.status$} title$="Status" width$={14}/>
        </List$>
        <Totals$/>
    </Form$>
}
