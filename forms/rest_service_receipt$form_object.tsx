import {entitySelector} from "../shared-ui/entities";
import * as application from "../md";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_button, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_child_form_items_group, ui_enum_column_edit_mode} from "typeser/ui-enums";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {persistentEditorParameters$} from "src/platform/ui/form/standard-object-actions";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, preview, profileDefaults} from "../shared-ui/records";
import {available, money} from "../shared-ui/cost";
import {sum, vat, round, shiftDay} from "../shared-ui/lines";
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
    const {Commands$, ServicesBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Organization$, Partner$, ServicesExpenseItem$, ServicesCostDepartment$}=items(sys_ui_f_field_input)
    const {OriginPayment$}=items(sys_ui_f_field_input)
    const {ServicesAmount$, ServicesVatRate$, ServicesVat$, IncomingNumber$, DueDate$, Total$, Author$}=items(sys_ui_f_field_input)
    const {Editor$, Comment$}=items(sys_ui_f_field_input)
    const {Posted$, ManagementEnabled$, ApplyVat$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Detail1$, Detail2$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Balance$}=items(Decoration)
    const {Taxes$, SuggestDate$, AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Services$}=items(sys_ui_f_table_view<typeof f.services$>)
    const {ServicesPage$, DetailsPage$, AdditionalPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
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
    const {Profile$}=items(sys_ui_f_button)
    Profile$.visible$=isEmptyRef$(f.parameters$.main$.ref$)
    f.use$(p.ref$)(()=>{Profile$.visible$=isEmptyRef$(f.parameters$.main$.ref$)})
    const {EntityNotice$}=items(Decoration)
    const entities=entitySelector(application,f,Organization$,EntityNotice$,()=>isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.enterprise$,p.organization$,p.ref$,p.payment$)(entities.refresh)
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        const problem=await entities.check()
        if(problem)event.report_error_$(p.enterprise$,problem)
    }}>
        <Commands$>
            <Profile$ command$={formCommand$("Author defaults",()=>profileDefaults(f,{department:false,organization:true,warehouse:false,source:false},application))}/>
            <Taxes$ command$={formCommand$("Calculate VAT", async()=>{
            const rows=[...f.services$].map(row=>({row,amount:f.apply_vat$?round(row.amount$*vat(rest_vat_rate,row.vat_rate$)):0}))
            await preview(f,"VAT from net amounts?",rows.map(c=>money(c.row.vat$)+" → "+money(c.amount)),()=>{for(const c of rows)c.row.vat$=c.amount;f.modified$=true})
        })}/>
        <SuggestDate$ command$={formCommand$("Payment terms", async()=>{
            if(isEmptyRef$(f.partner$))throw Error("Choose a partner.")
            const partner=await f.partner$.get_object_$().then(available)
            const date=shiftDay(f.date$,partner.payment_days$)
            await preview(f,"Set due date?",[date.toISOString().slice(0,10)],()=>{f.due_date$=date;f.modified$=true})
        })}/></Commands$>
        <Header1$ horizontal_stretch$ >
        <Code$ data_path$={p.code$}/>
        <Date$ data_path$={p.date$}/>
        <Enterprise$ data_path$={p.enterprise$}/>
        </Header1$>
        <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
        <Organization$ list_choice_mode$ data_path$={p.organization$}/>
        <EntityNotice$/>
        <Partner$ data_path$={p.partner$}/>
        <Posted$ data_path$={p.posted$} read_only$/>
        <OriginPayment$ data_path$={p.payment$}/>
        </Header2$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <ServicesPage$ title$="Services" vertical_stretch$ horizontal_stretch$ >
            <Services$ data_path$={p.services$} use_alternation_row_color$ height_in_table_rows$={8} >
            <ServicesBar$ command_source$={Services$}></ServicesBar$>
            <ServicesExpenseItem$ data_path$={Services$.rowPath_$.expense_item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ServicesCostDepartment$ data_path$={Services$.rowPath_$.cost_department$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ServicesAmount$ data_path$={Services$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ServicesVatRate$ data_path$={Services$.rowPath_$.vat_rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ServicesVat$ data_path$={Services$.rowPath_$.vat$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Services$>
            </ServicesPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
            <IncomingNumber$ data_path$={p.incoming_number$}/>
            <ManagementEnabled$ data_path$={p.management_enabled$}/>
            <DueDate$ data_path$={p.due_date$}/>
            </Detail1$>
            <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
            <Total$ data_path$={p.total$}/>
            <ApplyVat$ data_path$={p.apply_vat$}/>
            </Detail2$>
            </DetailsPage$>
            <AdditionalPage$ title$="Additional" vertical_stretch$ horizontal_stretch$ >
            <Extra1$ horizontal_stretch$ >
            <Author$ data_path$={p.author$}/>
            <Editor$ data_path$={p.editor$}/>
            </Extra1$>
            <Extra2$ horizontal_stretch$ >
            <Comment$ data_path$={p.comment$}/>
            </Extra2$>
            </AdditionalPage$>
            <AttachmentRelatedPage$ title$="Attachments" vertical_stretch$ horizontal_stretch$ >
            <AttachmentRelatedNew$ command$={formCommand$("New attachments", async()=>{const draft=rest_attachment.create_new_$(); draft.owner$=rest_attachment_owner.adjust_value$(f.parameters$.main$.ref$); await rest_attachment.main_object_form$.open_$(persistentEditorParameters$(draft,f));await AttachmentRelated$.refresh_$()})}/>
            <AttachmentRelated$ automatic_object_commands$={false} read_only$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$>
            <AttachmentRelatedBar$ command_source$={AttachmentRelated$} auto_fill$={false}><AttachmentRelatedOpen$ command$={formCommand$("Open", ()=>AttachmentRelated$.open_current_row_$())}/></AttachmentRelatedBar$>
            </AttachmentRelated$>
            </AttachmentRelatedPage$>
        </Pages$>
        <Balance$/>
    </Form$>
}
