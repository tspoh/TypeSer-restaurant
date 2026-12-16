import {ui_enum_child_form_items_group, ui_enum_form_item_title_location, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {FForm} from "typeser/ui";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {rest_series, app_site} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_series$form_object
export class rest_series$form_object extends md_form {
    declare static readonly owner$: typeof rest_series
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_series, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 440, description$: "Series"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_series$form_object extends rest_series {
    parameters$: Sys_ui_form_parameters & {main$: rest_series}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$}=items(sys_ui_f_group_command_bar)
    const {Description$, Code$, Owner$, ProducedAt$, ExpiresAt$, SupplierNumber$}=items(sys_ui_f_field_input)
    const {Header1$, Detail1$, Detail2$}=items(sys_ui_f_group_usual)
    const {DetailsPage$}=items(sys_ui_f_group_page)
    const {Pages$}=items(sys_ui_f_group_pages)
    return <Form$ auto_fill_check$ on_fill_check_processing$={event=>{
        if(f.expires_at$<=f.produced_at$)event.report_error_$(p.expires_at$,"Expiry must follow production.")
    }}>
        <Commands$></Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Description$ data_path$={p.description$} horizontal_stretch$ auto_max_width$={false}/>
                <Code$ data_path$={p.code$}/>
                <Owner$ data_path$={p.owner$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <ProducedAt$ data_path$={p.produced_at$} horizontal_stretch$ auto_max_width$={false}/>
                    <ExpiresAt$ data_path$={p.expires_at$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <SupplierNumber$ data_path$={p.supplier_number$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail2$>
            </DetailFields$>
            </DetailsPage$>
        </Pages$>
    </Form$>
}
