import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_button, sys_ui_f_group_page, sys_ui_f_table_view, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_column_edit_mode, ui_enum_child_form_items_group, ui_enum_form_item_title_location, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records} from "../shared-ui/records";
import {rest_enterprise, app_site, rest_department, rest_warehouse, rest_legal_profile} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_enterprise$form_object
export class rest_enterprise$form_object extends md_form {
    declare static readonly owner$: typeof rest_enterprise
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_enterprise, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 462, description$: "Enterprise"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_enterprise$form_object extends rest_enterprise {
    parameters$: Sys_ui_form_parameters & {main$: rest_enterprise}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, DepartmentRelatedBar$, WarehouseRelatedBar$, LegalProfileRelatedBar$, OrganizationsBar$}=items(sys_ui_f_group_command_bar)
    const {Description$, Code$, OrganizationsOrganization$, OrganizationsDivision$, PhysicalAddress$, Prefix$}=items(sys_ui_f_field_input)
    const {Header1$, Detail1$}=items(sys_ui_f_group_usual)
    const {DepartmentRelated$, WarehouseRelated$, LegalProfileRelated$}=items(sys_ui_f_dynamic_view)
    const {DepartmentRelatedOpen$, WarehouseRelatedOpen$, LegalProfileRelatedOpen$}=items(sys_ui_f_button)
    const {DepartmentRelatedPage$, WarehouseRelatedPage$, LegalProfileRelatedPage$, OrganizationsPage$, DetailsPage$}=items(sys_ui_f_group_page)
    const {Organizations$}=items(sys_ui_f_table_view<typeof f.organizations$>)
    const {Pages$}=items(sys_ui_f_group_pages)
    const syncDepartmentRelated=()=>{
        DepartmentRelatedPage$.visible$=!isEmptyRef$(rest_enterprise.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(DepartmentRelatedPage$.visible$) DepartmentRelated$.data_path$=records(rest_department,rest_department.fields_$.owner$,rest_enterprise.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncDepartmentRelated()
    f.use$(p.ref$)(syncDepartmentRelated)
    const syncWarehouseRelated=()=>{
        WarehouseRelatedPage$.visible$=!isEmptyRef$(rest_enterprise.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(WarehouseRelatedPage$.visible$) WarehouseRelated$.data_path$=records(rest_warehouse,rest_warehouse.fields_$.owner$,rest_enterprise.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncWarehouseRelated()
    f.use$(p.ref$)(syncWarehouseRelated)
    const syncLegalProfileRelated=()=>{
        LegalProfileRelatedPage$.visible$=!isEmptyRef$(rest_enterprise.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(LegalProfileRelatedPage$.visible$) LegalProfileRelated$.data_path$=records(rest_legal_profile,rest_legal_profile.fields_$.owner$,rest_enterprise.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncLegalProfileRelated()
    f.use$(p.ref$)(syncLegalProfileRelated)
    return <Form$ auto_fill_check$>
        <Commands$></Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Description$ data_path$={p.description$} horizontal_stretch$ auto_max_width$={false}/>
                <Code$ data_path$={p.code$}/>
            </Header1$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <PhysicalAddress$ data_path$={p.physical_address$} horizontal_stretch$ auto_max_width$={false}/>
                    <Prefix$ data_path$={p.prefix$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
            </DetailFields$>
            </DetailsPage$>
            <DepartmentRelatedPage$ title$="Departments" vertical_stretch$ horizontal_stretch$ >

            <DepartmentRelated$ automatic_object_commands$={false} read_only$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$>
            <DepartmentRelatedBar$ command_source$={DepartmentRelated$} auto_fill$={false}><DepartmentRelatedOpen$ command$={formCommand$("Open", ()=>DepartmentRelated$.open_current_row_$())}/></DepartmentRelatedBar$>
            </DepartmentRelated$>
            </DepartmentRelatedPage$>
            <WarehouseRelatedPage$ title$="Warehouses" vertical_stretch$ horizontal_stretch$ >

            <WarehouseRelated$ automatic_object_commands$={false} read_only$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$>
            <WarehouseRelatedBar$ command_source$={WarehouseRelated$} auto_fill$={false}><WarehouseRelatedOpen$ command$={formCommand$("Open", ()=>WarehouseRelated$.open_current_row_$())}/></WarehouseRelatedBar$>
            </WarehouseRelated$>
            </WarehouseRelatedPage$>
            <LegalProfileRelatedPage$ title$="Signatories" vertical_stretch$ horizontal_stretch$ >

            <LegalProfileRelated$ automatic_object_commands$={false} read_only$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$>
            <LegalProfileRelatedBar$ command_source$={LegalProfileRelated$} auto_fill$={false}><LegalProfileRelatedOpen$ command$={formCommand$("Open", ()=>LegalProfileRelated$.open_current_row_$())}/></LegalProfileRelatedBar$>
            </LegalProfileRelated$>
            </LegalProfileRelatedPage$>
            <OrganizationsPage$ title$="Legal entities" vertical_stretch$ horizontal_stretch$ >
            <Organizations$ data_path$={p.organizations$} use_alternation_row_color$ height_in_table_rows$={8} >
            <OrganizationsBar$ command_source$={Organizations$}></OrganizationsBar$>
            <OrganizationsOrganization$ data_path$={Organizations$.rowPath_$.organization$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <OrganizationsDivision$ data_path$={Organizations$.rowPath_$.division$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Organizations$>
            </OrganizationsPage$>
        </Pages$>
    </Form$>
}
