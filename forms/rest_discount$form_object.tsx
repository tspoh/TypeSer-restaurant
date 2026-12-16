import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_field_check_box, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {rest_discount, app_site} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_discount$form_object
export class rest_discount$form_object extends md_form {
    declare static readonly owner$: typeof rest_discount
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_discount, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 464, description$: "Discount"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_discount$form_object extends rest_discount {
    parameters$: Sys_ui_form_parameters & {main$: rest_discount}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, ConditionsBar$}=items(sys_ui_f_group_command_bar)
    const {Description$, Code$, ConditionsValidFrom$, ConditionsValidTo$, ConditionsStartTime$, ConditionsEndTime$, ConditionsLimit$}=items(sys_ui_f_field_input)
    const {ConditionsSkuScope$, ConditionsPartnerScope$, ConditionsMinimumTotal$, ConditionsContent$, Size$, Category$, Applicability$}=items(sys_ui_f_field_input)
    const {Rounding$, RoundingMethod$}=items(sys_ui_f_field_input)
    const {Header1$, Detail1$, Detail2$, Detail3$, Detail4$, Detail5$}=items(sys_ui_f_group_usual)
    const {Conditions$}=items(sys_ui_f_table_view<typeof f.conditions$>)
    const {ConditionsUnlimited$, ConditionsMonday$, ConditionsTuesday$, ConditionsWednesday$, ConditionsThursday$, ConditionsFriday$, ConditionsSaturday$}=items(sys_ui_f_field_check_box)
    const {ConditionsSunday$, ConditionsFastFood$, ConditionsRestaurant$, ConditionsUnrestricted$, Gift$, HideOnReceipt$, ManualDiscount$}=items(sys_ui_f_field_check_box)
    const {Markup$, Blocked$}=items(sys_ui_f_field_check_box)
    const {ConditionsPage$, DetailsPage$}=items(sys_ui_f_group_page)
    const {Pages$}=items(sys_ui_f_group_pages)
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        for(const r of f.conditions$)if(!r.unlimited$&&r.valid_to$<r.valid_from$)event.report_table_error_$(Conditions$,r,ConditionsValidTo$,"Check the date range.")
    }}>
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
                    <Gift$ data_path$={p.gift$}/>
                    <HideOnReceipt$ data_path$={p.hide_on_receipt$}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <ManualDiscount$ data_path$={p.manual_discount$}/>
                    <Markup$ data_path$={p.markup$}/>
                </Detail2$>
                <Detail3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Size$ data_path$={p.size$} horizontal_stretch$ auto_max_width$={false}/>
                    <Category$ data_path$={p.category$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail3$>
                <Detail4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Applicability$ data_path$={p.applicability$} horizontal_stretch$ auto_max_width$={false}/>
                    <Rounding$ data_path$={p.rounding$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail4$>
                <Detail5$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <RoundingMethod$ data_path$={p.rounding_method$} horizontal_stretch$ auto_max_width$={false}/>
                    <Blocked$ data_path$={p.blocked$}/>
                </Detail5$>
            </DetailFields$>
            </DetailsPage$>
            <ConditionsPage$ title$="Conditions" vertical_stretch$ horizontal_stretch$ >
            <Conditions$ data_path$={p.conditions$} use_alternation_row_color$ height_in_table_rows$={8} >
            <ConditionsBar$ command_source$={Conditions$}></ConditionsBar$>
            <ConditionsValidFrom$ data_path$={Conditions$.rowPath_$.valid_from$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ConditionsValidTo$ data_path$={Conditions$.rowPath_$.valid_to$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ConditionsStartTime$ data_path$={Conditions$.rowPath_$.start_time$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ConditionsEndTime$ data_path$={Conditions$.rowPath_$.end_time$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ConditionsUnlimited$ data_path$={Conditions$.rowPath_$.unlimited$}/>
            <ConditionsMonday$ data_path$={Conditions$.rowPath_$.monday$}/>
            <ConditionsTuesday$ data_path$={Conditions$.rowPath_$.tuesday$}/>
            <ConditionsWednesday$ data_path$={Conditions$.rowPath_$.wednesday$}/>
            <ConditionsThursday$ data_path$={Conditions$.rowPath_$.thursday$}/>
            <ConditionsFriday$ data_path$={Conditions$.rowPath_$.friday$}/>
            <ConditionsSaturday$ data_path$={Conditions$.rowPath_$.saturday$}/>
            <ConditionsSunday$ data_path$={Conditions$.rowPath_$.sunday$}/>
            <ConditionsLimit$ data_path$={Conditions$.rowPath_$.limit$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ConditionsSkuScope$ data_path$={Conditions$.rowPath_$.sku_scope$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ConditionsPartnerScope$ data_path$={Conditions$.rowPath_$.partner_scope$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ConditionsMinimumTotal$ data_path$={Conditions$.rowPath_$.minimum_total$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ConditionsFastFood$ data_path$={Conditions$.rowPath_$.fast_food$}/>
            <ConditionsRestaurant$ data_path$={Conditions$.rowPath_$.restaurant$}/>
            <ConditionsUnrestricted$ data_path$={Conditions$.rowPath_$.unrestricted$}/>
            <ConditionsContent$ data_path$={Conditions$.rowPath_$.content$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Conditions$>
            </ConditionsPage$>
        </Pages$>
    </Form$>
}
