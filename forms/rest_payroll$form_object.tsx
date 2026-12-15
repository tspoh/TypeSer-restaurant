import * as application from "../md";
import {postingTools} from "../shared-ui/posting";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_button, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_child_form_items_group, ui_enum_column_edit_mode} from "typeser/ui-enums";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {persistentEditorParameters$} from "src/platform/ui/form/standard-object-actions";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, profileDefaults} from "../shared-ui/records";
import {available, money} from "../shared-ui/cost";
import {sum} from "../shared-ui/lines";
import {rest_payroll, app_site, rest_department, rest_attachment, rest_attachment_owner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_payroll$form_object
export class rest_payroll$form_object extends md_form {
    declare static readonly owner$: typeof rest_payroll
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_payroll, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 474, description$: "Payroll"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_payroll$form_object extends rest_payroll {
    parameters$: Sys_ui_form_parameters & {main$: rest_payroll}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Commands$, EmployeesBar$, CommissionsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Partner$, Department$, Basis$, EmployeesQuantity$}=items(sys_ui_f_field_input)
    const {EmployeesPerson$, EmployeesAccrualType$, EmployeesRate$, EmployeesAmount$, EmployeesPosition$, CommissionsExpenseItem$, CommissionsAmount$}=items(sys_ui_f_field_input)
    const {AccrualPeriod$, Total$, ExpenseItem$, Comment$, Author$, Editor$}=items(sys_ui_f_field_input)
    const {Posted$, ExternalPayment$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, Detail1$, Detail2$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Accrued$}=items(Decoration)
    const {Fill$, AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Employees$}=items(sys_ui_f_table_view<typeof f.employees$>)
    const {EmployeesPage$, CommissionsPage$, DetailsPage$, AdditionalPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {Commissions$}=items(sys_ui_f_table_view<typeof f.commissions$>)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    function accrue(){
        Accrued$.title$="Accrued "+money(sum(f.employees$,r=>r.amount$))+" · Commissions "+money(sum(f.commissions$,r=>r.amount$))+" · Document "+money(f.total$)
    }
    accrue()
    f.use$(p.employees$.ver,p.commissions$.ver,p.total$)(accrue)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_payroll.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_payroll.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const {Profile$}=items(sys_ui_f_button)
    Profile$.visible$=isEmptyRef$(f.parameters$.main$.ref$)
    f.use$(p.ref$)(()=>{Profile$.visible$=isEmptyRef$(f.parameters$.main$.ref$)})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!isEmptyRef$(f.department$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.department$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.department$,"Different enterprise.")
    }}>
        <Commands$>
            <Profile$ command$={formCommand$("Author defaults",()=>profileDefaults(f,{department:true,organization:false,warehouse:false,source:false}))}/>
            <Fill$ command$={formCommand$("Add timesheet lines",()=>postingTools(application).addTimesheetLines(f))}/></Commands$>
        <Header1$ horizontal_stretch$ >
        <Code$ data_path$={p.code$}/>
        <Date$ data_path$={p.date$}/>
        <Enterprise$ data_path$={p.enterprise$}/>
        </Header1$>
        <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
        <Partner$ data_path$={p.partner$}/>
        <Department$ data_path$={p.department$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_department,path$:path<typeof rest_department>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]}/>
        <Basis$ data_path$={p.basis$}/>
        </Header2$>
        <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
        <Posted$ data_path$={p.posted$} read_only$/>
        </Header3$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <EmployeesPage$ title$="Employees" vertical_stretch$ horizontal_stretch$ >
            <Employees$ data_path$={p.employees$} use_alternation_row_color$ height_in_table_rows$={8} >
            <EmployeesBar$ command_source$={Employees$}></EmployeesBar$>
            <EmployeesQuantity$ data_path$={Employees$.rowPath_$.quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <EmployeesPerson$ data_path$={Employees$.rowPath_$.person$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <EmployeesAccrualType$ data_path$={Employees$.rowPath_$.accrual_type$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <EmployeesRate$ data_path$={Employees$.rowPath_$.rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <EmployeesAmount$ data_path$={Employees$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <EmployeesPosition$ data_path$={Employees$.rowPath_$.position$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Employees$>
            </EmployeesPage$>
            <CommissionsPage$ title$="Commissions" vertical_stretch$ horizontal_stretch$ >
            <Commissions$ data_path$={p.commissions$} use_alternation_row_color$ height_in_table_rows$={8} >
            <CommissionsBar$ command_source$={Commissions$}></CommissionsBar$>
            <CommissionsExpenseItem$ data_path$={Commissions$.rowPath_$.expense_item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <CommissionsAmount$ data_path$={Commissions$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Commissions$>
            </CommissionsPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
            <AccrualPeriod$ data_path$={p.accrual_period$}/>
            <Total$ data_path$={p.total$}/>
            <ExternalPayment$ data_path$={p.external_payment$}/>
            </Detail1$>
            <Detail2$ horizontal_stretch$ >
            <ExpenseItem$ data_path$={p.expense_item$}/>
            </Detail2$>
            </DetailsPage$>
            <AdditionalPage$ title$="Additional" vertical_stretch$ horizontal_stretch$ >
            <Extra1$ horizontal_stretch$ >
            <Comment$ data_path$={p.comment$}/>
            <Author$ data_path$={p.author$}/>
            </Extra1$>
            <Extra2$ horizontal_stretch$ >
            <Editor$ data_path$={p.editor$}/>
            </Extra2$>
            </AdditionalPage$>
            <AttachmentRelatedPage$ title$="Attachments" vertical_stretch$ horizontal_stretch$ >
            <AttachmentRelatedNew$ command$={formCommand$("New attachments", async()=>{const draft=rest_attachment.create_new_$(); draft.owner$=rest_attachment_owner.adjust_value$(f.parameters$.main$.ref$); await rest_attachment.main_object_form$.open_$(persistentEditorParameters$(draft,f));await AttachmentRelated$.refresh_$()})}/>
            <AttachmentRelated$ automatic_object_commands$={false} read_only$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$>
            <AttachmentRelatedBar$ command_source$={AttachmentRelated$} auto_fill$={false}><AttachmentRelatedOpen$ command$={formCommand$("Open", ()=>AttachmentRelated$.open_current_row_$())}/></AttachmentRelatedBar$>
            </AttachmentRelated$>
            </AttachmentRelatedPage$>
        </Pages$>
        <Accrued$/>
    </Form$>
}
