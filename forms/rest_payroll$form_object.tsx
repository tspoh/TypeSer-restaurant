import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../shared-ui/document";
import {sys_ui_f_group_popup, sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_button, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {postingTools} from "../shared-ui/posting";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records} from "../shared-ui/records";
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
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {FillMenu$}=items(sys_ui_f_group_popup)
    const edits=documentEdits(f,application)
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, EmployeesBar$, CommissionsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Partner$, Department$, Basis$, EmployeesQuantity$}=items(sys_ui_f_field_input)
    const {EmployeesPerson$, EmployeesAccrualType$, EmployeesRate$, EmployeesAmount$, EmployeesPosition$, CommissionsExpenseItem$, CommissionsAmount$}=items(sys_ui_f_field_input)
    const {AccrualPeriod$, Total$, ExpenseItem$, Comment$, Author$, Editor$}=items(sys_ui_f_field_input)
    const {Posted$, ExternalPayment$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, Detail1$, Detail2$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Accrued$}=items(Decoration)
    const {Fill$, AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Employees$}=items(sys_ui_f_table_view<typeof f.employees$>)
    const {EmployeesPage$, CommissionsPage$, DetailsPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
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
    const applyAuthor=edits.author({target:f,fields:{department:true,organization:false,warehouse:false,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        if(!isEmptyRef$(f.department$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.department$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.department$,"Different enterprise.")
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
            <FillMenu$ title$="Fill">
                <Fill$ command$={formCommand$("Add timesheet lines",()=>postingTools(application).addTimesheetLines(f))}/>
            </FillMenu$>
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
                <Basis$ data_path$={p.basis$} horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
            <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header3$>
        </HeadingFields$>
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
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <AccrualPeriod$ data_path$={p.accrual_period$} horizontal_stretch$ auto_max_width$={false}/>
                    <ExternalPayment$ data_path$={p.external_payment$}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <ExpenseItem$ data_path$={p.expense_item$} horizontal_stretch$ auto_max_width$={false}/>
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
        <Accrued$/>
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
