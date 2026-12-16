import {keyNames$} from "src/platform/core/key-names";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_form_item_title_location, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {FForm} from "typeser/ui";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import {sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_group_page, sys_ui_f_button, sys_ui_f_field_check_box, sys_ui_f_group_pages} from "typeser/ui-items";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {confirmObjectAction$} from "src/platform/ui/form/standard-object-actions";
import {objectCharacteristicItems$} from "src/platform/ui/form/system-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records} from "../shared-ui/records";
import {rest_sku, app_site, rest_uom, rest_recipe, rest_series, rest_attachment, rest_attachment_owner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_sku$form_object
export class rest_sku$form_object extends md_form {
    declare static readonly owner$: typeof rest_sku
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_sku, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 438, description$: "Sku"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_sku$form_object extends rest_sku {
    parameters$: Sys_ui_form_parameters & {main$: rest_sku}
    characteristic_values_$?: unknown
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, RecipeRelatedBar$, UomRelatedBar$, SeriesRelatedBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Description$, Code$, Uom$, Kind$, SkuType$, Parent$, SeriesMode$}=items(sys_ui_f_field_input)
    const {IncomeItem$, SkuCategory$, VatRate$, PreparationType$, AlcoholType$, UnitWeight$, UnitVolume$}=items(sys_ui_f_field_input)
    const {Details$, Activity$}=items(sys_ui_f_field_input)
    const {Header1$, Header2$, Detail1$, Detail2$, Detail3$, Detail4$, Detail5$}=items(sys_ui_f_group_usual)
    const {Detail6$, Detail7$}=items(sys_ui_f_group_usual)
    const {PropertiesPage$, RecipeRelatedPage$, UomRelatedPage$, SeriesRelatedPage$, DetailsPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {RecipeRelated$, UomRelated$, SeriesRelated$, AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {RecipeRelatedNew$, RecipeRelatedOpen$, UomRelatedNew$, UomRelatedOpen$, SeriesRelatedNew$, SeriesRelatedOpen$, AttachmentRelatedNew$}=items(sys_ui_f_button)
    const {AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {LegacyModifier$, InventoryEnabled$}=items(sys_ui_f_field_check_box)
    const {Pages$}=items(sys_ui_f_group_pages)
    const syncRecipeRelated=()=>{
        RecipeRelatedPage$.visible$=!isEmptyRef$(rest_sku.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(RecipeRelatedPage$.visible$) RecipeRelated$.data_path$=records(rest_recipe,rest_recipe.fields_$.sku$,rest_sku.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncRecipeRelated()
    f.use$(p.ref$)(syncRecipeRelated)
    const syncUomRelated=()=>{
        UomRelatedPage$.visible$=!isEmptyRef$(rest_sku.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(UomRelatedPage$.visible$) UomRelated$.data_path$=records(rest_uom,rest_uom.fields_$.owner$,rest_sku.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncUomRelated()
    f.use$(p.ref$)(syncUomRelated)
    const syncSeriesRelated=()=>{
        SeriesRelatedPage$.visible$=!isEmptyRef$(rest_sku.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(SeriesRelatedPage$.visible$) SeriesRelated$.data_path$=records(rest_series,rest_series.fields_$.owner$,rest_sku.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncSeriesRelated()
    f.use$(p.ref$)(syncSeriesRelated)
    let kind=f.kind$
    f.use$(p.kind$)(async()=>{const next=f.kind$;if(sameRef$(kind,next))return;if(!isEmptyRef$(kind)&&!await confirmObjectAction$(f,"Changing kind changes the applicable properties. Check existing values before saving.","Change kind?")){f.kind$=kind;return}kind=next})
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_sku.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_sku.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    return <Form$ auto_fill_check$>
        <Commands$></Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Description$ data_path$={p.description$} horizontal_stretch$ auto_max_width$={false}/>
                <Code$ data_path$={p.code$}/>
                <Uom$ data_path$={p.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:p.ref$,change_mode$:"DontChange"}]} title$="Unit" horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Kind$ data_path$={p.kind$} horizontal_stretch$ auto_max_width$={false}/>
                <SkuType$ data_path$={p.sku_type$} horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Parent$ data_path$={p.parent$} horizontal_stretch$ auto_max_width$={false}/>
                    <SeriesMode$ data_path$={p.series_mode$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <IncomeItem$ data_path$={p.income_item$} horizontal_stretch$ auto_max_width$={false}/>
                    <SkuCategory$ data_path$={p.sku_category$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail2$>
                <Detail3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <LegacyModifier$ data_path$={p.legacy_modifier$}/>
                    <InventoryEnabled$ data_path$={p.inventory_enabled$}/>
                </Detail3$>
                <Detail4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <VatRate$ data_path$={p.vat_rate$} horizontal_stretch$ auto_max_width$={false}/>
                    <PreparationType$ data_path$={p.preparation_type$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail4$>
                <Detail5$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <AlcoholType$ data_path$={p.alcohol_type$} horizontal_stretch$ auto_max_width$={false}/>
                    <UnitWeight$ data_path$={p.unit_weight$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail5$>
                <Detail6$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <UnitVolume$ data_path$={p.unit_volume$} horizontal_stretch$ auto_max_width$={false}/>
                    <Details$ data_path$={p.details$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail6$>
                <Detail7$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Activity$ data_path$={p.activity$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail7$>
            </DetailFields$>
            </DetailsPage$>
            <PropertiesPage$ title$="Properties" vertical_stretch$ horizontal_stretch$ >
            {objectCharacteristicItems$(f,f.parameters$.object_characteristics_$)}
            </PropertiesPage$>
            <RecipeRelatedPage$ title$="Recipes" vertical_stretch$ horizontal_stretch$ >
            <RecipeRelated$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$
                row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$}
                on_create_object$={draft=>{
                    if(draft instanceof rest_recipe)draft.sku$=rest_sku.getRef$(f.parameters$.main$.ref$.ref_guid_$)
                }}>
                <RecipeRelatedBar$ command_source$={RecipeRelated$} auto_fill$={false}>
                    <RecipeRelatedNew$ command_source$={RecipeRelated$} standard_command_key$={keyNames$.add_document$} title$="Add"/>
                    <RecipeRelatedOpen$ command$={formCommand$("Open", ()=>RecipeRelated$.open_current_row_$())}/>
                </RecipeRelatedBar$>
            </RecipeRelated$>
            </RecipeRelatedPage$>
            <UomRelatedPage$ title$="Units" vertical_stretch$ horizontal_stretch$ >
            <UomRelated$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$
                row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$}
                on_create_object$={draft=>{
                    if(draft instanceof rest_uom)draft.owner$=rest_sku.getRef$(f.parameters$.main$.ref$.ref_guid_$)
                }}>
                <UomRelatedBar$ command_source$={UomRelated$} auto_fill$={false}>
                    <UomRelatedNew$ command_source$={UomRelated$} standard_command_key$={keyNames$.add_catalog$} title$="Add"/>
                    <UomRelatedOpen$ command$={formCommand$("Open", ()=>UomRelated$.open_current_row_$())}/>
                </UomRelatedBar$>
            </UomRelated$>
            </UomRelatedPage$>
            <SeriesRelatedPage$ title$="Series" vertical_stretch$ horizontal_stretch$ >
            <SeriesRelated$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$
                row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$}
                on_create_object$={draft=>{
                    if(draft instanceof rest_series)draft.owner$=rest_sku.getRef$(f.parameters$.main$.ref$.ref_guid_$)
                }}>
                <SeriesRelatedBar$ command_source$={SeriesRelated$} auto_fill$={false}>
                    <SeriesRelatedNew$ command_source$={SeriesRelated$} standard_command_key$={keyNames$.add_catalog$} title$="Add"/>
                    <SeriesRelatedOpen$ command$={formCommand$("Open", ()=>SeriesRelated$.open_current_row_$())}/>
                </SeriesRelatedBar$>
            </SeriesRelated$>
            </SeriesRelatedPage$>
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
    </Form$>
}
