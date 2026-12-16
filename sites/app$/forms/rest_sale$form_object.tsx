import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits, goodsEditor, selectGoods, paymentTerms} from "../../../shared-ui/document";
import {sys_ui_f_group_popup, sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_button, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_tree_view, sys_ui_f_group_pages} from "typeser/ui-items";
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
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {independentRegisterKeyFromDynamicView$} from "src/platform/runtime/independent-info-register-runtime";
import {records, preview} from "../../../shared-ui/records";
import {available, money} from "../../../shared-ui/cost";
import {copyBranches, originalLot, type StockLine, assigned, stockEditor, renew} from "../../../shared-ui/stock";
import {preserveKey, sum, priceChanges, round} from "../../../shared-ui/lines";
import {rest_sale, rest_barcode, rest_warehouse, rest_department, rest_vat_rate, rest_sku, rest_stock_section, rest_series_mode, rest_series, rest_uom, rest_attachment, rest_attachment_owner, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe, rest_recipe$ingredients, rest_report_content, rest_report_document, rest_report_node, rest_report_request, rest_report_result, rest_report_type, rest_report_variant, rest_rounding, rest_rounding_method, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series_cost, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_subsystems, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_user, rest_user$contacts, rest_venue, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_sale$form_object
export class rest_sale$form_object extends md_form {
    declare lot_sku$: Ref<rest_sku>
    static readonly owner$: typeof rest_sale
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({owner$: rest_sale, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, main_object_form$: true, code$: 457, description$: "Sale"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({lot_sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Stock item"}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_sale$form_object extends rest_sale {
    parameters$: Sys_ui_form_parameters & {main$: rest_sale}
}

function FormJSX(f: FForm<Form>) {
    const posting=postingTools(application)
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {FillMenu$}=items(sys_ui_f_group_popup)
    const {GoodsAdd$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const terms=paymentTerms(f,application.rest_date.empty_value_$)
    const {HeadingFields$, CompanyFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {FillPrice$}=items(sys_ui_f_button)
    const {BarcodeBar$, Commands$, GoodsBar$, DiscountsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Operation$, Enterprise$, Organization$, Partner$, Warehouse$}=items(sys_ui_f_field_input)
    const {OriginBanquet$}=items(sys_ui_f_field_input)
    const {Department$, LotSeries$, LotQuantity$, LotUom$, LotWarehouse$, LotSourceDocument$, LotSourceSection$}=items(sys_ui_f_field_input)
    const {LotSourceSeries$, LotSku$, GoodsStockSku$, GoodsPartnerSku$, GoodsUom$, GoodsQuantity$, GoodsNetPrice$}=items(sys_ui_f_field_input)
    const {GoodsGrossPrice$, GoodsNetTotal$, GoodsGrossTotal$, GoodsDiscount$, GoodsVatRate$, GoodsVat$}=items(sys_ui_f_field_input)
    const {GoodsDiscountAmount$, GoodsDiscountedPrice$, DiscountsDiscount$, Currency$, Supervisor$, DueDate$, Seller$}=items(sys_ui_f_field_input)
    const {IncomeItem$, ExpenseItem$, Total$, Payable$, DiscountTotal$, Author$, ExternalCode$}=items(sys_ui_f_field_input)
    const {ExternalSystem$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {PartnerInput$, Posted$, DishDiscounts$, IncludesVat$, SpecifyDiscounts$, ApplyVat$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, LotActions$, LotFields$, LotRow1$, LotRow2$}=items(sys_ui_f_group_usual)
    const {LotRow3$, LotRow4$, Detail1$, Detail2$, Detail3$, Detail4$, Detail5$}=items(sys_ui_f_group_usual)
    const {Extra1$, Extra2$, Extra3$}=items(sys_ui_f_group_usual)
    const {AddComponent$, PrevLot$, NextLot$, AddLot$}=items(sys_ui_f_button)
    const {RemoveLot$, NewLot$, BackLot$, GoodsSerial$, AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Invoice$, StockStatus$}=items(Decoration)
    const {Allocations$}=items(sys_ui_f_table_view<typeof f.allocations$>)
    const {LotsPage$, GoodsPage$, DiscountsPage$, DetailsPage$, AdditionalPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {Goods$}=items(sys_ui_f_tree_view<typeof f.goods$>)
    const {Discounts$}=items(sys_ui_f_table_view<typeof f.discounts$>)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    posting.preservePrices(f.goods$.iterate(),!isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.goods$.ver)(()=>posting.preservePrices(f.goods$.iterate(),false))
    function editedPrice(){
        const row=Goods$.current_data$
        if(row)posting.preservePrices([row])
    }
    function chooseGoods(partnerItem:boolean,row:application.rest_sale$goods|undefined=Goods$.current_data$,
                         live=()=>[...f.goods$.iterate()].some(r=>r===row),price=()=>true,
                         mapped=(sku:application.rest_sale$goods["stock_sku$"])=>{}){
        if(!row)return Promise.resolve()
        const current=posting.beginSelection(row)
        return edits.run("Item",async()=>{
            if(!await selectGoods(application,f,row,partnerItem,live,mapped))return
            await posting.selectedPrice(f,row,true,()=>live()&&current()&&price())
        })
    }
    const prices=priceChanges(rest_vat_rate)
    const editor=goodsEditor<application.rest_sale$goods>(application,f,()=>f.apply_vat$,prices,
        (row,partner,live,price,mapped)=>chooseGoods(partner,row,live,price,mapped),row=>posting.preservePrices([row]))
    function reconcile(){
        prices(f.goods$.iterate(),f.includes_vat$,f.apply_vat$)
        const goods=sum(f.goods$.iterate(),r=>assigned(r.component_of$)?0:r.gross_total$)
        const tax=sum(f.goods$.iterate(),r=>assigned(r.component_of$)?0:r.vat$)
        const extra=0
        Invoice$.title$="Goods "+money(goods)+" · VAT "+money(tax)+" · Extra "+money(extra)+" · Document "+money(f.total$)+" · Difference "+money(goods+extra-f.total$)
        return goods+extra
    }
    let before: {total:number,discount:number,banquet:string}|undefined
    let revision=0
    function totals(){
        const total=round(reconcile())
        const discount=round(sum(f.goods$.iterate(),r=>assigned(r.component_of$)?0:r.discount_amount$))
        const previous=before,banquet=f.banquet$
        before={total,discount,banquet:banquet.ref_guid_$}
        if(!previous||previous.total===total&&previous.discount===discount&&previous.banquet===before.banquet)return
        const ticket=++revision
        f.total$=total
        f.discount_total$=discount
        if(isEmptyRef$(banquet)){
            f.payable$=total
            return
        }
        const previousPayable=f.payable$
        void edits.run("Banquet payments",async()=>{
            const [order,advances]=await Promise.all([
                banquet.get_object_$().then(available),
                posting.readPosting("banquetAdvance",{...posting.scope(f),basis:banquet.ref_guid_$})
            ])
            if(f.lifetime_signal_$.aborted||ticket!==revision||total!==f.total$||previousPayable!==f.payable$||!sameRef$(banquet,f.banquet$))return
            if(!order.posted$||advances.length!==order.payments$.length)throw Error("Check posted banquet payments.")
            const payable=round(total-sum(advances,r=>r.amount))
            if(payable<0)throw Error("Banquet payments exceed the sale amount.")
            f.payable$=payable
        })
    }
    totals()
    f.use$(p.goods$.ver,p.includes_vat$,p.apply_vat$,p.banquet$)(totals)
    f.use$(p.total$)(reconcile)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_sale.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_sale.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    function familyGoods(){
        const row=Goods$.current_data$
        if(!row)return []
        const rows=[row,...row.children.iterate()]
        return rows
    }
    let sourceGoods:typeof Goods$.current_data$
    function startGoods(fresh:boolean,copy:boolean){
        if(copy)copyBranches(sourceGoods,Goods$.current_data$)
        sourceGoods=undefined
        if(fresh||copy){
            renew(familyGoods())
            const row=Goods$.current_data$
            if(row?.parentRow)row.component_of$=row.parentRow.line_key$
        }
        if(copy)StockStatus$.title$="Recheck external links and allocate series for the copy."
    }
    f.use$(Goods$.path$.current_data$)(()=>{
        if(selectedTable===Goods$&&stock.current()?.row!==Goods$.current_data$)void stock.select()
    })
    async function showGoods(){
        selectedTable=Goods$
        const line=stockLines().find(l=>l.row===Goods$.current_data$)
        if(!line)throw Error("Select a stock line.")
        origin=Pages$.current_page$
        f.lot_sku$=line.sku
        await stock.select(line)
        if(stock.current()?.row===line.row&&LotActions$.visible$)Pages$.current_page$=LotsPage$
    }
    function stockLines(){
        const lines:StockLine[]=[]
        for(const r of [...f.goods$.iterate()])lines.push({row:r,unitOwner:r,section:rest_stock_section.goods$,sku:r.stock_sku$,unit:r.uom$,amount:r.quantity$,warehouse:f.warehouse$,noStockMovement:true})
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
    f.use$(p.goods$.ver)(stock.observe)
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
    const {BarcodesPage$}=items(sys_ui_f_group_page)
    const {Barcodes$}=items(sys_ui_f_dynamic_view)
    const {SelectBarcode$}=items(sys_ui_f_button)
    async function pickBarcode(){
        const key=Barcodes$.current_key_$()
        if(!Array.isArray(key))throw Error("Search by barcode and select a match.")
        const entry=await rest_barcode.load_record_$(independentRegisterKeyFromDynamicView$(rest_barcode,key))
        if(!entry)throw Error("Barcode unavailable.")
        const {sku$,barcode$}=entry.row$
        const item=await sku$.get_object_$().then(available)
        await preview(f,"Append item?",[barcode$+" · "+item.description$],()=>{
            const row=f.goods$.addLast()
            row.line_key$=crypto.randomUUID()
            row.stock_sku$=sku$
            row.uom$=item.uom$
            row.vat_rate$=item.vat_rate$
            row.quantity$=1
            chooseGoods(false,row)
            f.modified$=true
            Pages$.current_page$=GoodsPage$
            Goods$.current_row$=row
        })
    }
    const {EntityNotice$}=items(Decoration)
    const entities=entitySelector(application,f,Organization$,EntityNotice$,()=>isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.enterprise$,p.organization$,p.ref$,p.banquet$)(entities.refresh)
    const applyAuthor=edits.author({target:f,fields:{department:true,organization:true,warehouse:true,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        const problem=await entities.check()
        if(problem)event.report_error_$(p.enterprise$,problem)
        if(!isEmptyRef$(f.warehouse$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.warehouse$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.warehouse$,"Different enterprise.")
        if(!isEmptyRef$(f.department$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.department$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.department$,"Different enterprise.")
        await stock.validate((line,message)=>{
            for(const row of [...f.goods$.iterate()])if(row===line?.row){event.report_table_error_$(Goods$,row,GoodsStockSku$,message);return}
            event.report_error_$(p.code$,message)
        })
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
            <FillMenu$ title$="Fill">
                <FillPrice$ command$={formCommand$("Menu prices",async()=>{await withObjectCommandErrors$(f,()=>posting.menuPrices(f),"Fill")})}/>
            </FillMenu$>
        </Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Code$ data_path$={p.code$} title$="Number"/>
                <Date$ on_change$={terms.date} data_path$={p.date$} width$={20}/>
                <Operation$ data_path$={p.operation$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
            <CompanyFields$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                <Organization$ list_choice_mode$ data_path$={p.organization$} horizontal_stretch$ auto_max_width$={false}/>
            </CompanyFields$>
            <EntityNotice$/>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Partner$ on_change$={()=>{void edits.run("Payment terms",terms.partner)}} data_path$={p.partner$} horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
            <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <PartnerInput$ data_path$={p.partner_input$}/>
                <Warehouse$ data_path$={p.warehouse$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_warehouse,path$:path<typeof rest_warehouse>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
                <Department$ data_path$={p.department$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_department,path$:path<typeof rest_department>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
            </Header3$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <GoodsPage$ title$="Goods" vertical_stretch$ horizontal_stretch$ >
            <Goods$ data_path$={p.goods$} row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$} use_alternation_row_color$ height_in_table_rows$={8} initial_tree_view_level$={3}  on_row_editor_open$={e=>{
                preserveKey(e)
                const row=Goods$.current_data$
                if(row)editor.open(e,row,()=>[...f.goods$.iterate()].includes(row))
            }} on_edit_end$={editor.end} on_before_add_row$={e=>{sourceGoods=e.clone$?Goods$.current_data$:undefined}} on_start_edit$={e=>startGoods(e.new_row$,e.clone$)} on_before_delete_row$={e=>{if(stock.dependencies(familyGoods())){e.cancel$=true;StockStatus$.title$="Remove linked series, conversions or components first."}}}>
            <GoodsBar$ command_source$={Goods$}>
                <GoodsAdd$ command_source$={Goods$} standard_command_key$={keyNames$.add_row$}/>
                <AddComponent$ command_source$={Goods$} standard_command_key$={keyNames$.add_sub_row$} title$="Add component"/>
                <GoodsSerial$ command$={formCommand$("Series", ()=>showGoods())}/>
            </GoodsBar$>
            <GoodsStockSku$ on_change$={()=>chooseGoods(false)} data_path$={Goods$.rowPath_$.stock_sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="Stock SKU"/>
            <GoodsPartnerSku$ on_change$={()=>chooseGoods(true)} data_path$={Goods$.rowPath_$.partner_sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={23}/>
            <GoodsUom$ data_path$={Goods$.rowPath_$.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:Goods$.rowPath_$.stock_sku$,change_mode$:"DontChange"}]} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9} title$="Unit"/>
            <GoodsQuantity$ data_path$={Goods$.rowPath_$.quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsNetPrice$ on_change$={editedPrice} data_path$={Goods$.rowPath_$.net_price$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsGrossPrice$ on_change$={editedPrice} data_path$={Goods$.rowPath_$.gross_price$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsNetTotal$ data_path$={Goods$.rowPath_$.net_total$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsGrossTotal$ data_path$={Goods$.rowPath_$.gross_total$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsDiscount$ data_path$={Goods$.rowPath_$.discount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <GoodsVatRate$ data_path$={Goods$.rowPath_$.vat_rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9}/>
            <GoodsVat$ data_path$={Goods$.rowPath_$.vat$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsDiscountAmount$ data_path$={Goods$.rowPath_$.discount_amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsDiscountedPrice$ data_path$={Goods$.rowPath_$.discounted_price$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Goods$>
            </GoodsPage$>
            <BarcodesPage$ title$="Barcodes" vertical_stretch$ horizontal_stretch$>
                <Barcodes$ data_path$={records(rest_barcode)} automatic_object_commands$={false} read_only$ vertical_stretch$ horizontal_stretch$>
                    <BarcodeBar$ command_source$={Barcodes$}><SelectBarcode$ command$={formCommand$("Add selected item",pickBarcode)}/></BarcodeBar$>
                </Barcodes$>
            </BarcodesPage$>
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
            <DiscountsPage$ title$="Discounts" vertical_stretch$ horizontal_stretch$ >
            <Discounts$ data_path$={p.discounts$} use_alternation_row_color$ height_in_table_rows$={8} >
            <DiscountsBar$ command_source$={Discounts$}></DiscountsBar$>
            <DiscountsDiscount$ data_path$={Discounts$.rowPath_$.discount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Discounts$>
            </DiscountsPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Posted$ data_path$={p.posted$} read_only$/>
                    <OriginBanquet$ data_path$={p.banquet$} horizontal_stretch$ auto_max_width$={false}/>
                    <Currency$ data_path$={p.currency$} horizontal_stretch$ auto_max_width$={false}/>
                    <Supervisor$ data_path$={p.supervisor$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <DueDate$ data_path$={p.due_date$} horizontal_stretch$ auto_max_width$={false}/>
                    <Seller$ data_path$={p.seller$} horizontal_stretch$ auto_max_width$={false}/>
                    <DishDiscounts$ data_path$={p.dish_discounts$}/>
                </Detail2$>
                <Detail3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <IncomeItem$ data_path$={p.income_item$} horizontal_stretch$ auto_max_width$={false}/>
                    <ExpenseItem$ data_path$={p.expense_item$} horizontal_stretch$ auto_max_width$={false}/>
                    <IncludesVat$ data_path$={p.includes_vat$}/>
                </Detail3$>
                <Detail4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Payable$ data_path$={p.payable$} horizontal_stretch$ auto_max_width$={false}/>
                    <DiscountTotal$ data_path$={p.discount_total$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail4$>
                <Detail5$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <SpecifyDiscounts$ data_path$={p.specify_discounts$}/>
                    <ApplyVat$ data_path$={p.apply_vat$}/>
                </Detail5$>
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
        <Invoice$/>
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
