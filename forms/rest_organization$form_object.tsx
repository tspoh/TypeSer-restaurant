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
import {rest_organization, app_site, rest_bank_account, rest_legal_profile, rest_organization_department, rest_organization$contacts} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_organization$form_object
export class rest_organization$form_object extends md_form {
    declare static readonly owner$: typeof rest_organization
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_organization, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 463, description$: "Legal entity"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_organization$form_object extends rest_organization {
    parameters$: Sys_ui_form_parameters & {main$: rest_organization}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, BankAccountRelatedBar$, LegalProfileRelatedBar$, OrganizationDepartmentRelatedBar$, ContactsBar$, ContactsFieldsBar$}=items(sys_ui_f_group_command_bar)
    const {Description$, Code$, ContactsCategory$, ContactsKind$, ContactsRepresentation$, ContactsCountry$, ContactsRegion$}=items(sys_ui_f_field_input)
    const {ContactsCity$, ContactsEmail$, ContactsDomain$, ContactsPhoneNumber$, ContactsLocalPhone$, ContactsFieldsName$, ContactsFieldsValue$}=items(sys_ui_f_field_input)
    const {Prefix$, TaxId$, RegistrationCode$, Phone$, Fax$, Address$, LegalAddress$}=items(sys_ui_f_field_input)
    const {StatisticsCode$}=items(sys_ui_f_field_input)
    const {Header1$, ContactsFieldsGroup$, Detail1$, Detail2$, Detail3$, Detail4$}=items(sys_ui_f_group_usual)
    const {BankAccountRelated$, LegalProfileRelated$, OrganizationDepartmentRelated$}=items(sys_ui_f_dynamic_view)
    const {BankAccountRelatedOpen$, LegalProfileRelatedOpen$, OrganizationDepartmentRelatedOpen$}=items(sys_ui_f_button)
    const {BankAccountRelatedPage$, LegalProfileRelatedPage$, OrganizationDepartmentRelatedPage$, ContactsPage$, DetailsPage$}=items(sys_ui_f_group_page)
    const {Contacts$}=items(sys_ui_f_table_view<typeof f.contacts$>)
    const {ContactsFields$}=items(sys_ui_f_table_view<rest_organization$contacts["fields$"]>)
    const {Pages$}=items(sys_ui_f_group_pages)
    const syncBankAccountRelated=()=>{
        BankAccountRelatedPage$.visible$=!isEmptyRef$(rest_organization.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(BankAccountRelatedPage$.visible$) BankAccountRelated$.data_path$=records(rest_bank_account,rest_bank_account.fields_$.owner$,rest_organization.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncBankAccountRelated()
    f.use$(p.ref$)(syncBankAccountRelated)
    const syncLegalProfileRelated=()=>{
        LegalProfileRelatedPage$.visible$=!isEmptyRef$(rest_organization.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(LegalProfileRelatedPage$.visible$) LegalProfileRelated$.data_path$=records(rest_legal_profile,rest_legal_profile.fields_$.owner$,rest_organization.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncLegalProfileRelated()
    f.use$(p.ref$)(syncLegalProfileRelated)
    const syncOrganizationDepartmentRelated=()=>{
        OrganizationDepartmentRelatedPage$.visible$=!isEmptyRef$(rest_organization.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(OrganizationDepartmentRelatedPage$.visible$) OrganizationDepartmentRelated$.data_path$=records(rest_organization_department,rest_organization_department.fields_$.owner$,rest_organization.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncOrganizationDepartmentRelated()
    f.use$(p.ref$)(syncOrganizationDepartmentRelated)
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
                    <Prefix$ data_path$={p.prefix$} horizontal_stretch$ auto_max_width$={false}/>
                    <TaxId$ data_path$={p.tax_id$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <RegistrationCode$ data_path$={p.registration_code$} horizontal_stretch$ auto_max_width$={false}/>
                    <Phone$ data_path$={p.phone$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail2$>
                <Detail3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Fax$ data_path$={p.fax$} horizontal_stretch$ auto_max_width$={false}/>
                    <Address$ data_path$={p.address$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail3$>
                <Detail4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <LegalAddress$ data_path$={p.legal_address$} horizontal_stretch$ auto_max_width$={false}/>
                    <StatisticsCode$ data_path$={p.statistics_code$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail4$>
            </DetailFields$>
            </DetailsPage$>
            <BankAccountRelatedPage$ title$="Bank accounts" vertical_stretch$ horizontal_stretch$ >

            <BankAccountRelated$ automatic_object_commands$={false} read_only$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$>
            <BankAccountRelatedBar$ command_source$={BankAccountRelated$} auto_fill$={false}><BankAccountRelatedOpen$ command$={formCommand$("Open", ()=>BankAccountRelated$.open_current_row_$())}/></BankAccountRelatedBar$>
            </BankAccountRelated$>
            </BankAccountRelatedPage$>
            <LegalProfileRelatedPage$ title$="Signatories" vertical_stretch$ horizontal_stretch$ >

            <LegalProfileRelated$ automatic_object_commands$={false} read_only$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$>
            <LegalProfileRelatedBar$ command_source$={LegalProfileRelated$} auto_fill$={false}><LegalProfileRelatedOpen$ command$={formCommand$("Open", ()=>LegalProfileRelated$.open_current_row_$())}/></LegalProfileRelatedBar$>
            </LegalProfileRelated$>
            </LegalProfileRelatedPage$>
            <OrganizationDepartmentRelatedPage$ title$="Divisions" vertical_stretch$ horizontal_stretch$ >

            <OrganizationDepartmentRelated$ automatic_object_commands$={false} read_only$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$>
            <OrganizationDepartmentRelatedBar$ command_source$={OrganizationDepartmentRelated$} auto_fill$={false}><OrganizationDepartmentRelatedOpen$ command$={formCommand$("Open", ()=>OrganizationDepartmentRelated$.open_current_row_$())}/></OrganizationDepartmentRelatedBar$>
            </OrganizationDepartmentRelated$>
            </OrganizationDepartmentRelatedPage$>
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
