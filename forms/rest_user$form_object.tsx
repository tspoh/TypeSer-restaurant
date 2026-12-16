import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {sameRef$, isEmptyRef$} from "typeser/ref";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_field_check_box, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {available} from "../shared-ui/cost";
import {rest_user, app_site, rest_user$contacts, rest_department, rest_warehouse} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_user$form_object
export class rest_user$form_object extends md_form {
    declare static readonly owner$: typeof rest_user
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_user, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 475, description$: "User"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_user$form_object extends rest_user {
    parameters$: Sys_ui_form_parameters & {main$: rest_user}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, ContactsBar$, ContactsFieldsBar$}=items(sys_ui_f_group_command_bar)
    const {Description$, ContactsCategory$, ContactsKind$, ContactsRepresentation$, ContactsCountry$, ContactsRegion$, ContactsCity$}=items(sys_ui_f_field_input)
    const {ContactsEmail$, ContactsDomain$, ContactsPhoneNumber$, ContactsLocalPhone$, ContactsFieldsName$, ContactsFieldsValue$, DatabaseUser$}=items(sys_ui_f_field_input)
    const {ServiceUser$, DefaultEnterprise$, DefaultOrganization$, DefaultDepartment$, DefaultWarehouse$}=items(sys_ui_f_field_input)
    const {Header1$, ContactsFieldsGroup$, Detail1$, Detail2$, Detail3$, Detail4$}=items(sys_ui_f_group_usual)
    const {Contacts$}=items(sys_ui_f_table_view<typeof f.contacts$>)
    const {ContactsFields$}=items(sys_ui_f_table_view<rest_user$contacts["fields$"]>)
    const {ContactsPage$, DetailsPage$}=items(sys_ui_f_group_page)
    const {Invalid$, Service$}=items(sys_ui_f_field_check_box)
    const {Pages$}=items(sys_ui_f_group_pages)
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!isEmptyRef$(f.default_department$)&&!sameRef$((await f.default_department$.get_object_$().then(available)).owner$,f.default_enterprise$))event.report_error_$(p.default_department$,"Different enterprise.")
        if(!isEmptyRef$(f.default_warehouse$)&&!sameRef$((await f.default_warehouse$.get_object_$().then(available)).owner$,f.default_enterprise$))event.report_error_$(p.default_warehouse$,"Different enterprise.")
        if(!isEmptyRef$(f.default_organization$)&&!isEmptyRef$(f.default_enterprise$)){
            const enterprise=await f.default_enterprise$.get_object_$().then(available)
            if(![...enterprise.organizations$].some(r=>sameRef$(r.organization$,f.default_organization$)))event.report_error_$(p.default_organization$,"Choose an enterprise legal entity.")
        }
    }}>
        <Commands$></Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Description$ data_path$={p.description$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <DatabaseUser$ read_only$ data_path$={p.database_user$} horizontal_stretch$ auto_max_width$={false}/>
                    <ServiceUser$ read_only$ data_path$={p.service_user$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Invalid$ data_path$={p.invalid$}/>
                    <Service$ data_path$={p.service$}/>
                </Detail2$>
                <Detail3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <DefaultEnterprise$ data_path$={p.default_enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                    <DefaultOrganization$ data_path$={p.default_organization$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail3$>
                <Detail4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <DefaultDepartment$ data_path$={p.default_department$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_department,path$:path<typeof rest_department>().owner$}},source$:p.default_enterprise$,change_mode$:"DontChange"}]}/>
                    <DefaultWarehouse$ data_path$={p.default_warehouse$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_warehouse,path$:path<typeof rest_warehouse>().owner$}},source$:p.default_enterprise$,change_mode$:"DontChange"}]}/>
                </Detail4$>
            </DetailFields$>
            </DetailsPage$>
            <ContactsPage$ title$="Contacts" vertical_stretch$ horizontal_stretch$ >
            <Contacts$ data_path$={p.contacts$} use_alternation_row_color$ height_in_table_rows$={5} >
            <ContactsBar$ command_source$={Contacts$}></ContactsBar$>
            <ContactsCategory$ data_path$={Contacts$.rowPath_$.category$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ContactsKind$ data_path$={Contacts$.rowPath_$.kind$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ContactsRepresentation$ data_path$={Contacts$.rowPath_$.representation$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsCountry$ data_path$={Contacts$.rowPath_$.country$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsRegion$ data_path$={Contacts$.rowPath_$.region$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsCity$ data_path$={Contacts$.rowPath_$.city$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsEmail$ data_path$={Contacts$.rowPath_$.email$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsDomain$ data_path$={Contacts$.rowPath_$.domain$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsPhoneNumber$ data_path$={Contacts$.rowPath_$.phone_number$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsLocalPhone$ data_path$={Contacts$.rowPath_$.local_phone$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Contacts$>
            <ContactsFieldsGroup$ title$="Fields" vertical_stretch$ horizontal_stretch$ visible$={Contacts$.path$.has_current_data_$}>
            <ContactsFields$ data_path$={Contacts$.path$.current_data$!.fields$} use_alternation_row_color$ height_in_table_rows$={5} >
            <ContactsFieldsBar$ command_source$={ContactsFields$}></ContactsFieldsBar$>
            <ContactsFieldsName$ data_path$={ContactsFields$.rowPath_$.name$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ContactsFieldsValue$ data_path$={ContactsFields$.rowPath_$.value$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </ContactsFields$>
            </ContactsFieldsGroup$>
            </ContactsPage$>
        </Pages$>
    </Form$>
}
