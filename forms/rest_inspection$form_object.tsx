import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../shared-ui/document";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_button, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records} from "../shared-ui/records";
import {rest_inspection, app_site, rest_attachment, rest_attachment_owner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_inspection$form_object
export class rest_inspection$form_object extends md_form {
    declare static readonly owner$: typeof rest_inspection
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_inspection, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 600, description$: "Inspection"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_inspection$form_object extends rest_inspection {
    parameters$: Sys_ui_form_parameters & {main$: rest_inspection}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const {HeadingFields$}=items(sys_ui_f_group_usual)
    const {Commands$, EmployeesBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Author$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {EmployeesEmployee$, EmployeesInspection$, EmployeesInspectionDate$, EmployeesExpiration$}=items(sys_ui_f_field_input)
    const {Posted$}=items(sys_ui_f_field_check_box)
    const {Header1$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Employees$}=items(sys_ui_f_table_view<typeof f.employees$>)
    const {EmployeesPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_inspection.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_inspection.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const applyAuthor=edits.author({target:f,fields:{department:false,organization:false,warehouse:false,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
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
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header1$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <EmployeesPage$ title$="Employees" vertical_stretch$ horizontal_stretch$ >
            <Employees$ data_path$={p.employees$} use_alternation_row_color$ height_in_table_rows$={8} >
            <EmployeesBar$ command_source$={Employees$}></EmployeesBar$>
            <EmployeesEmployee$ data_path$={Employees$.rowPath_$.employee$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={25}/>
            <EmployeesInspection$ data_path$={Employees$.rowPath_$.inspection$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={25}/>
            <EmployeesInspectionDate$ data_path$={Employees$.rowPath_$.inspection_date$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={15}/>
            <EmployeesExpiration$ data_path$={Employees$.rowPath_$.expiration$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={15}/>
            </Employees$>
            </EmployeesPage$>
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
