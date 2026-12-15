import * as application from "../md";
import {withObjectCommandErrors$} from "src/platform/ui/form/standard-object-actions";
import {postingTools} from "../shared-ui/posting";
import {md_form, sys_include_in_interface, attr_scalar, sys_data_time} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields} from "typeser/types";
import type {FForm} from "typeser/ui";
import {sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_button, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_child_form_items_group, ui_enum_column_edit_mode} from "typeser/ui-enums";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {persistentEditorParameters$} from "src/platform/ui/form/standard-object-actions";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, preview, profileDefaults} from "../shared-ui/records";
import {available} from "../shared-ui/cost";
import {sum, dayKey, shiftDay} from "../shared-ui/lines";
import {datedView} from "../shared-ui/records";
import {independentRegisterKeyFromDynamicView$} from "src/platform/runtime/independent-info-register-runtime";
import {rest_timesheet, app_site, rest_department, rest_staffing, rest_timesheet$days, rest_attachment, rest_attachment_owner} from "../md";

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
    const {FillStaff$,FillSchedule$}=items(sys_ui_f_button)
    const {Commands$, DaysBar$, DaysHoursBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Department$, DaysEmployee$, DaysPosition$, DaysNorm$}=items(sys_ui_f_field_input)
    const {DaysHoursDate$, DaysHoursHours$, PeriodStart$, PeriodEnd$, Author$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {Posted$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, DaysHoursGroup$, Period$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {HoursTotal$}=items(Decoration)
    const {Days$}=items(sys_ui_f_table_view<typeof f.days$>)
    const {DaysHours$}=items(sys_ui_f_table_view<rest_timesheet$days["hours$"]>)
    const {DaysPage$, StaffPage$, AdditionalPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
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
    const {Profile$}=items(sys_ui_f_button)
    Profile$.visible$=isEmptyRef$(f.parameters$.main$.ref$)
    f.use$(p.ref$)(()=>{Profile$.visible$=isEmptyRef$(f.parameters$.main$.ref$)})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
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
        <Commands$>
            <FillStaff$ command$={formCommand$("Active staff",async()=>{await withObjectCommandErrors$(f,()=>posting.activeStaff(f),"Fill")})}/>
            <FillSchedule$ command$={formCommand$("Fill from schedule",async()=>{await withObjectCommandErrors$(f,()=>posting.activeStaff(f,true),"Fill")})}/>
            <Profile$ command$={formCommand$("Author defaults",()=>profileDefaults(f,{department:true,organization:false,warehouse:false,source:false}))}/>
            </Commands$>
        <Header1$ horizontal_stretch$ >
        <Code$ data_path$={p.code$}/>
        <Date$ data_path$={p.date$}/>
        <Enterprise$ data_path$={p.enterprise$}/>
        </Header1$>
        <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
        <Department$ data_path$={p.department$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_department,path$:path<typeof rest_department>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]}/>
        <Posted$ data_path$={p.posted$} read_only$/>
        </Header2$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <DaysPage$ title$="Employees" vertical_stretch$ horizontal_stretch$ >
            <Days$ data_path$={p.days$} use_alternation_row_color$ height_in_table_rows$={5} >
            <DaysBar$ command_source$={Days$}></DaysBar$>
            <DaysEmployee$ data_path$={Days$.rowPath_$.employee$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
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
        <HoursTotal$/>
    </Form$>
}
