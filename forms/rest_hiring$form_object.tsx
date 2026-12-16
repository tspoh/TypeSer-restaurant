import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {afterRowEdit, documentEdits} from "../shared-ui/document";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_button, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records} from "../shared-ui/records";
import {available} from "../shared-ui/cost";
import {rest_hiring, app_site, rest_department, rest_attachment, rest_attachment_owner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_hiring$form_object
export class rest_hiring$form_object extends md_form {
    declare static readonly owner$: typeof rest_hiring
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_hiring, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 472, description$: "Hiring"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_hiring$form_object extends rest_hiring {
    parameters$: Sys_ui_form_parameters & {main$: rest_hiring}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const rowEdit=afterRowEdit()
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, EmployeesBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Partner$, Department$, EmployeesPerson$, EmployeesPosition$}=items(sys_ui_f_field_input)
    const {EmployeesHourlyRate$, EmployeesSalary$, EmployeesEmployeeNumber$, EmployeesBonusScale$, HireDate$, Person$, Author$}=items(sys_ui_f_field_input)
    const {Editor$, Comment$}=items(sys_ui_f_field_input)
    const {Posted$, ExternalStaff$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Detail1$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Employees$}=items(sys_ui_f_table_view<typeof f.employees$>)
    const {EmployeesPage$, DetailsPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    function employer(){Partner$.visible$=f.external_staff$}
    employer()
    f.use$(p.external_staff$)(employer)
    function positionChanged(){
        const row=Employees$.current_data$
        if(!row||isEmptyRef$(row.position$))return
        const position=row.position$,salary=row.salary$,rate=row.hourly_rate$
        void edits.run("Position",async()=>{
            const terms=await position.get_object_$().then(available)
            if(f.lifetime_signal_$.aborted||![...f.employees$].includes(row)||!sameRef$(row.position$,position))return
            if(row.salary$===salary)row.salary$=terms.salary$
            if(row.hourly_rate$===rate)row.hourly_rate$=terms.rate$
        })
    }
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_hiring.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_hiring.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const applyAuthor=edits.author({target:f,fields:{department:true,organization:false,warehouse:false,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        if(f.external_staff$&&isEmptyRef$(f.partner$))event.report_error_$(p.partner$,"Choose employer.")
        if(!isEmptyRef$(f.department$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.department$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.department$,"Different enterprise.")
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
        </Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Code$ data_path$={p.code$} title$="Number"/>
                <Date$ data_path$={p.date$} width$={20}/>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Partner$ data_path$={p.partner$} horizontal_stretch$ auto_max_width$={false}/>
                <Department$ data_path$={p.department$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_department,path$:path<typeof rest_department>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header2$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <EmployeesPage$ title$="Employees" vertical_stretch$ horizontal_stretch$ >
            <Employees$ data_path$={p.employees$} on_row_editor_open$={()=>{
                const row=Employees$.current_data$
                if(!row)return
                const position=row.position$,salary=row.salary$,rate=row.hourly_rate$
                rowEdit.watch(()=>{
                    if(!sameRef$(position,row.position$)&&salary===row.salary$&&rate===row.hourly_rate$)positionChanged()
                })
            }} on_edit_end$={rowEdit.end} use_alternation_row_color$ height_in_table_rows$={8} >
            <EmployeesBar$ command_source$={Employees$}></EmployeesBar$>
            <EmployeesPerson$ data_path$={Employees$.rowPath_$.person$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <EmployeesPosition$ on_change$={positionChanged} data_path$={Employees$.rowPath_$.position$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <EmployeesHourlyRate$ data_path$={Employees$.rowPath_$.hourly_rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <EmployeesSalary$ data_path$={Employees$.rowPath_$.salary$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <EmployeesEmployeeNumber$ data_path$={Employees$.rowPath_$.employee_number$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <EmployeesBonusScale$ data_path$={Employees$.rowPath_$.bonus_scale$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Employees$>
            </EmployeesPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <ExternalStaff$ data_path$={p.external_staff$}/>
                    <HireDate$ data_path$={p.hire_date$} horizontal_stretch$ auto_max_width$={false}/>
                    <Person$ data_path$={p.person$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
            </DetailFields$>
            </DetailsPage$>
            <AttachmentRelatedPage$ title$="Attachments" vertical_stretch$ horizontal_stretch$ >
            <AttachmentRelated$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$
                row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$}
                on_create_object$={draft=>{
                    if(draft instanceof rest_attachment)draft.owner$=rest_attachment_owner.adjust_value$(f.parameters$.main$.ref$)
                }}>
                <AttachmentRelatedBar$ command_source$={AttachmentRelated$} auto_fill$={false}>
                    <AttachmentRelatedNew$ command_source$={AttachmentRelated$} standard_command_key$={keyNames$.add_catalog$} title$="Add"/>
                    <AttachmentRelatedOpen$ command$={formCommand$("Open", ()=>AttachmentRelated$.open_current_row_$())}/>
                </AttachmentRelatedBar$>
            </AttachmentRelated$>
            </AttachmentRelatedPage$>
        </Pages$>
        <Extra1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} child_items_width$={ui_enum_child_form_items_width.equal$} representation$={ui_enum_usual_group_representation.normal_separation$} horizontal_stretch$>
            <Author$ on_change$={applyAuthor} data_path$={p.author$} horizontal_stretch$/>
            <Editor$ data_path$={p.editor$} horizontal_stretch$/>
        </Extra1$>
        <Extra2$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <Comment$ data_path$={p.comment$} horizontal_stretch$ auto_max_width$={false}/>
        </Extra2$>
    </Form$>
}
