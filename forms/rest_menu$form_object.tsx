import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../shared-ui/document";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {FForm} from "typeser/ui";
import {md_form, sys_include_in_interface, attr_ref, attr_scalar, sys_bool} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields} from "typeser/types";
import {type Ref, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_button, sys_ui_f_group_pages} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, preview, openRecipe, metrics} from "../shared-ui/records";
import {money} from "../shared-ui/cost";
import {rest_menu, app_site, rest_department, rest_recipe, rest_norm, rest_attachment, rest_attachment_owner, type rest_menu$list} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_menu$form_object
export class rest_menu$form_object extends md_form {
    declare static readonly owner$: typeof rest_menu
    declare static readonly render_form_$: typeof FormJSX
    declare version_pick$: Ref<rest_recipe>
    declare target_markup$: number
    declare by_department$: boolean
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_menu, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 443, description$: "Menu"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            version_pick$: {role: attr_ref, type: rest_recipe, code$: 1, description$: "Recipe version"},
            target_markup$: {role: attr_scalar, type: rest_norm, code$: 2, description$: "Markup %"},
            by_department$: {role: attr_scalar, type: sys_bool, code$: 3, description$: "Department price"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_menu$form_object extends rest_menu {
    parameters$: Sys_ui_form_parameters & {main$: rest_menu}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {ListAdd$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const {HeadingFields$}=items(sys_ui_f_group_usual)
    const {Commands$, ListBar$, ListDepartmentsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Partner$, Department$, Till$, ListSku$}=items(sys_ui_f_field_input)
    const {ListPrice$, ListVatRate$, ListDepartmentsPrice$, ListDepartmentsVatRate$, ListDepartmentsDepartment$, VersionPick$, ByDepartment$}=items(sys_ui_f_field_input)
    const {TargetMarkup$, Author$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {Posted$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, ListDepartmentsGroup$, Pricing$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {List$}=items(sys_ui_f_table_view<typeof f.list$>)
    const {ListDepartments$}=items(sys_ui_f_table_view<rest_menu$list["departments$"]>)
    const {ListPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {Quote$}=items(Decoration)
    const {Estimate$, Suggest$, AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    const estimates=new WeakMap<object,{cost:number,sku:string,version:string,department?:string}>()
    function estimate(row:object){
        const saved=estimates.get(row)
        if(!saved||saved.sku!==List$.current_data$?.sku$.ref_guid_$||saved.version!==f.version_pick$.ref_guid_$)return
        if(f.by_department$&&saved.department!==ListDepartments$.current_data$?.department$.ref_guid_$)return
        return saved.cost
    }
    const target=()=>f.by_department$?ListDepartments$.current_data$:List$.current_data$
    function quote(){
        const row=target()
        Quote$.title$=row?metrics(estimate(row),row.price$):"Select a price row."
    }
    quote()
    f.use$(List$.path$.current_data$,ListDepartments$.path$.current_data$,p.by_department$,p.list$.ver,p.version_pick$)(quote)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_menu.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_menu.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const applyAuthor=edits.author({target:f,fields:{department:true,organization:false,warehouse:false,source:false}})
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
            </Header1$>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Partner$ data_path$={p.partner$} horizontal_stretch$ auto_max_width$={false}/>
                <Department$ data_path$={p.department$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_department,path$:path<typeof rest_department>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
                <Till$ data_path$={p.till$} horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
            <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header3$>
        </HeadingFields$>
        <Pricing$ horizontal_stretch$ >
        <VersionPick$ data_path$={p.version_pick$}/>
        <ByDepartment$ data_path$={p.by_department$}/>
        <TargetMarkup$ data_path$={p.target_markup$}/>
        </Pricing$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <ListPage$ title$="Dishes" vertical_stretch$ horizontal_stretch$ >
            <List$ data_path$={p.list$} use_alternation_row_color$ height_in_table_rows$={5} >
            <ListBar$ command_source$={List$}>
                <ListAdd$ command_source$={List$} standard_command_key$={keyNames$.add_row$}/>
                <Estimate$ command$={formCommand$("Estimate", async()=>{const item=List$.current_data$,row=target();if(!row||!item)return;await openRecipe(f,f.version_pick$,item.sku$, {price:row.price$,report:cost=>{if(cost===undefined)estimates.delete(row)
            else estimates.set(row,{cost,sku:item.sku$.ref_guid_$,version:f.version_pick$.ref_guid_$,department:f.by_department$?ListDepartments$.current_data$?.department$.ref_guid_$:undefined})
            quote()}})})}/>
                <Suggest$ command$={formCommand$("Propose price", async()=>{const row=target(),cost=row&&estimate(row);if(!row||cost===undefined){Quote$.title$="Complete the estimate for this price first.";return}const price=Number((cost*(1+f.target_markup$/100)).toFixed(2));await preview(f,"Apply price?",[money(row.price$)+" → "+money(price)],()=>{row.price$=price;f.modified$=true;quote()})})}/>
            </ListBar$>
            <ListSku$ data_path$={List$.rowPath_$.sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="SKU"/>
            <ListPrice$ data_path$={List$.rowPath_$.price$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ListVatRate$ data_path$={List$.rowPath_$.vat_rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9}/>
            </List$>
            <ListDepartmentsGroup$ title$="Departments" vertical_stretch$ horizontal_stretch$ visible$={List$.path$.has_current_data_$}>
            <ListDepartments$ data_path$={List$.path$.current_data$!.departments$} use_alternation_row_color$ height_in_table_rows$={5} >
            <ListDepartmentsBar$ command_source$={ListDepartments$}/>
            <ListDepartmentsPrice$ data_path$={ListDepartments$.rowPath_$.price$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ListDepartmentsVatRate$ data_path$={ListDepartments$.rowPath_$.vat_rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9}/>
            <ListDepartmentsDepartment$ data_path$={ListDepartments$.rowPath_$.department$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </ListDepartments$>
            </ListDepartmentsGroup$>
            </ListPage$>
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
        <Quote$/>
        <Extra1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} child_items_width$={ui_enum_child_form_items_width.equal$} representation$={ui_enum_usual_group_representation.normal_separation$} horizontal_stretch$>
            <Author$ on_change$={applyAuthor} data_path$={p.author$} horizontal_stretch$/>
            <Editor$ data_path$={p.editor$} horizontal_stretch$/>
        </Extra1$>
        <Extra2$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <Comment$ data_path$={p.comment$} horizontal_stretch$ auto_max_width$={false}/>
        </Extra2$>
    </Form$>
}
