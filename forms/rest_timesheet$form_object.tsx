import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../shared-ui/document";
import {sys_ui_f_group_popup, sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_button, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {withObjectCommandErrors$} from "src/platform/ui/form/standard-object-actions";
import {postingTools} from "../shared-ui/posting";
import {md_form, sys_include_in_interface, attr_scalar, sys_data_time} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields} from "typeser/types";
import type {FForm} from "typeser/ui";
import {sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, preview, datedView} from "../shared-ui/records";
import {available} from "../shared-ui/cost";
import {sum, dayKey, shiftDay} from "../shared-ui/lines";
import {independentRegisterKeyFromDynamicView$} from "src/platform/runtime/independent-info-register-runtime";
import {rest_timesheet, app_site, rest_department, rest_staffing, rest_attachment, rest_attachment_owner, type rest_timesheet$days} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_timesheet$form_object
export class rest_timesheet$form_object extends md_form {
    declare static readonly owner$: typeof rest_timesheet
    declare static readonly render_form_$: typeof FormJSX
    declare period_start$: Date
    declare period_end$: Date
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_timesheet, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 473, description$: "Timesheet"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            period_start$: {role: attr_scalar, type: sys_data_time, code$: 1, description$: "Start"},
            period_end$: {role: attr_scalar, type: sys_data_time, code$: 2, description$: "Through"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_timesheet$form_object extends rest_timesheet {
    parameters$: Sys_ui_form_parameters & {main$: rest_timesheet}
}

function FormJSX(f: FForm<Form>) {
    const posting=postingTools(application)
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {FillMenu$}=items(sys_ui_f_group_popup)
    const edits=documentEdits(f,application)
    const {HeadingFields$}=items(sys_ui_f_group_usual)
    const {FillStaff$,FillSchedule$}=items(sys_ui_f_button)
    const {Commands$, DaysBar$, DaysHoursBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Department$, DaysEmployee$, DaysPosition$, DaysNorm$}=items(sys_ui_f_field_input)
    const {DaysHoursDate$, DaysHoursHours$, PeriodStart$, PeriodEnd$, Author$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {Posted$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, DaysHoursGroup$, Period$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {HoursTotal$}=items(Decoration)
    const {Days$}=items(sys_ui_f_table_view<typeof f.days$>)
    const {DaysHours$}=items(sys_ui_f_table_view<rest_timesheet$days["hours$"]>)
    const {DaysPage$, StaffPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {TakeShift$, AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Staffing$, AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    f.period_start$=new Date(Date.UTC(f.date$.getUTCFullYear(),f.date$.getUTCMonth(),1))
    f.period_end$=new Date(Date.UTC(f.date$.getUTCFullYear(),f.date$.getUTCMonth()+1,0))
    function plan(){
        Staffing$.data_path$=datedView(rest_staffing,rest_staffing.fields_$.period$,shiftDay(f.period_start$,0),shiftDay(f.period_end$,1),rest_staffing.fields_$.enterprise$,f.enterprise$)
    }
    function hours(){
        const row=Days$.current_data$
        HoursTotal$.title$=row?"Position "+sum(row.hours$,r=>r.hours$)+" h · Norm "+row.norm$+" · Total "+sum(f.days$,d=>sum(d.hours$,r=>r.hours$))+" h":"Select an employee."
    }
    hours()
    plan()
    f.use$(p.days$.ver,Days$.path$.current_data$)(hours)
    f.use$(p.period_start$,p.period_end$,p.enterprise$)(plan)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_timesheet.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_timesheet.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const applyAuthor=edits.author({target:f,fields:{department:true,organization:false,warehouse:false,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        for(const row of f.days$){
            const seen=new Set<string>()
            for(const r of row.hours$){
                if(seen.has(dayKey(r.date$))||r.hours$<0||r.hours$>24){
                    Days$.current_row$=row
                    event.report_table_error_$(DaysHours$,r,DaysHoursDate$,"Check duplicate dates and hours.")
                    return
                }
                seen.add(dayKey(r.date$))
            }
        }
        if(!isEmptyRef$(f.department$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.department$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.department$,"Different enterprise.")
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
            <FillMenu$ title$="Fill">
                <FillStaff$ command$={formCommand$("Active staff",async()=>{await withObjectCommandErrors$(f,()=>posting.activeStaff(f),"Fill")})}/>
                <FillSchedule$ command$={formCommand$("Fill from schedule",async()=>{await withObjectCommandErrors$(f,()=>posting.activeStaff(f,true),"Fill")})}/>
            </FillMenu$>
        </Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Code$ data_path$={p.code$} title$="Number"/>
                <Date$ data_path$={p.date$} width$={20}/>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Department$ data_path$={p.department$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_department,path$:path<typeof rest_department>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header2$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <DaysPage$ title$="Employees" vertical_stretch$ horizontal_stretch$ >
            <Days$ data_path$={p.days$} use_alternation_row_color$ height_in_table_rows$={5} >
            <DaysBar$ command_source$={Days$}></DaysBar$>
            <DaysEmployee$ data_path$={Days$.rowPath_$.employee$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={22}/>
            <DaysPosition$ data_path$={Days$.rowPath_$.position$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <DaysNorm$ data_path$={Days$.rowPath_$.norm$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Days$>
            <DaysHoursGroup$ title$="Hours" vertical_stretch$ horizontal_stretch$ visible$={Days$.path$.has_current_data_$}>
            <DaysHours$ data_path$={Days$.path$.current_data$!.hours$} use_alternation_row_color$ height_in_table_rows$={5} >
            <DaysHoursBar$ command_source$={DaysHours$}></DaysHoursBar$>
            <DaysHoursDate$ data_path$={DaysHours$.rowPath_$.date$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <DaysHoursHours$ data_path$={DaysHours$.rowPath_$.hours$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </DaysHours$>
            </DaysHoursGroup$>
            </DaysPage$>
            <StaffPage$ title$="Staffing" vertical_stretch$ horizontal_stretch$ >
            <Period$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
            <PeriodStart$ data_path$={p.period_start$}/><PeriodEnd$ data_path$={p.period_end$}/><TakeShift$ command$={formCommand$("Add selected shift", async()=>{
                const key=Staffing$.current_key_$()
                if(!Array.isArray(key))throw Error("Select a shift.")
                const data=await rest_staffing.load_record_$(independentRegisterKeyFromDynamicView$(rest_staffing,key))
                if(!data)throw Error("Shift unavailable.")
                const r=data.row$
                const shift=await r.shift_type$.get_object_$().then(available)
                const row=[...f.days$].find(d=>sameRef$(d.employee$,r.employee$)&&sameRef$(d.position$,r.position$))
                if(row&&[...row.hours$].some(h=>dayKey(h.date$)===dayKey(r.period$)))throw Error("Date already entered for this position.")
                if(!isEmptyRef$(f.department$)&&!sameRef$(r.department$,f.department$))throw Error("Different department.")
                await preview(f,"Add shift?",[r.period$.toISOString().slice(0,10)+" · "+shift.description$+" · "+shift.hours$+" h"],()=>{
                    const day=row??f.days$.addLast({employee$:r.employee$,position$:r.position$})
                    day.hours$.addLast({date$:r.period$,hours$:shift.hours$})
                    Days$.current_row$=day
                    Pages$.current_page$=DaysPage$
                    f.modified$=true
                })
            })}/>
            </Period$>
            <Staffing$ automatic_object_commands$={false} read_only$ vertical_stretch$ horizontal_stretch$/>
            </StaffPage$>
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
        <HoursTotal$/>
        <Extra1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} child_items_width$={ui_enum_child_form_items_width.equal$} representation$={ui_enum_usual_group_representation.normal_separation$} horizontal_stretch$>
            <Author$ on_change$={applyAuthor} data_path$={p.author$} horizontal_stretch$/>
            <Editor$ data_path$={p.editor$} horizontal_stretch$/>
        </Extra1$>
        <Extra2$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <Comment$ data_path$={p.comment$} horizontal_stretch$ auto_max_width$={false}/>
        </Extra2$>
    </Form$>
}
