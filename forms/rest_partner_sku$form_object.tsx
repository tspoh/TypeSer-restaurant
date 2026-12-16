import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {sameRef$, isEmptyRef$} from "typeser/ref";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_child_form_items_group, ui_enum_form_item_title_location, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {available} from "../shared-ui/cost";
import {rest_partner_sku, app_site, rest_uom} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_partner_sku$form_object
export class rest_partner_sku$form_object extends md_form {
    declare static readonly owner$: typeof rest_partner_sku
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_partner_sku, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 461, description$: "Partner sku"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_partner_sku$form_object extends rest_partner_sku {
    parameters$: Sys_ui_form_parameters & {main$: rest_partner_sku}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$}=items(sys_ui_f_group_command_bar)
    const {Description$, Code$, Owner$, Sku$, Parent$, Details$, BaseUnit$}=items(sys_ui_f_field_input)
    const {VatRate$, ExternalCode$}=items(sys_ui_f_field_input)
    const {Header1$, Header2$, Detail1$, Detail2$, Extra1$}=items(sys_ui_f_group_usual)
    const {DetailsPage$, AdditionalPage$}=items(sys_ui_f_group_page)
    const {Pages$}=items(sys_ui_f_group_pages)
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!isEmptyRef$(f.base_unit$)&&!sameRef$((await f.base_unit$.get_object_$().then(available)).owner$,f.sku$))event.report_error_$(p.base_unit$,"Choose a unit for the stock item.")
    }}>
        <Commands$></Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Description$ data_path$={p.description$} horizontal_stretch$ auto_max_width$={false}/>
                <Code$ data_path$={p.code$}/>
                <Owner$ data_path$={p.owner$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Sku$ data_path$={p.sku$} title$="SKU" horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Parent$ data_path$={p.parent$} horizontal_stretch$ auto_max_width$={false}/>
                    <Details$ data_path$={p.details$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <BaseUnit$ data_path$={p.base_unit$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:p.sku$,change_mode$:"DontChange"}]}/>
                    <VatRate$ data_path$={p.vat_rate$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail2$>
            </DetailFields$>
            </DetailsPage$>
            <AdditionalPage$ title$="Additional" vertical_stretch$ horizontal_stretch$ >
            <Extra1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <ExternalCode$ data_path$={p.external_code$}/>
            </Extra1$>
            </AdditionalPage$>
        </Pages$>
    </Form$>
}
