import {ui_enum_child_form_items_group, ui_enum_form_item_title_location, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {FForm} from "typeser/ui";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {rest_uom, app_site} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_uom$form_object
export class rest_uom$form_object extends md_form {
    declare static readonly owner$: typeof rest_uom
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_uom, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 439, description$: "Uom"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_uom$form_object extends rest_uom {
    parameters$: Sys_ui_form_parameters & {main$: rest_uom}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$}=items(sys_ui_f_group_command_bar)
    const {Description$, Code$, Owner$, Symbol$, StandardUnit$, LegacyWeight$, LegacyVolume$}=items(sys_ui_f_field_input)
    const {Factor$, GrossWeight$, PackageWeight$}=items(sys_ui_f_field_input)
    const {Header1$, Detail1$, Detail2$, Detail3$, Detail4$}=items(sys_ui_f_group_usual)
    const {Example$}=items(Decoration)
    const {DetailsPage$}=items(sys_ui_f_group_page)
    const {Pages$}=items(sys_ui_f_group_pages)
    const example=()=>{Example$.title$="10 units = "+(f.factor$*10).toFixed(3)+" storage units"}
    example()
    f.use$(p.factor$)(example)
    return <Form$ auto_fill_check$ on_fill_check_processing$={event=>{
        if(!(f.factor$>0)) event.report_error_$(p.factor$,"Enter a positive storage factor.")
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
                    <Symbol$ data_path$={p.symbol$} horizontal_stretch$ auto_max_width$={false}/>
                    <StandardUnit$ data_path$={p.standard_unit$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <LegacyWeight$ data_path$={p.legacy_weight$} horizontal_stretch$ auto_max_width$={false}/>
                    <LegacyVolume$ data_path$={p.legacy_volume$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail2$>
                <Detail3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Factor$ data_path$={p.factor$} horizontal_stretch$ auto_max_width$={false}/>
                    <GrossWeight$ data_path$={p.gross_weight$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail3$>
                <Detail4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <PackageWeight$ data_path$={p.package_weight$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail4$>
            </DetailFields$>
            </DetailsPage$>
        </Pages$>
        <Example$/>
    </Form$>
}
