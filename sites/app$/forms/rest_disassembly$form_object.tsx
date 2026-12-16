import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../../../shared-ui/document";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {entitySelector} from "../../../shared-ui/entities";
import {withObjectCommandErrors$, persistentEditorParameters$} from "src/platform/ui/form/standard-object-actions";
import {postingTools} from "../../../shared-ui/posting";
import {md_form, sys_include_in_interface, attr_ref} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields, BL, MU, RU, SpecChildren, SpecCommands, SpecTypes, SpecValues, U} from "typeser/types";
import type {FForm, Sys_ui_event} from "typeser/ui";
import {type Ref, sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_button, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, preview} from "../../../shared-ui/records";
import {available, money} from "../../../shared-ui/cost";
import {originalLot, type StockLine, assigned, stockEditor, renew, splitError} from "../../../shared-ui/stock";
import {preserveKey, sum, round} from "../../../shared-ui/lines";
import {rest_disassembly, rest_warehouse, rest_stock_section, rest_series_mode, rest_series, rest_sku, rest_uom, rest_attachment, rest_attachment_owner, type rest_disassembly$inputs, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_department, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_document, rest_report_node, rest_report_request, rest_report_result, rest_report_type, rest_report_variant, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series_cost, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_subsystems, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_disassembly$form_object
export class rest_disassembly$form_object extends md_form {
    declare lot_sku$: Ref<rest_sku>
    static readonly owner$: typeof rest_disassembly
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({owner$: rest_disassembly, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, main_object_form$: true, code$: 447, description$: "Disassembly"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({lot_sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Stock item"}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_disassembly$form_object extends rest_disassembly {
    parameters$: Sys_ui_form_parameters & {main$: rest_disassembly}
}

function FormJSX(f: FForm<Form>) {
    const posting=postingTools(application)
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {InputsAdd$}=items(sys_ui_f_button)
    const {InputsOutputsAdd$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const {HeadingFields$, CompanyFields$}=items(sys_ui_f_group_usual)
    const {Commands$, InputsBar$, InputsOutputsBar$, ConversionsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Organization$, SourceWarehouse$, DestinationWarehouse$, LotSeries$}=items(sys_ui_f_field_input)
    const {LotQuantity$, LotUom$, LotWarehouse$, LotSourceDocument$, LotSourceSection$, LotSourceSeries$, LotSku$}=items(sys_ui_f_field_input)
    const {InputsSku$, InputsUom$, InputsQuantity$, InputsCost$, InputsRecipe$, InputsOutputsCost$, InputsOutputsCostPercent$}=items(sys_ui_f_field_input)
    const {InputsOutputsPartSku$, InputsOutputsPartUom$, InputsOutputsPartQuantity$, ConversionsInputSeries$, ConversionsOutputSeries$, ConversionsInputQuantity$, ConversionsInputUom$}=items(sys_ui_f_field_input)
    const {Total$, Author$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {SpecifyCost$, Posted$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, LotActions$, LotFields$, LotRow1$, LotRow2$}=items(sys_ui_f_group_usual)
    const {LotRow3$, LotRow4$, InputsOutputsGroup$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Shares$, StockStatus$}=items(Decoration)
    const {Split$, Pair$, PrevLot$, NextLot$, AddLot$, RemoveLot$, NewLot$}=items(sys_ui_f_button)
    const {BackLot$, InputsSerial$, InputsOutputsSerial$, AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Allocations$}=items(sys_ui_f_table_view<typeof f.allocations$>)
    const {LotsPage$, InputsPage$, ConversionsPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {Inputs$}=items(sys_ui_f_table_view<typeof f.inputs$>)
    const {InputsOutputs$}=items(sys_ui_f_table_view<rest_disassembly$inputs["outputs$"]>)
    const {Conversions$}=items(sys_ui_f_table_view<typeof f.conversions$>)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    function shares(){
        const r=Inputs$.current_data$
        Shares$.title$=r?"Share "+sum(r.outputs$,o=>o.cost_percent$)+"% · Total "+money(sum(r.outputs$,o=>o.cost$))+" · Input "+money(r.cost$):"Select an input."
    }
    shares()
    f.use$(p.inputs$.ver,Inputs$.path$.current_data$)(shares)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_disassembly.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_disassembly.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    function familyInputs(){
        const row=Inputs$.current_data$
        if(!row)return []
        const rows=[row,...row.children.iterate()]
        return [...rows,...rows.flatMap(r=>[...r.outputs$.iterate()])]
    }
    function startInputs(fresh:boolean,copy:boolean){
        if(fresh||copy)renew(familyInputs())
        if(copy)StockStatus$.title$="Recheck external links and allocate series for the copy."
    }
    f.use$(Inputs$.path$.current_data$)(()=>{
        if(selectedTable===Inputs$&&stock.current()?.row!==Inputs$.current_data$)void stock.select()
    })
    async function showInputs(){
        selectedTable=Inputs$
        const line=stockLines().find(l=>l.row===Inputs$.current_data$)
        if(!line)throw Error("Select a stock line.")
        origin=Pages$.current_page$
        f.lot_sku$=line.sku
        await stock.select(line)
        if(stock.current()?.row===line.row&&LotActions$.visible$)Pages$.current_page$=LotsPage$
    }
    function familyInputsOutputs(){
        const row=InputsOutputs$.current_data$
        if(!row)return []
        const rows=[row,...row.children.iterate()]
        return rows
    }
    function startInputsOutputs(fresh:boolean,copy:boolean){
        if(fresh||copy)renew(familyInputsOutputs())
        if(copy)StockStatus$.title$="Recheck external links and allocate series for the copy."
    }
    f.use$(InputsOutputs$.path$.current_data$)(()=>{
        if(selectedTable===InputsOutputs$&&stock.current()?.row!==InputsOutputs$.current_data$)void stock.select()
    })
    async function showInputsOutputs(){
        selectedTable=InputsOutputs$
        const line=stockLines().find(l=>l.row===InputsOutputs$.current_data$)
        if(!line)throw Error("Select a stock line.")
        origin=Pages$.current_page$
        f.lot_sku$=line.sku
        await stock.select(line)
        if(stock.current()?.row===line.row&&LotActions$.visible$)Pages$.current_page$=LotsPage$
    }
    function stockLines(){
        const lines:StockLine[]=[]
        for(const r of [...f.inputs$.iterate()])lines.push({row:r,unitOwner:r,section:rest_stock_section.inputs$,sku:r.sku$,unit:r.uom$,amount:r.quantity$,warehouse:f.source_warehouse$,cost:f.specify_cost$?r.cost$:undefined})
        for(const r of [...f.inputs$.iterate()].flatMap(p=>[...p.outputs$.iterate()]))lines.push({row:r,unitOwner:r.part$,section:rest_stock_section.outputs$,sku:r.part$.sku$,unit:r.part$.uom$,amount:r.part$.quantity$,warehouse:f.destination_warehouse$,cost:f.specify_cost$?r.cost$:undefined})
        return lines
    }
    let origin:typeof Pages$.current_page$
    let selectedTable:object|undefined
    const stock=stockEditor({rest_series_mode,rest_stock_section},stockLines,f.allocations$,f.conversions$,(message,visible,lot)=>{
        StockStatus$.title$=message
        LotsPage$.visible$=visible
        LotActions$.visible$=visible
        LotFields$.visible$=!!lot
        Allocations$.current_row$=[...f.allocations$].find(r=>r===lot)
    })
    void stock.select()
    if(isEmptyRef$(f.parameters$.main$.ref$))stock.initializeCopy()
    stock.observe()
    f.use$(p.inputs$.ver)(stock.observe)
    f.use$(p.allocations$.ver)(()=>{void stock.refresh()})
    function addLot(){
        const l=stock.current()
        if(!l||!stockLines().some(r=>r.row===l.row))throw Error("Select a current stock line.")
        if(!assigned(l.row.line_key$))l.row.line_key$=crypto.randomUUID()
        const count=stock.lots(l).length
        const offset=count-Math.max(0,stock.lots(l).findIndex(a=>a===Allocations$.current_data$))
        const row=f.allocations$.addLast()
        row.line_key$=l.row.line_key$
        row.section$=rest_stock_section.getRef$(l.section.ref$.ref_guid_$)
        row.warehouse$=l.warehouse
        row.uom$=l.unit
        row.quantity$=count?0:l.amount
        f.modified$=true
        return stock.select({...l},offset)
    }
    async function removeLot(){
        const row=Allocations$.current_data$
        if(!row)return
        await preview(f,"Remove allocation?",["Recheck the quantity and any conversions."],()=>{row.delete();f.modified$=true})
    }
    const {LinkLot$}=items(sys_ui_f_button)
    const {BookStock$,PickStock$}=items(sys_ui_f_button)
    async function linkLot(){
        const selected=Allocations$.current_data$
        if(!selected)throw Error("Select an allocation first.")
        const {code,row}=await originalLot(selected)
        if(selected!==Allocations$.current_data$)return
        await preview(f,"Set source line?",[code+" · "+row.series$+" · "+row.warehouse$],()=>{
            selected.source_line$=row.line_key$
            selected.source_series$=row.series$
            selected.source_section$=row.section$
            f.modified$=true
        })
    }
    async function newSeries(){
        if(isEmptyRef$(f.lot_sku$))return
        const draft=rest_series.create_new_$()
        draft.owner$=f.lot_sku$
        await rest_series.main_object_form$.open_$(persistentEditorParameters$(draft,f))
    }
    const {EntityNotice$}=items(Decoration)
    const entities=entitySelector(application,f,Organization$,EntityNotice$,()=>isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.enterprise$,p.organization$,p.ref$)(entities.refresh)
    const applyAuthor=edits.author({target:f,fields:{department:false,organization:true,warehouse:false,source:true}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        const problem=await entities.check()
        if(problem)event.report_error_$(p.enterprise$,problem)
        for(const r of f.inputs$){
            const error=splitError(r.cost$,r.outputs$,f.specify_cost$)
            if(error)event.report_table_error_$(Inputs$,r,InputsCost$,error)
        }
        if(!isEmptyRef$(f.source_warehouse$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.source_warehouse$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.source_warehouse$,"Different enterprise.")
        if(!isEmptyRef$(f.destination_warehouse$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.destination_warehouse$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.destination_warehouse$,"Different enterprise.")
        await stock.validate((line,message)=>{
            for(const row of [...f.inputs$.iterate()])if(row===line?.row){event.report_table_error_$(Inputs$,row,InputsSku$,message);return}
            for(const parent of f.inputs$.iterate())for(const row of parent.outputs$.iterate())if(row===line?.row){
                event.report_error_$({table$:InputsOutputs$,row$:row,field$:InputsOutputsPartSku$,parents$:[{table$:Inputs$,row$:parent}]},message)
                return
            }
            event.report_error_$(p.code$,message)
        })
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
        </Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Code$ data_path$={p.code$} title$="Number"/>
                <Date$ data_path$={p.date$} width$={20}/>
            </Header1$>
            <CompanyFields$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                <Organization$ list_choice_mode$ data_path$={p.organization$} horizontal_stretch$ auto_max_width$={false}/>
            </CompanyFields$>
            <EntityNotice$/>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <SourceWarehouse$ data_path$={p.source_warehouse$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_warehouse,path$:path<typeof rest_warehouse>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
                <DestinationWarehouse$ data_path$={p.destination_warehouse$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_warehouse,path$:path<typeof rest_warehouse>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
            <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <SpecifyCost$ data_path$={p.specify_cost$}/>
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header3$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <InputsPage$ title$="Inputs" vertical_stretch$ horizontal_stretch$ >
            <Inputs$ data_path$={p.inputs$} use_alternation_row_color$ height_in_table_rows$={5}  on_row_editor_open$={preserveKey} on_start_edit$={e=>startInputs(e.new_row$,e.clone$)} on_before_delete_row$={e=>{if(stock.dependencies(familyInputs())){e.cancel$=true;StockStatus$.title$="Remove linked series, conversions or components first."}}}>
            <InputsBar$ command_source$={Inputs$}>
                <InputsAdd$ command_source$={Inputs$} standard_command_key$={keyNames$.add_row$}/>
                <Split$ command$={formCommand$("Allocate cost", async()=>{
            const input=Inputs$.current_data$
            if(!input)return
            const error=splitError(input.cost$,input.outputs$,false)
            if(error)throw Error(error)
            let left=input.cost$
            const changes=[...input.outputs$].map((row,i)=>{
                const amount=round(i===input.outputs$.length-1?left:input.cost$*row.cost_percent$/100)
                left-=amount
                return {row,amount}
            })
            await preview(f,"Allocate input?",changes.map(c=>money(c.row.cost$)+" → "+money(c.amount)),()=>{for(const c of changes)c.row.cost$=c.amount;f.modified$=true})
        })}/>
                <InputsSerial$ command$={formCommand$("Series", ()=>showInputs())}/>
            </InputsBar$>
            <InputsSku$ data_path$={Inputs$.rowPath_$.sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="SKU"/>
            <InputsUom$ data_path$={Inputs$.rowPath_$.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:Inputs$.rowPath_$.sku$,change_mode$:"DontChange"}]} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9} title$="Unit"/>
            <InputsQuantity$ data_path$={Inputs$.rowPath_$.quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <InputsCost$ data_path$={Inputs$.rowPath_$.cost$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <InputsRecipe$ data_path$={Inputs$.rowPath_$.recipe$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={22}/>
            </Inputs$>
            <InputsOutputsGroup$ title$="Outputs" vertical_stretch$ horizontal_stretch$ visible$={Inputs$.path$.has_current_data_$}>
            <InputsOutputs$ data_path$={Inputs$.path$.current_data$!.outputs$} use_alternation_row_color$ height_in_table_rows$={5}  on_row_editor_open$={preserveKey} on_start_edit$={e=>startInputsOutputs(e.new_row$,e.clone$)} on_before_delete_row$={e=>{if(stock.dependencies(familyInputsOutputs())){e.cancel$=true;StockStatus$.title$="Remove linked series, conversions or components first."}}}>
            <InputsOutputsBar$ command_source$={InputsOutputs$}>
                <InputsOutputsAdd$ command_source$={InputsOutputs$} standard_command_key$={keyNames$.add_row$}/>
                <Pair$ command$={formCommand$("Link selected output", ()=>{
            const i=Inputs$.current_data$,o=InputsOutputs$.current_data$
            if(!i||!o)throw Error("Choose input and output.")
            const r=f.conversions$.addLast()
            r.input_line$=i.line_key$
            r.output_line$=o.line_key$
            r.input_uom$=i.uom$
            r.input_quantity$=i.quantity$*o.cost_percent$/100
            f.modified$=true
            Pages$.current_page$=ConversionsPage$
            Conversions$.current_row$=r
        })}/>
                <InputsOutputsSerial$ command$={formCommand$("Series", ()=>showInputsOutputs())}/>
            </InputsOutputsBar$>
            <InputsOutputsCost$ data_path$={InputsOutputs$.rowPath_$.cost$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <InputsOutputsCostPercent$ data_path$={InputsOutputs$.rowPath_$.cost_percent$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <InputsOutputsPartSku$ data_path$={InputsOutputs$.rowPath_$.part$.sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="SKU"/>
            <InputsOutputsPartUom$ data_path$={InputsOutputs$.rowPath_$.part$.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:InputsOutputs$.rowPath_$.part$.sku$,change_mode$:"DontChange"}]} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9} title$="Unit"/>
            <InputsOutputsPartQuantity$ data_path$={InputsOutputs$.rowPath_$.part$.quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </InputsOutputs$>
            </InputsOutputsGroup$>
            </InputsPage$>
            <LotsPage$ title$="Series" vertical_stretch$ horizontal_stretch$ >
            <Allocations$ data_path$={p.allocations$} visible$={false}/>
            <LotSku$ data_path$={p.lot_sku$} read_only$/>
            <LotActions$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
            <PrevLot$ command$={formCommand$("Previous", ()=>stock.select(stock.current(),-1))}/>
            <NextLot$ command$={formCommand$("Next", ()=>stock.select(stock.current(),1))}/>
            <AddLot$ command$={formCommand$("Add allocation", addLot)}/>
            <RemoveLot$ command$={formCommand$("Remove allocation", removeLot)}/>
            <NewLot$ command$={formCommand$("New series", newSeries)}/>
            <BookStock$ command$={formCommand$("Book stock",async()=>{await withObjectCommandErrors$(f,()=>posting.stockValue(f,stockLines()),"Fill")})}/>
            <PickStock$ command$={formCommand$("Available lots",async()=>{await withObjectCommandErrors$(f,()=>posting.pickLot(f,stock.current,()=>Allocations$.current_data$),"Fill")})}/>
            <LinkLot$ command$={formCommand$("Link source line",linkLot)}/>
            <BackLot$ command$={formCommand$("Back to line", ()=>{if(origin)Pages$.current_page$=origin})}/>
            </LotActions$>
            <LotFields$ horizontal_stretch$>
            <LotRow1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotSeries$ data_path$={Allocations$.path$.current_data$!.series$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_series,path$:path<typeof rest_series>().owner$}},source$:p.lot_sku$,change_mode$:"DontChange"}]}/>
            <LotQuantity$ data_path$={Allocations$.path$.current_data$!.quantity$}/>
            </LotRow1$>
            <LotRow2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotUom$ data_path$={Allocations$.path$.current_data$!.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:p.lot_sku$,change_mode$:"DontChange"}]} title$="Unit"/>
            <LotWarehouse$ data_path$={Allocations$.path$.current_data$!.warehouse$}/>
            </LotRow2$>
            <LotRow3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotSourceDocument$ data_path$={Allocations$.path$.current_data$!.source_document$}/>
            <LotSourceSection$ data_path$={Allocations$.path$.current_data$!.source_section$}/>
            </LotRow3$>
            <LotRow4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotSourceSeries$ data_path$={Allocations$.path$.current_data$!.source_series$}/>
            </LotRow4$>
            </LotFields$>
            </LotsPage$>
            <ConversionsPage$ title$="Conversions" vertical_stretch$ horizontal_stretch$ >
            <Conversions$ data_path$={p.conversions$} use_alternation_row_color$ height_in_table_rows$={8} >
            <ConversionsBar$ command_source$={Conversions$}></ConversionsBar$>
            <ConversionsInputSeries$ data_path$={Conversions$.rowPath_$.input_series$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ConversionsOutputSeries$ data_path$={Conversions$.rowPath_$.output_series$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ConversionsInputQuantity$ data_path$={Conversions$.rowPath_$.input_quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ConversionsInputUom$ data_path$={Conversions$.rowPath_$.input_uom$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Conversions$>
            </ConversionsPage$>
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
        <Shares$/>
        <StockStatus$/>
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
