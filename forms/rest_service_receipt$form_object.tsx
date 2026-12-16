import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits, paymentTerms} from "../shared-ui/document";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {entitySelector} from "../shared-ui/entities";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_button, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records} from "../shared-ui/records";
import {money} from "../shared-ui/cost";
import {sum, vat, round} from "../shared-ui/lines";
import {rest_service_receipt, app_site, rest_vat_rate, rest_attachment, rest_attachment_owner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_service_receipt$form_object
export class rest_service_receipt$form_object extends md_form {
    declare static readonly owner$: typeof rest_service_receipt
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_service_receipt, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 449, description$: "Service receipt"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_service_receipt$form_object extends rest_service_receipt {
    parameters$: Sys_ui_form_parameters & {main$: rest_service_receipt}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const terms=paymentTerms(f,application.rest_date.empty_value_$)
    const {HeadingFields$, CompanyFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, ServicesBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Organization$, Partner$, ServicesExpenseItem$, ServicesCostDepartment$}=items(sys_ui_f_field_input)
    const {OriginPayment$}=items(sys_ui_f_field_input)
    const {ServicesAmount$, ServicesVatRate$, ServicesVat$, IncomingNumber$, DueDate$, Total$, Author$}=items(sys_ui_f_field_input)
    const {Editor$, Comment$}=items(sys_ui_f_field_input)
    const {Posted$, ManagementEnabled$, ApplyVat$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Detail1$, Detail2$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Balance$}=items(Decoration)
    const {AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Services$}=items(sys_ui_f_table_view<typeof f.services$>)
    const {ServicesPage$, DetailsPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    function calculateVat(row:application.rest_service_receipt$services|undefined=Services$.current_data$){
        if(row)row.vat$=f.apply_vat$?round(row.amount$*vat(rest_vat_rate,row.vat_rate$)):0
    }
    let subtotal=round(sum(f.services$,s=>s.amount$))
    f.use$(p.services$.ver)(()=>{
        const next=round(sum(f.services$,s=>s.amount$))
        if(next===subtotal)return
        subtotal=next
        f.total$=next
    })
    function balance(){
        Balance$.title$="Services "+money(sum(f.services$,s=>s.amount$))+" · VAT "+money(sum(f.services$,s=>s.vat$))+" · Document "+money(f.total$)
    }
    balance()
    f.use$(p.services$.ver,p.total$)(balance)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_service_receipt.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_service_receipt.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const {EntityNotice$}=items(Decoration)
    const entities=entitySelector(application,f,Organization$,EntityNotice$,()=>isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.enterprise$,p.organization$,p.ref$,p.payment$)(entities.refresh)
    const applyAuthor=edits.author({target:f,fields:{department:false,organization:true,warehouse:false,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        const problem=await entities.check()
        if(problem)event.report_error_$(p.enterprise$,problem)
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
        </Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Code$ data_path$={p.code$} title$="Number"/>
                <Date$ on_change$={terms.date} data_path$={p.date$} width$={20}/>
            </Header1$>
            <CompanyFields$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                <Organization$ list_choice_mode$ data_path$={p.organization$} horizontal_stretch$ auto_max_width$={false}/>
            </CompanyFields$>
            <EntityNotice$/>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Partner$ on_change$={()=>{void edits.run("Payment terms",terms.partner)}} data_path$={p.partner$} horizontal_stretch$ auto_max_width$={false}/>
                <Posted$ data_path$={p.posted$} read_only$/>
                <OriginPayment$ data_path$={p.payment$} horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <ServicesPage$ title$="Services" vertical_stretch$ horizontal_stretch$ >
            <Services$ data_path$={p.services$} on_row_editor_open$={e=>{
                e.use$(e.path_$.amount$,e.path_$.vat_rate$)(()=>calculateVat(e.row$))
            }} use_alternation_row_color$ height_in_table_rows$={8} >
            <ServicesBar$ command_source$={Services$}></ServicesBar$>
            <ServicesExpenseItem$ data_path$={Services$.rowPath_$.expense_item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ServicesCostDepartment$ data_path$={Services$.rowPath_$.cost_department$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ServicesAmount$ on_change$={()=>calculateVat()} data_path$={Services$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ServicesVatRate$ on_change$={()=>calculateVat()} data_path$={Services$.rowPath_$.vat_rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9}/>
            <ServicesVat$ data_path$={Services$.rowPath_$.vat$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Services$>
            </ServicesPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <IncomingNumber$ data_path$={p.incoming_number$} horizontal_stretch$ auto_max_width$={false}/>
                    <ManagementEnabled$ data_path$={p.management_enabled$}/>
                    <DueDate$ data_path$={p.due_date$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <ApplyVat$ on_change$={()=>{for(const row of f.services$)calculateVat(row)}} data_path$={p.apply_vat$}/>
                </Detail2$>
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
        <Balance$/>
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
