import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {afterRowEdit, documentEdits} from "../shared-ui/document";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {FForm} from "typeser/ui";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import {available, compatible, makeReader} from "../shared-ui/cost";
import {records} from "../shared-ui/records";
import {sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_button, sys_ui_f_group_pages} from "typeser/ui-items";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {rest_supplier_prices, app_site, rest_sku, rest_partner_sku, rest_attachment, rest_attachment_owner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_supplier_prices$form_object
export class rest_supplier_prices$form_object extends md_form {
    declare static readonly owner$: typeof rest_supplier_prices
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_supplier_prices, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 444, description$: "Supplier prices"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_supplier_prices$form_object extends rest_supplier_prices {
    parameters$: Sys_ui_form_parameters & {main$: rest_supplier_prices}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const rowEdit=afterRowEdit()
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, GoodsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Partner$, GoodsPartnerSku$, GoodsNetPrice$, GoodsGrossPrice$, GoodsPartnerUnit$}=items(sys_ui_f_field_input)
    const {Author$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {PartnerInput$, Posted$, PriceIncludesVat$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Detail1$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Goods$}=items(sys_ui_f_table_view<typeof f.goods$>)
    const {GoodsPage$, DetailsPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Pages$}=items(sys_ui_f_group_pages)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_supplier_prices.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_supplier_prices.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const reader=makeReader()
    async function mapping(row:NonNullable<typeof Goods$.current_data$>){
        const value=row.partner_sku$
        if(!value||isEmptyRef$(value)||f.partner_input$!==(value instanceof rest_partner_sku))throw Error("Select a matching item.")
        if(value instanceof rest_partner_sku){
            const mapped=await rest_partner_sku.getRef$(value.ref_guid_$).get_object_$().then(available)
            const partner=await f.partner$.get_object_$().then(available)
            if(!sameRef$(mapped.owner$,partner.default_catalog$)||isEmptyRef$(mapped.sku$))throw Error("Check supplier catalog and item mapping.")
            return {sku:mapped.sku$,unit:mapped.base_unit$}
        }
        const sku=rest_sku.getRef$(value.ref_guid_$)
        return {sku,unit:(await reader.product(sku)).uom$}
    }
    function itemChanged(){
        const row=Goods$.current_data$
        if(!row||!row.partner_sku$||isEmptyRef$(row.partner_sku$))return
        const item=row.partner_sku$,partner=f.partner$,before=row.partner_unit$
        void edits.run("Unit",async()=>{
            const {sku,unit}=await mapping(row)
            compatible(sku,await reader.unit(unit))
            if(!f.lifetime_signal_$.aborted&&[...f.goods$].includes(row)&&sameRef$(partner,f.partner$)&&
                sameRef$(item,row.partner_sku$)&&sameRef$(before,row.partner_unit$))row.partner_unit$=unit
        })
    }
    const applyAuthor=edits.author()
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        for(const r of f.goods$)try{
            const {sku}=await mapping(r)
            compatible(sku,await reader.unit(r.partner_unit$))
        }catch{event.report_table_error_$(Goods$,r,GoodsPartnerUnit$,"Check the selected supplier, item mapping and unit.")}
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
                <Partner$ data_path$={p.partner$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <PartnerInput$ data_path$={p.partner_input$}/>
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header2$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <GoodsPage$ title$="Goods" vertical_stretch$ horizontal_stretch$ >
            <Goods$ data_path$={p.goods$} on_row_editor_open$={()=>{
                const row=Goods$.current_data$
                if(!row)return
                const sku=row.partner_sku$,unit=row.partner_unit$
                rowEdit.watch(()=>{
                    if(!sameRef$(sku,row.partner_sku$)&&sameRef$(unit,row.partner_unit$))itemChanged()
                })
            }} on_edit_end$={rowEdit.end} use_alternation_row_color$ height_in_table_rows$={8} >
            <GoodsBar$ command_source$={Goods$}/>
            <GoodsPartnerSku$ on_change$={itemChanged} data_path$={Goods$.rowPath_$.partner_sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={23}/>
            <GoodsNetPrice$ data_path$={Goods$.rowPath_$.net_price$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsGrossPrice$ data_path$={Goods$.rowPath_$.gross_price$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsPartnerUnit$ data_path$={Goods$.rowPath_$.partner_unit$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Goods$>
            </GoodsPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <PriceIncludesVat$ data_path$={p.price_includes_vat$}/>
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
