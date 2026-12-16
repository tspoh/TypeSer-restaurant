import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../../../shared-ui/document";
import {sys_ui_f_group_popup, sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_button, sys_ui_f_group_page, sys_ui_f_tree_view, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {entitySelector} from "../../../shared-ui/entities";
import {withObjectCommandErrors$, persistentEditorParameters$} from "src/platform/ui/form/standard-object-actions";
import {postingTools} from "../../../shared-ui/posting";
import {preserveKey} from "../../../shared-ui/lines";
import {md_form, sys_include_in_interface, attr_ref} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields, BL, MU, RU, SpecChildren, SpecCommands, SpecTypes, SpecValues, U} from "typeser/types";
import type {FForm, Sys_ui_event} from "typeser/ui";
import {type Ref, sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, preview} from "../../../shared-ui/records";
import {available, difference} from "../../../shared-ui/cost";
import {copyBranches, originalLot, type StockLine, assigned, stockEditor, renew} from "../../../shared-ui/stock";
import {rest_inventory, rest_warehouse, rest_stock_section, rest_series_mode, rest_series, rest_sku, rest_uom, rest_attachment, rest_attachment_owner, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_department, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_document, rest_report_node, rest_report_request, rest_report_result, rest_report_type, rest_report_variant, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series_cost, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_subsystems, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_inventory$form_object
export class rest_inventory$form_object extends md_form {
    declare lot_sku$: Ref<rest_sku>
    static readonly owner$: typeof rest_inventory
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({owner$: rest_inventory, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, main_object_form$: true, code$: 454, description$: "Inventory"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({lot_sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Stock item"}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_inventory$form_object extends rest_inventory {
    parameters$: Sys_ui_form_parameters & {main$: rest_inventory}
}

function FormJSX(f: FForm<Form>) {
    const posting=postingTools(application)
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {FillMenu$}=items(sys_ui_f_group_popup)
    const {StockAdd$}=items(sys_ui_f_button)
    const {ComponentsAdd$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const {HeadingFields$, CompanyFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {RefreshBook$,MarkCount$,UnmarkCount$,ClearCount$,FillPeriod$}=items(sys_ui_f_button)
    const {FillBook$}=items(sys_ui_f_button)
    const {Commands$, StockBar$, ComponentsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Organization$, Warehouse$, LotSeries$, LotUom$}=items(sys_ui_f_field_input)
    const {OriginSeparateActs$}=items(sys_ui_f_field_check_box)
    const {LotWarehouse$, LotSourceDocument$, LotSourceSection$, LotSourceSeries$, LotBookQuantity$, LotActualQuantity$, LotSku$}=items(sys_ui_f_field_input)
    const {StockSku$, StockUom$, StockQuantity$, StockBookQuantity$, StockActualQuantity$, ComponentsSku$, ComponentsUom$}=items(sys_ui_f_field_input)
    const {ComponentsCost$, ComponentsActualQuantity$, ComponentsBookQuantity$, GainItem$, LossItem$, Total$, Author$}=items(sys_ui_f_field_input)
    const {ExternalCode$, ExternalSystem$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {SpecifyCost$, Posted$, StockWriteOff$, StockReconciled$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, LotActions$, LotFields$, LotRow1$, LotRow2$}=items(sys_ui_f_group_usual)
    const {LotRow3$, LotRow4$, Detail1$, Extra1$, Extra2$, Extra3$}=items(sys_ui_f_group_usual)
    const {Variance$, StockStatus$}=items(Decoration)
    const {Allocations$}=items(sys_ui_f_table_view<typeof f.allocations$>)
    const {PrevLot$, NextLot$, AddLot$, RemoveLot$, NewLot$, BackLot$, StockSerial$}=items(sys_ui_f_button)
    const {ComponentsSerial$, AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {LotsPage$, StockPage$, ComponentsPage$, DetailsPage$, AdditionalPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {Stock$}=items(sys_ui_f_tree_view<typeof f.stock$>)
    const {Components$}=items(sys_ui_f_table_view<typeof f.components$>)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    function variance(){
        const line=Stock$.current_data$
        const difference=line?line.actual_quantity$-line.book_quantity$:undefined
        Variance$.title$=difference===undefined?"Select an item.":"Selected variance "+difference.toFixed(6)+" · Components "+f.components$.length
    }
    variance()
    f.use$(p.stock$.ver,p.components$.ver,Stock$.path$.current_data$)(variance)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_inventory.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_inventory.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    function familyStock(){
        const row=Stock$.current_data$
        if(!row)return []
        const rows=[row,...row.children.iterate()]
        return rows
    }
    let sourceStock:typeof Stock$.current_data$
    function startStock(fresh:boolean,copy:boolean){
        if(copy)copyBranches(sourceStock,Stock$.current_data$)
        sourceStock=undefined
        if(fresh||copy)renew(familyStock())
        if(copy)StockStatus$.title$="Recheck external links and allocate series for the copy."
    }
    f.use$(Stock$.path$.current_data$)(()=>{
        if(selectedTable===Stock$&&stock.current()?.row!==Stock$.current_data$)void stock.select()
    })
    async function showStock(){
        selectedTable=Stock$
        const line=stockLines().find(l=>l.row===Stock$.current_data$)
        if(!line)throw Error("Select a stock line.")
        origin=Pages$.current_page$
        f.lot_sku$=line.sku
        await stock.select(line)
        if(stock.current()?.row===line.row&&LotActions$.visible$)Pages$.current_page$=LotsPage$
    }
    function familyComponents(){
        const row=Components$.current_data$
        if(!row)return []
        const rows=[row,...row.children.iterate()]
        return rows
    }
    function startComponents(fresh:boolean,copy:boolean){
        if(fresh||copy)renew(familyComponents())
        if(copy)StockStatus$.title$="Recheck external links and allocate series for the copy."
    }
    f.use$(Components$.path$.current_data$)(()=>{
        if(selectedTable===Components$&&stock.current()?.row!==Components$.current_data$)void stock.select()
    })
    async function showComponents(){
        selectedTable=Components$
        const line=stockLines().find(l=>l.row===Components$.current_data$)
        if(!line)throw Error("Select a stock line.")
        origin=Pages$.current_page$
        f.lot_sku$=line.sku
        await stock.select(line)
        if(stock.current()?.row===line.row&&LotActions$.visible$)Pages$.current_page$=LotsPage$
    }
    function stockLines(){
        const lines:StockLine[]=[]
        for(const r of [...f.stock$.iterate()])lines.push({row:r,unitOwner:r,section:rest_stock_section.stock$,sku:r.sku$,unit:r.uom$,amount:r.actual_quantity$,warehouse:f.warehouse$,cost:undefined,book:r.book_quantity$})
        for(const r of [...f.components$.iterate()])lines.push({row:r,unitOwner:r,section:rest_stock_section.components$,sku:r.sku$,unit:r.uom$,amount:r.actual_quantity$,warehouse:f.warehouse$,cost:f.specify_cost$?r.cost$:undefined,book:r.book_quantity$})
        return lines
    }
    let origin:typeof Pages$.current_page$
    let selectedTable:object|undefined
    const stock=stockEditor({rest_series_mode,rest_stock_section},stockLines,f.allocations$,[],(message,visible,lot)=>{
        StockStatus$.title$=message
        LotsPage$.visible$=visible
        LotActions$.visible$=visible
        LotFields$.visible$=!!lot
        Allocations$.current_row$=[...f.allocations$].find(r=>r===lot)
    })
    void stock.select()
    if(isEmptyRef$(f.parameters$.main$.ref$))stock.initializeCopy()
    stock.observe()
    f.use$(p.stock$.ver,p.components$.ver)(stock.observe)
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
        row.actual_quantity$=count?0:l.amount;row.book_quantity$=count?0:l.book??0
        f.modified$=true
        return stock.select({...l},offset)
    }
    async function removeLot(){
        const row=Allocations$.current_data$
        if(!row)return
        await preview(f,"Remove allocation?",["Recheck the quantity and any conversions."],()=>{row.delete();f.modified$=true})
    }
    const {LinkLot$}=items(sys_ui_f_button)
    const {BookStock$}=items(sys_ui_f_button)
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
    const applyAuthor=edits.author({target:f,fields:{department:false,organization:true,warehouse:true,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        const problem=await entities.check()
        if(problem)event.report_error_$(p.enterprise$,problem)
        if(!isEmptyRef$(f.warehouse$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.warehouse$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.warehouse$,"Different enterprise.")
        await stock.validate((line,message)=>{
            for(const row of [...f.stock$.iterate()])if(row===line?.row){event.report_table_error_$(Stock$,row,StockSku$,message);return}
            for(const row of [...f.components$.iterate()])if(row===line?.row){event.report_table_error_$(Components$,row,ComponentsSku$,message);return}
            event.report_error_$(p.code$,message)
        })
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
            <FillMenu$ title$="Fill">
                <FillBook$ command$={formCommand$("Fill from stock",async()=>{await withObjectCommandErrors$(f,()=>posting.inventory(f,false),"Fill")})}/>
                <FillPeriod$ command$={formCommand$("Month activity",async()=>{await withObjectCommandErrors$(f,()=>posting.inventory(f,true),"Fill")})}/>
                <RefreshBook$ command$={formCommand$("Refresh book",async()=>{await withObjectCommandErrors$(f,()=>posting.countAction(f,"refresh"),"Inventory")})}/>
            </FillMenu$>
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
                <Warehouse$ data_path$={p.warehouse$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_warehouse,path$:path<typeof rest_warehouse>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
                <SpecifyCost$ data_path$={p.specify_cost$}/>
            </Header2$>
            <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Posted$ data_path$={p.posted$} read_only$/>
                <OriginSeparateActs$ data_path$={p.separate_acts$}/>
            </Header3$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <StockPage$ title$="Stock" vertical_stretch$ horizontal_stretch$ >
            <Stock$ data_path$={p.stock$} use_alternation_row_color$ height_in_table_rows$={8} initial_tree_view_level$={3}  on_row_editor_open$={preserveKey} on_before_add_row$={e=>{sourceStock=e.clone$?Stock$.current_data$:undefined}} on_start_edit$={e=>startStock(e.new_row$,e.clone$)} on_before_delete_row$={e=>{if(stock.dependencies(familyStock())){e.cancel$=true;StockStatus$.title$="Remove linked series, conversions or components first."}}}>
            <StockBar$ command_source$={Stock$}>
                <StockAdd$ command_source$={Stock$} standard_command_key$={keyNames$.add_row$}/>
                <MarkCount$ command$={formCommand$("Reconcile all",async()=>{await withObjectCommandErrors$(f,()=>posting.countAction(f,"check"),"Inventory")})}/>
                <UnmarkCount$ command$={formCommand$("Unmark all",async()=>{await withObjectCommandErrors$(f,()=>posting.countAction(f,"uncheck"),"Inventory")})}/>
                <ClearCount$ command$={formCommand$("Clear counts",async()=>{await withObjectCommandErrors$(f,()=>posting.countAction(f,"reset"),"Inventory")})}/>
                <StockSerial$ command$={formCommand$("Series", ()=>showStock())}/>
            </StockBar$>
            <StockSku$ data_path$={Stock$.rowPath_$.sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="SKU"/>
            <StockUom$ data_path$={Stock$.rowPath_$.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:Stock$.rowPath_$.sku$,change_mode$:"DontChange"}]} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9} title$="Unit"/>
            <StockQuantity$ data_path$={Stock$.rowPath_$.quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <StockWriteOff$ data_path$={Stock$.rowPath_$.write_off$}/>
            <StockReconciled$ data_path$={Stock$.rowPath_$.reconciled$}/>
            <StockBookQuantity$ data_path$={Stock$.rowPath_$.book_quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <StockActualQuantity$ data_path$={Stock$.rowPath_$.actual_quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Stock$>
            </StockPage$>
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
            <LinkLot$ command$={formCommand$("Link source line",linkLot)}/>
            <BackLot$ command$={formCommand$("Back to line", ()=>{if(origin)Pages$.current_page$=origin})}/>
            </LotActions$>
            <LotFields$ horizontal_stretch$>
            <LotRow1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotSeries$ data_path$={Allocations$.path$.current_data$!.series$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_series,path$:path<typeof rest_series>().owner$}},source$:p.lot_sku$,change_mode$:"DontChange"}]}/>
            <LotUom$ data_path$={Allocations$.path$.current_data$!.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:p.lot_sku$,change_mode$:"DontChange"}]} title$="Unit"/>
            </LotRow1$>
            <LotRow2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotWarehouse$ data_path$={Allocations$.path$.current_data$!.warehouse$}/>
            <LotSourceDocument$ data_path$={Allocations$.path$.current_data$!.source_document$}/>
            </LotRow2$>
            <LotRow3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotSourceSection$ data_path$={Allocations$.path$.current_data$!.source_section$}/>
            <LotSourceSeries$ data_path$={Allocations$.path$.current_data$!.source_series$}/>
            </LotRow3$>
            <LotRow4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotBookQuantity$ data_path$={Allocations$.path$.current_data$!.book_quantity$}/>
            <LotActualQuantity$ data_path$={Allocations$.path$.current_data$!.actual_quantity$}/>
            </LotRow4$>
            </LotFields$>
            </LotsPage$>
            <ComponentsPage$ title$="Components" vertical_stretch$ horizontal_stretch$ >
            <Components$ data_path$={p.components$} use_alternation_row_color$ height_in_table_rows$={8}  on_row_editor_open$={preserveKey} on_start_edit$={e=>startComponents(e.new_row$,e.clone$)} on_before_delete_row$={e=>{if(stock.dependencies(familyComponents())){e.cancel$=true;StockStatus$.title$="Remove linked series, conversions or components first."}}}>
            <ComponentsBar$ command_source$={Components$}>
                <ComponentsAdd$ command_source$={Components$} standard_command_key$={keyNames$.add_row$}/>
                <ComponentsSerial$ command$={formCommand$("Series", ()=>showComponents())}/>
            </ComponentsBar$>
            <ComponentsSku$ data_path$={Components$.rowPath_$.sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="SKU"/>
            <ComponentsUom$ data_path$={Components$.rowPath_$.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:Components$.rowPath_$.sku$,change_mode$:"DontChange"}]} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9} title$="Unit"/>
            <ComponentsCost$ data_path$={Components$.rowPath_$.cost$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ComponentsActualQuantity$ data_path$={Components$.rowPath_$.actual_quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ComponentsBookQuantity$ data_path$={Components$.rowPath_$.book_quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Components$>
            </ComponentsPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <GainItem$ data_path$={p.gain_item$} horizontal_stretch$ auto_max_width$={false}/>
                    <LossItem$ data_path$={p.loss_item$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
            </DetailFields$>
            </DetailsPage$>
            <AdditionalPage$ title$="Exchange" vertical_stretch$ horizontal_stretch$>
                <Extra3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
                    <ExternalSystem$ data_path$={p.external_system$}/>
                    <ExternalCode$ data_path$={p.external_code$}/>
                </Extra3$>
            </AdditionalPage$>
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
        <Variance$/>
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
