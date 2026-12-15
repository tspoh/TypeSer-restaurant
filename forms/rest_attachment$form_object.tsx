import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {isEmptyRef$} from "typeser/ref";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_child_form_items_group} from "typeser/ui-enums";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_field_blob_file} from "src/platform/ui/field/FieldFile";
import {rest_attachment, app_site} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_attachment$form_object
export class rest_attachment$form_object extends md_form {
    declare static readonly owner$: typeof rest_attachment
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_attachment, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 465, description$: "Attachment"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_attachment$form_object extends rest_attachment {
    parameters$: Sys_ui_form_parameters & {main$: rest_attachment}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Commands$}=items(sys_ui_f_group_command_bar)
    const {Description$, Owner$, FileName$, CreatedBy$, CreatedAt$, UpdatedBy$, UpdatedAt$}=items(sys_ui_f_field_input)
    const {Header1$, Detail1$, Detail2$, Detail3$}=items(sys_ui_f_group_usual)
    const {File$}=items(sys_ui_f_field_blob_file)
    const {DetailsPage$}=items(sys_ui_f_group_page)
    const {Pages$}=items(sys_ui_f_group_pages)
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(isEmptyRef$(f.owner$))event.report_error_$(p.owner$,"Choose a saved owner.")
    }}>
        <Commands$></Commands$>
        <Header1$ horizontal_stretch$ >
        <Description$ data_path$={p.description$}/>
        <Owner$ data_path$={p.owner$}/>
        </Header1$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
            <File$ data_path$={p.file$} on_change$={({file$})=>{if(file$)f.file_name$=file$.name}}/>
            <FileName$ data_path$={p.file_name$}/>
            </Detail1$>
            <Detail2$ horizontal_stretch$ >
            <CreatedBy$ data_path$={p.created_by$} read_only$/>
            <CreatedAt$ data_path$={p.created_at$} read_only$/>
            </Detail2$>
            <Detail3$ horizontal_stretch$ >
            <UpdatedBy$ data_path$={p.updated_by$} read_only$/>
            <UpdatedAt$ data_path$={p.updated_at$} read_only$/>
            </Detail3$>
            </DetailsPage$>
        </Pages$>
    </Form$>
}
