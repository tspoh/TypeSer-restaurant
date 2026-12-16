import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../shared-ui/document";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {entitySelector} from "../shared-ui/entities";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_button, sys_ui_f_group_pages} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records} from "../shared-ui/records";
import {available, money} from "../shared-ui/cost";
import {sum} from "../shared-ui/lines";
import {rest_offset, app_site, rest_opening, rest_receipt, rest_sale, rest_service_receipt, rest_attachment, rest_attachment_owner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_offset$form_object
export class rest_offset$form_object extends md_form {
    declare static readonly owner$: typeof rest_offset
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_offset, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 469, description$: "Offset"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_offset$form_object extends rest_offset {
    parameters$: Sys_ui_form_parameters & {main$: rest_offset}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const {HeadingFields$, CompanyFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, PartnersBar$, CostsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Organization$, Partner$, Basis$, PartnersPartner$}=items(sys_ui_f_field_input)
    const {PartnersPartnerType$, PartnersAmount$, PartnersItem$, PartnersBasis$, CostsExpenseItem$, CostsDepartment$, CostsAmount$}=items(sys_ui_f_field_input)
    const {PartnerType$, Item$, Total$, Author$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {Posted$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, Detail1$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Balances$}=items(Decoration)
    const {Partners$}=items(sys_ui_f_table_view<typeof f.partners$>)
    const {PartnersPage$, CostsPage$, DetailsPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {Costs$}=items(sys_ui_f_table_view<typeof f.costs$>)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Pages$}=items(sys_ui_f_group_pages)
    function balances(){
        Balances$.title$="Partners "+money(sum(f.partners$,r=>r.amount$))+" · Costs "+money(sum(f.costs$,r=>r.amount$))+" · Document "+money(f.total$)
    }
    balances()
    f.use$(p.partners$.ver,p.costs$.ver,p.total$)(balances)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_offset.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_offset.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const {EntityNotice$}=items(Decoration)
    const entities=entitySelector(application,f,Organization$,EntityNotice$,()=>isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.enterprise$,p.organization$,p.ref$)(entities.refresh)
    const applyAuthor=edits.author({target:f,fields:{department:false,organization:true,warehouse:false,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        const problem=await entities.check()
        if(problem)event.report_error_$(p.enterprise$,problem)
        for(const r of [f,...f.partners$]){
            if(!r.basis$||isEmptyRef$(r.basis$))continue
            const basis=r.basis$,id=basis.ref_guid_$
            const doc=available(await (basis instanceof rest_opening?rest_opening.getRef$(id):
                basis instanceof rest_sale?rest_sale.getRef$(id):
                basis instanceof rest_receipt?rest_receipt.getRef$(id):rest_service_receipt.getRef$(id)).get_object_$())
            const valid=doc instanceof rest_opening?[...doc.partner_balances$].some(b=>sameRef$(b.partner$,r.partner$)):sameRef$(doc.partner$,r.partner$)
            if(!valid){
                if("children" in r)event.report_table_error_$(Partners$,r,PartnersBasis$,"Partner mismatch.")
                else event.report_error_$(p.basis$,"Partner mismatch.")
            }
        }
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
            </Header1$>
            <CompanyFields$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                <Organization$ list_choice_mode$ data_path$={p.organization$} horizontal_stretch$ auto_max_width$={false}/>
            </CompanyFields$>
            <EntityNotice$/>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Partner$ data_path$={p.partner$} horizontal_stretch$ auto_max_width$={false}/>
                <Basis$ data_path$={p.basis$} horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
            <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header3$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <PartnersPage$ title$="Partners" vertical_stretch$ horizontal_stretch$ >
            <Partners$ data_path$={p.partners$} use_alternation_row_color$ height_in_table_rows$={8} >
            <PartnersBar$ command_source$={Partners$}></PartnersBar$>
            <PartnersPartner$ data_path$={Partners$.rowPath_$.partner$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <PartnersPartnerType$ data_path$={Partners$.rowPath_$.partner_type$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <PartnersAmount$ data_path$={Partners$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <PartnersItem$ data_path$={Partners$.rowPath_$.item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <PartnersBasis$ data_path$={Partners$.rowPath_$.basis$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Partners$>
            </PartnersPage$>
            <CostsPage$ title$="Costs" vertical_stretch$ horizontal_stretch$ >
            <Costs$ data_path$={p.costs$} use_alternation_row_color$ height_in_table_rows$={8} >
            <CostsBar$ command_source$={Costs$}></CostsBar$>
            <CostsExpenseItem$ data_path$={Costs$.rowPath_$.expense_item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <CostsDepartment$ data_path$={Costs$.rowPath_$.department$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <CostsAmount$ data_path$={Costs$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Costs$>
            </CostsPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <PartnerType$ data_path$={p.partner_type$} horizontal_stretch$ auto_max_width$={false}/>
                    <Item$ data_path$={p.item$} horizontal_stretch$ auto_max_width$={false}/>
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
        <Balances$/>
        <Extra1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} child_items_width$={ui_enum_child_form_items_width.equal$} representation$={ui_enum_usual_group_representation.normal_separation$} horizontal_stretch$>
            <Author$ on_change$={applyAuthor} data_path$={p.author$} horizontal_stretch$/>
            <Editor$ data_path$={p.editor$} horizontal_stretch$/>
            <Total$ data_path$={p.total$} width$={15}/>
        </Extra1$>
        <Extra2$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <Comment$ data_path$={p.comment$} horizontal_stretch$ auto_max_width$={false}/>
        </Extra2$>
    </Form$>
}
