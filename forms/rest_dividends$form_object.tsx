import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../shared-ui/document";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {entitySelector} from "../shared-ui/entities";
import {rest_dividends, app_site, rest_attachment, rest_attachment_owner} from "../md";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_button, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records} from "../shared-ui/records";

// auto code here:
/*<<MD*/
export type Form = typeof rest_dividends$form_object
export class rest_dividends$form_object extends md_form {
    declare static readonly owner$: typeof rest_dividends
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_dividends, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 544, description$: "Dividends"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_dividends$form_object extends rest_dividends {
    parameters$: Sys_ui_form_parameters & {main$: rest_dividends}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const {HeadingFields$, CompanyFields$}=items(sys_ui_f_group_usual)
    const {Commands$,AccrualsBar$}=items(sys_ui_f_group_command_bar)
    const {Pages$}=items(sys_ui_f_group_pages)
    const {AccrualsPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_dividends.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_dividends.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const {Header$,Payment$,Additional$}=items(sys_ui_f_group_usual)
    const {Code$,Date$,Enterprise$,Organization$,PaymentDate$,Total$,Founder$,Amount$,Author$,Editor$,Comment$}=items(sys_ui_f_field_input)
    const {Posted$,Management$}=items(sys_ui_f_field_check_box)
    const {Accruals$}=items(sys_ui_f_table_view<typeof f.accruals$>)
    const {EntityNotice$}=items(Decoration)
    const entities=entitySelector(application,f,Organization$,EntityNotice$,()=>isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.enterprise$,p.organization$,p.ref$)(entities.refresh)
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
            <Header$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Code$ data_path$={p.code$} title$="Number"/>
                <Date$ data_path$={p.date$} width$={20}/>
            </Header$>
            <CompanyFields$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                <Organization$ list_choice_mode$ data_path$={p.organization$} horizontal_stretch$ auto_max_width$={false}/>
            </CompanyFields$>
            <EntityNotice$/>
        </HeadingFields$>
        <Payment$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <PaymentDate$ data_path$={p.payment_date$}/>
            <Management$ data_path$={p.management_enabled$}/>
            <Posted$ data_path$={p.posted$} read_only$/>
            <Total$ data_path$={p.total$}/>
        </Payment$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <AccrualsPage$ title$="Accruals" vertical_stretch$ horizontal_stretch$>
                <Accruals$ data_path$={p.accruals$} vertical_stretch$ horizontal_stretch$>
                    <AccrualsBar$ command_source$={Accruals$}/>
                    <Founder$ data_path$={Accruals$.rowPath_$.founder$}/>
                    <Amount$ data_path$={Accruals$.rowPath_$.amount$}/>
                </Accruals$>
            </AccrualsPage$>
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
        <Additional$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} representation$={ui_enum_usual_group_representation.normal_separation$} horizontal_stretch$>
            <Author$ on_change$={applyAuthor} data_path$={p.author$}/>
            <Editor$ data_path$={p.editor$} read_only$/>
        </Additional$>
        <Comment$ data_path$={p.comment$} title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ auto_max_width$={false}/>
    </Form$>
}
