import {entitySelector} from "../shared-ui/entities";
import * as application from "../md";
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
import {confirmObjectAction$,persistentEditorParameters$} from "src/platform/ui/form/standard-object-actions";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, profileDefaults} from "../shared-ui/records";
import {available, money} from "../shared-ui/cost";
import {sum, round} from "../shared-ui/lines";
import {rest_expense_report, app_site, rest_department, rest_advance_operation, rest_expense_report_operations_row_item_type, rest_supplier_basis, rest_person, rest_partner, rest_opening, rest_payroll, rest_service_receipt, rest_receipt, rest_expense_item, rest_attachment, rest_attachment_owner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_expense_report$form_object
export class rest_expense_report$form_object extends md_form {
    declare static readonly owner$: typeof rest_expense_report
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_expense_report, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 468, description$: "Expense report"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_expense_report$form_object extends rest_expense_report {
    parameters$: Sys_ui_form_parameters & {main$: rest_expense_report}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Commands$, OperationsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Organization$, Department$, Employee$, OperationsOperation$}=items(sys_ui_f_field_input)
    const {OperationsItem$, OperationsAccrualPeriod$, OperationsAmount$, OperationsSupplier$, OperationsBasis$, OperationsPayee$, Total$}=items(sys_ui_f_field_input)
    const {Author$, Comment$, Editor$}=items(sys_ui_f_field_input)
    const {Posted$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, Detail1$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Expenses$}=items(Decoration)
    const {Operations$}=items(sys_ui_f_table_view<typeof f.operations$>)
    const {OperationsPage$, DetailsPage$, AdditionalPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Pages$}=items(sys_ui_f_group_pages)
    const modes=rest_advance_operation
    const previous=new WeakMap<object,NonNullable<typeof Operations$.current_data$>["operation$"]>()
    async function changeRow(){
        for(const r of f.operations$){
            const op=r.operation$,old=previous.get(r)
            previous.set(r,op)
            if(!old||sameRef$(op,old))continue
            const supplier=sameRef$(op,modes.supplier_payment$)
            const fields:string[]=[],actions:(()=>void)[]=[]
            if(!supplier&&!isEmptyRef$(r.supplier$)){fields.push("Supplier");actions.push(()=>{r.supplier$=rest_partner.getRef$()})}
            if(!supplier&&!sameRef$(op,modes.receipt$)&&!isEmptyRef$(r.basis$)){fields.push("Basis");actions.push(()=>{r.basis$=rest_supplier_basis.adjust_value$(null)})}
            if(!supplier&&!sameRef$(op,modes.expense$)&&!isEmptyRef$(r.item$)){fields.push("Item");actions.push(()=>{r.item$=rest_expense_report_operations_row_item_type.adjust_value$(null)})}
            if(!sameRef$(op,modes.payroll$)&&(!isEmptyRef$(r.payee$)||r.accrual_period$.getUTCFullYear()>1)){
                fields.push("Payee and period")
                actions.push(()=>{r.payee$=rest_person.getRef$();r.accrual_period$=new Date("0001-01-01T00:00:00Z")})
            }
            if(!fields.length)continue
            previous.set(r,old)
            r.operation$=rest_advance_operation.getRef$(old.ref_guid_$)
            if(!await confirmObjectAction$(f,fields.join(", "),"Clear incompatible details?"))return
            for(const apply of actions)apply()
            previous.set(r,op)
            r.operation$=op
            expenses()
        }
    }
    void changeRow()
    f.use$(p.operations$.ver)(changeRow)
    function expenses(){
        const op=Operations$.current_data$?.operation$
        const supplier=sameRef$(op,modes.supplier_payment$)
        OperationsSupplier$.visible$=supplier
        OperationsBasis$.visible$=supplier||sameRef$(op,modes.receipt$)
        OperationsItem$.visible$=supplier||sameRef$(op,modes.expense$)
        OperationsPayee$.visible$=OperationsAccrualPeriod$.visible$=sameRef$(op,modes.payroll$)
        Expenses$.title$="Operations "+money(sum(f.operations$,r=>r.amount$))+" · Document "+money(f.total$)
    }
    expenses()
    f.use$(Operations$.path$.current_data$,p.operations$.ver,p.total$)(expenses)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_expense_report.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_expense_report.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const {Profile$}=items(sys_ui_f_button)
    Profile$.visible$=isEmptyRef$(f.parameters$.main$.ref$)
    f.use$(p.ref$)(()=>{Profile$.visible$=isEmptyRef$(f.parameters$.main$.ref$)})
    const {EntityNotice$}=items(Decoration)
    const entities=entitySelector(application,f,Organization$,EntityNotice$,()=>isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.enterprise$,p.organization$,p.ref$)(entities.refresh)
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        const problem=await entities.check()
        if(problem)event.report_error_$(p.enterprise$,problem)
        for(const r of f.operations$){
            if(sameRef$(r.operation$,modes.supplier_payment$)&&isEmptyRef$(r.supplier$))event.report_table_error_$(Operations$,r,OperationsSupplier$,"Select a supplier.")
            if(sameRef$(r.operation$,modes.supplier_payment$)&&r.basis$&&!isEmptyRef$(r.basis$)){
                const ref=r.basis$,id=ref.ref_guid_$
                const basis=available(await (ref instanceof rest_opening?rest_opening.getRef$(id):ref instanceof rest_receipt?rest_receipt.getRef$(id):
                    ref instanceof rest_payroll?rest_payroll.getRef$(id):rest_service_receipt.getRef$(id)).get_object_$())
                const valid=basis instanceof rest_opening?[...basis.partner_balances$].some(b=>sameRef$(b.partner$,r.supplier$)&&(isEmptyRef$(r.item$)||sameRef$(b.item$,r.item$))):sameRef$(basis.partner$,r.supplier$)
                if(!valid)event.report_table_error_$(Operations$,r,OperationsBasis$,"Supplier mismatch.")
            }
            if(sameRef$(r.operation$,modes.expense$)&&!(r.item$ instanceof rest_expense_item))event.report_table_error_$(Operations$,r,OperationsItem$,"Choose an expense item.")
            if(sameRef$(r.operation$,modes.payroll$)&&isEmptyRef$(r.payee$))event.report_table_error_$(Operations$,r,OperationsPayee$,"Choose a payee.")
            if(sameRef$(r.operation$,modes.receipt$)&&!(r.basis$ instanceof rest_receipt))event.report_table_error_$(Operations$,r,OperationsBasis$,"Choose a goods receipt.")
        }
        if(round(sum(f.operations$,r=>r.amount$))!==f.total$)event.report_error_$(p.total$,"Check operation amounts.")
        if(!isEmptyRef$(f.department$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.department$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.department$,"Different enterprise.")
    }}>
        <Commands$>
            <Profile$ command$={formCommand$("Author defaults",()=>profileDefaults(f,{department:true,organization:true,warehouse:false,source:false},application))}/>
            </Commands$>
        <Header1$ horizontal_stretch$ >
        <Code$ data_path$={p.code$}/>
        <Date$ data_path$={p.date$}/>
        <Enterprise$ data_path$={p.enterprise$}/>
        </Header1$>
        <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
        <Organization$ list_choice_mode$ data_path$={p.organization$}/>
        <EntityNotice$/>
        <Department$ data_path$={p.department$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_department,path$:path<typeof rest_department>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]}/>
        <Employee$ data_path$={p.employee$}/>
        </Header2$>
        <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
        <Posted$ data_path$={p.posted$} read_only$/>
        </Header3$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <OperationsPage$ title$="Operations" vertical_stretch$ horizontal_stretch$ >
            <Operations$ data_path$={p.operations$} use_alternation_row_color$ height_in_table_rows$={8} >
            <OperationsBar$ command_source$={Operations$}></OperationsBar$>
            <OperationsOperation$ data_path$={Operations$.rowPath_$.operation$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <OperationsItem$ data_path$={Operations$.rowPath_$.item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <OperationsAccrualPeriod$ data_path$={Operations$.rowPath_$.accrual_period$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <OperationsAmount$ data_path$={Operations$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <OperationsSupplier$ data_path$={Operations$.rowPath_$.supplier$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <OperationsBasis$ data_path$={Operations$.rowPath_$.basis$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <OperationsPayee$ data_path$={Operations$.rowPath_$.payee$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Operations$>
            </OperationsPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <Detail1$ horizontal_stretch$ >
            <Total$ data_path$={p.total$}/>
            </Detail1$>
            </DetailsPage$>
            <AdditionalPage$ title$="Additional" vertical_stretch$ horizontal_stretch$ >
            <Extra1$ horizontal_stretch$ >
            <Author$ data_path$={p.author$}/>
            <Comment$ data_path$={p.comment$}/>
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
        <Expenses$/>
    </Form$>
}
