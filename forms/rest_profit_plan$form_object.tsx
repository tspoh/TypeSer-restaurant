import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../shared-ui/document";
import {sys_ui_f_group_popup, sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_button, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {withObjectCommandErrors$} from "src/platform/ui/form/standard-object-actions";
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
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {FillMenu$}=items(sys_ui_f_group_popup)
    const edits=documentEdits(f,application)
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {PostingDetails$}=items(sys_ui_f_button)
    const {Commands$, IncomeBar$, ExpenditureBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Department$, IncomeIncomeItem$, IncomeAmount$, ExpenditureExpenseItem$}=items(sys_ui_f_field_input)
    const {ExpenditureAmount$, PlanStart$, Interval$, Total$, Author$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {Posted$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Detail1$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Balance$}=items(Decoration)
    const {Income$}=items(sys_ui_f_table_view<typeof f.income$>)
    const {IncomePage$, ExpenditurePage$, DetailsPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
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
                <PostingDetails$ command$={formCommand$("Fill missing items",async()=>{await withObjectCommandErrors$(f,()=>posting.plan(f,false),"Fill missing items")})}/>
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
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <PlanStart$ data_path$={p.plan_start$} horizontal_stretch$ auto_max_width$={false}/>
                    <Interval$ data_path$={p.interval$} horizontal_stretch$ auto_max_width$={false}/>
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
