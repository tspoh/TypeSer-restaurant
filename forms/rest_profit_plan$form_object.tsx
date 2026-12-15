import * as application from "../md";
import {withObjectCommandErrors$} from "src/platform/ui/form/standard-object-actions";
import {postingTools} from "../shared-ui/posting";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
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
import {records, profileDefaults} from "../shared-ui/records";
import {available, money} from "../shared-ui/cost";
import {sum} from "../shared-ui/lines";
import {rest_profit_plan, app_site, rest_department, rest_attachment, rest_attachment_owner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_profit_plan$form_object
export class rest_profit_plan$form_object extends md_form {
    declare static readonly owner$: typeof rest_profit_plan
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_profit_plan, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 471, description$: "Profit plan"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_profit_plan$form_object extends rest_profit_plan {
    parameters$: Sys_ui_form_parameters & {main$: rest_profit_plan}
}

function FormJSX(f: FForm<Form>) {
    const posting=postingTools(application)
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {PostingDetails$}=items(sys_ui_f_button)
    const {Commands$, IncomeBar$, ExpenditureBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Department$, IncomeIncomeItem$, IncomeAmount$, ExpenditureExpenseItem$}=items(sys_ui_f_field_input)
    const {ExpenditureAmount$, PlanStart$, Interval$, Total$, Author$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {Posted$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Detail1$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Balance$}=items(Decoration)
    const {Income$}=items(sys_ui_f_table_view<typeof f.income$>)
    const {IncomePage$, ExpenditurePage$, DetailsPage$, AdditionalPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {Expenditure$}=items(sys_ui_f_table_view<typeof f.expenditure$>)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Pages$}=items(sys_ui_f_group_pages)
    function balance(){
        const income=sum(f.income$,r=>r.amount$),expense=sum(f.expenditure$,r=>r.amount$)
        Balance$.title$="Income "+money(income)+" · Expenditure "+money(expense)+" · Balance "+money(income-expense)
    }
    balance()
    f.use$(p.income$.ver,p.expenditure$.ver)(balance)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_profit_plan.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_profit_plan.getRef$(f.parameters$.main$.ref$.ref_guid_$))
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
            <PostingDetails$ command$={formCommand$("Fill missing items",async()=>{await withObjectCommandErrors$(f,()=>posting.plan(f,false),"Fill missing items")})}/>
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
            <IncomePage$ title$="Income" vertical_stretch$ horizontal_stretch$ >
            <Income$ data_path$={p.income$} use_alternation_row_color$ height_in_table_rows$={8} >
            <IncomeBar$ command_source$={Income$}></IncomeBar$>
            <IncomeIncomeItem$ data_path$={Income$.rowPath_$.income_item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <IncomeAmount$ data_path$={Income$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Income$>
            </IncomePage$>
            <ExpenditurePage$ title$="Expenditure" vertical_stretch$ horizontal_stretch$ >
            <Expenditure$ data_path$={p.expenditure$} use_alternation_row_color$ height_in_table_rows$={8} >
            <ExpenditureBar$ command_source$={Expenditure$}></ExpenditureBar$>
            <ExpenditureExpenseItem$ data_path$={Expenditure$.rowPath_$.expense_item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ExpenditureAmount$ data_path$={Expenditure$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Expenditure$>
            </ExpenditurePage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <Detail1$ horizontal_stretch$ >
            <PlanStart$ data_path$={p.plan_start$}/>
            <Interval$ data_path$={p.interval$}/>
            <Total$ data_path$={p.total$}/>
            </Detail1$>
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
