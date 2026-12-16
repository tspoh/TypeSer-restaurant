import {ui_enum_child_form_items_group, ui_enum_form_item_title_location, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {sameRef$, isEmptyRef$} from "typeser/ref";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {confirmObjectAction$} from "src/platform/ui/form/standard-object-actions";
import {rest_transaction_template, app_site, rest_income_operation, rest_expense_operation, rest_cash_location_ref, rest_person, rest_partner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_transaction_template$form_object
export class rest_transaction_template$form_object extends md_form {
    declare static readonly owner$: typeof rest_transaction_template
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_transaction_template, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 479, description$: "Transaction template"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_transaction_template$form_object extends rest_transaction_template {
    parameters$: Sys_ui_form_parameters & {main$: rest_transaction_template}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$}=items(sys_ui_f_group_command_bar)
    const {Description$, Code$, Operation$, Enterprise$, Organization$, Parent$, CashItem$}=items(sys_ui_f_field_input)
    const {CashLocation$, Amount$, Partner$, Person$, OffsetLocation$, OffsetOrganization$, Comment$}=items(sys_ui_f_field_input)
    const {Header1$, Header2$, Detail1$, Detail2$, Detail3$, Detail4$, Extra1$}=items(sys_ui_f_group_usual)
    const {Reconciliation$}=items(Decoration)
    const {DetailsPage$, AdditionalPage$}=items(sys_ui_f_group_page)
    const {Pages$}=items(sys_ui_f_group_pages)
    let mode=f.operation$
    function payment(){
        const income=rest_income_operation,out=rest_expense_operation
        const transfer=sameRef$(mode,income.transfer$)||sameRef$(mode,out.transfer$)
        const exchange=sameRef$(mode,income.currency_sale$)||sameRef$(mode,out.currency_purchase$)
        const employee=sameRef$(mode,income.advance_refund$)||sameRef$(mode,out.advance$)
        const payroll=sameRef$(mode,out.payroll$)
        const other=sameRef$(mode,income.other$)||sameRef$(mode,out.other$)
        const partner=sameRef$(mode,income.customer_receipt$)||sameRef$(mode,income.supplier_refund$)||sameRef$(mode,out.pay_supplier$)||sameRef$(mode,out.customer_refund$)||sameRef$(mode,income.investment$)||sameRef$(mode,out.dividends$)
        OffsetLocation$.visible$=OffsetOrganization$.visible$=transfer||exchange
        Partner$.visible$=partner
        Person$.visible$=employee
        Reconciliation$.title$=exchange?"Currency exchange":transfer?"Internal transfer":"Choose account or till."
        return {partner,other,payroll,employee,exchange,transfer}
    }
    payment()
    async function changeOperation(){
        const next=f.operation$
        if(sameRef$(mode,next))return
        const old=mode
        mode=next
        const target=payment()
        const changes:string[]=[],apply:(()=>void)[]=[]
        const clear=(label:string,fn:()=>void)=>{changes.push(label);apply.push(fn)}
        if(!target.partner&&!isEmptyRef$(f.partner$))clear("Partner",()=>{f.partner$=rest_partner.getRef$()})
        if(!target.employee&&!isEmptyRef$(f.person$))clear("Person",()=>{f.person$=rest_person.getRef$()})
        if(!target.transfer&&!target.exchange&&!isEmptyRef$(f.offset_location$))clear("Offset account / till",()=>{f.offset_location$=rest_cash_location_ref.adjust_value$(null)})

        if(changes.length){
            mode=old
            f.operation$=old
            payment()
            if(!await confirmObjectAction$(f,changes.join("\n"),"Clear incompatible details?"))return
            for(const clear of apply)clear()
            mode=next
            f.operation$=next
        }
        payment()
    }
    f.use$(p.operation$)(changeOperation)

    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!isEmptyRef$(f.cash_location$)&&sameRef$(f.cash_location$,f.offset_location$))event.report_error_$(p.offset_location$,"Select a different offset account.")
    }}>
        <Commands$></Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Description$ data_path$={p.description$} horizontal_stretch$ auto_max_width$={false}/>
                <Code$ data_path$={p.code$}/>
                <Operation$ data_path$={p.operation$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                <Organization$ data_path$={p.organization$} horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Parent$ data_path$={p.parent$} horizontal_stretch$ auto_max_width$={false}/>
                    <CashItem$ data_path$={p.cash_item$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <CashLocation$ data_path$={p.cash_location$} horizontal_stretch$ auto_max_width$={false}/>
                    <Amount$ data_path$={p.amount$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail2$>
                <Detail3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Partner$ data_path$={p.partner$} horizontal_stretch$ auto_max_width$={false}/>
                    <Person$ data_path$={p.person$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail3$>
                <Detail4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <OffsetLocation$ data_path$={p.offset_location$} horizontal_stretch$ auto_max_width$={false}/>
                    <OffsetOrganization$ data_path$={p.offset_organization$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail4$>
            </DetailFields$>
            </DetailsPage$>
            <AdditionalPage$ title$="Additional" vertical_stretch$ horizontal_stretch$ >
            <Extra1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <Comment$ data_path$={p.comment$}/>
            </Extra1$>
            </AdditionalPage$>
        </Pages$>
        <Reconciliation$/>
    </Form$>
}
