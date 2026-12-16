import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits, goodsEditor, selectGoods} from "../../../shared-ui/document";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {entitySelector} from "../../../shared-ui/entities";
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
import {available, makeReader, compatible, money} from "../../../shared-ui/cost";
import {ingredientsFor} from "../../../shared-ui/stock";
import {sum, priceChanges, round} from "../../../shared-ui/lines";
import {rest_banquet, rest_department, rest_recipe, rest_vat_rate, rest_uom, rest_attachment, rest_attachment_owner, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount, rest_amount_unsigned, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_sku, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_production_part, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe$ingredients, rest_report_content, rest_report_document, rest_report_node, rest_report_request, rest_report_result, rest_report_type, rest_report_variant, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_type, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_stock_section, rest_subsystems, rest_supplier_basis, rest_supplier_price, rest_supplier_prices, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_user, rest_user$contacts, rest_venue, rest_warehouse, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_banquet$form_object
export class rest_banquet$form_object extends md_form {
    declare selected_recipe$: Ref<rest_recipe>
    static readonly owner$: typeof rest_banquet
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({owner$: rest_banquet, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, main_object_form$: true, code$: 459, description$: "Banquet"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({selected_recipe$: {role: attr_ref, type: rest_recipe, code$: 1, description$: "Recipe"}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_banquet$form_object extends rest_banquet {
    parameters$: Sys_ui_form_parameters & {main$: rest_banquet}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const {HeadingFields$, CompanyFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, GoodsBar$, InputsBar$, EquipmentBar$, StaffBar$, PaymentsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Organization$, Partner$, Department$, Currency$}=items(sys_ui_f_field_input)
    const {Version$, GoodsStockSku$, GoodsPartnerSku$, GoodsUom$, GoodsQuantity$, GoodsNetPrice$, GoodsGrossPrice$}=items(sys_ui_f_field_input)
    const {GoodsNetTotal$, GoodsGrossTotal$, GoodsPartnerItemUnit$, GoodsVatRate$, GoodsVat$, GoodsFactor$, GoodsComment$}=items(sys_ui_f_field_input)
    const {InputsSku$, InputsQuantity$, InputsCost$, InputsUnitCost$, InputsWarehouse$, EquipmentSku$, EquipmentQuantity$}=items(sys_ui_f_field_input)
    const {EquipmentRemaining$, EquipmentLoss$, StaffEmployee$, StaffPosition$, StaffRate$, StaffBanquetPercent$, PaymentsPaymentDocument$}=items(sys_ui_f_field_input)
    const {EventDate$, Guests$, Venue$, CostRatio$, Duration$, PlannedCost$, Discount$}=items(sys_ui_f_field_input)
    const {Status$, Total$, BanquetTotal$, Author$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {PartnerInput$, Posted$, IncludesVat$, ApplyVat$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, Need$, Detail1$, Detail2$, Detail3$}=items(sys_ui_f_group_usual)
    const {Detail4$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Demand$, AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Budget$, Invoice$}=items(Decoration)
    const {Goods$}=items(sys_ui_f_table_view<typeof f.goods$>)
    const {GoodsPage$, InputsPage$, EquipmentPage$, StaffPage$, PaymentsPage$, DetailsPage$}=items(sys_ui_f_group_page)
    const {AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {Inputs$}=items(sys_ui_f_table_view<typeof f.inputs$>)
    const {Equipment$}=items(sys_ui_f_table_view<typeof f.equipment$>)
    const {Staff$}=items(sys_ui_f_table_view<typeof f.staff$>)
    const {Payments$}=items(sys_ui_f_table_view<typeof f.payments$>)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    let revision=0
    async function budget(){
        const seq=++revision
        Budget$.title$="Checking payments…"
        try{
            const refs=new Set([...f.payments$].map(r=>r.payment_document$).filter(r=>!isEmptyRef$(r)))
            const docs=await Promise.all([...refs].map(ref=>ref.get_object_$().then(available)))
            if(seq===revision)Budget$.title$="Planned "+money(f.planned_cost$)+" · Order "+money(f.banquet_total$)+" · Paid "+money(sum(docs,r=>r.total$))
        }catch{if(seq===revision)Budget$.title$="Payments unavailable."}
    }
    void budget()
    f.use$(p.payments$.ver,p.planned_cost$,p.banquet_total$)(budget)
    function chooseGoods(partnerItem:boolean,row:application.rest_banquet$goods|undefined=Goods$.current_data$,
                         live=()=>[...f.goods$.iterate()].some(r=>r===row),price=()=>true,
                         mapped=(sku:application.rest_banquet$goods["stock_sku$"])=>{}){
        if(!row)return Promise.resolve()
        return edits.run("Item",async()=>{
            if(!await selectGoods(application,f,row,partnerItem,live,mapped))return
        })
    }
    const prices=priceChanges(rest_vat_rate)
    const editor=goodsEditor<application.rest_banquet$goods>(application,f,()=>f.apply_vat$,prices,
        (row,partner,live,price,mapped)=>chooseGoods(partner,row,live,price,mapped))
    function reconcile(){
        prices(f.goods$.iterate(),f.includes_vat$,f.apply_vat$)
        const goods=sum(f.goods$.iterate(),r=>r.gross_total$)
        const tax=sum(f.goods$.iterate(),r=>r.vat$)
        const extra=0
        Invoice$.title$="Goods "+money(goods)+" · VAT "+money(tax)+" · Extra "+money(extra)+" · Document "+money(f.total$)+" · Difference "+money(goods+extra-f.total$)
        return goods+extra
    }
    let subtotal=round(reconcile())
    f.use$(p.goods$.ver,p.includes_vat$,p.apply_vat$)(()=>{
        const next=round(reconcile())
        if(next===subtotal)return
        subtotal=next
        f.total$=next
    })
    f.use$(p.total$)(reconcile)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_banquet.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_banquet.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const {EntityNotice$}=items(Decoration)
    const entities=entitySelector(application,f,Organization$,EntityNotice$,()=>isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.enterprise$,p.organization$,p.ref$)(entities.refresh)
    const applyAuthor=edits.author({target:f,fields:{department:true,organization:true,warehouse:false,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        const problem=await entities.check()
        if(problem)event.report_error_$(p.enterprise$,problem)
        if(!isEmptyRef$(f.department$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.department$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.department$,"Different enterprise.")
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
                <Partner$ data_path$={p.partner$} horizontal_stretch$ auto_max_width$={false}/>
                <PartnerInput$ data_path$={p.partner_input$}/>
            </Header2$>
            <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Department$ data_path$={p.department$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_department,path$:path<typeof rest_department>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
                <Currency$ data_path$={p.currency$} horizontal_stretch$ auto_max_width$={false}/>
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header3$>
        </HeadingFields$>
        <Need$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
        <Version$ data_path$={p.selected_recipe$}/><Demand$ command$={formCommand$("Add demand", async()=>{
            const selected=Goods$.current_data$
            if(!selected)throw Error("Choose a dish.")
            const parts=await ingredientsFor(f.selected_recipe$,{sku$:selected.stock_sku$,uom$:selected.uom$,quantity$:selected.quantity$})
            const reader=makeReader()
            const base=await Promise.all(parts.map(async r=>{
                const u=await reader.unit(r.uom$)
                return {sku$:r.sku$,quantity$:Number((r.quantity$*compatible(r.sku$,u)).toFixed(3))}
            }))
            await preview(f,"Append raw materials in storage units?",base.map(r=>r.quantity$+" × "+r.sku$),()=>{for(const r of base)f.inputs$.addLast({sku$:r.sku$,quantity$:r.quantity$});f.modified$=true})
        })}/>
        </Need$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <GoodsPage$ title$="Goods" vertical_stretch$ horizontal_stretch$ >
            <Goods$ data_path$={p.goods$} use_alternation_row_color$ height_in_table_rows$={8} on_row_editor_open$={e=>{
                const row=Goods$.current_data$
                if(row)editor.open(e,row,()=>[...f.goods$.iterate()].includes(row))
            }} on_edit_end$={editor.end} >
            <GoodsBar$ command_source$={Goods$}></GoodsBar$>
            <GoodsStockSku$ on_change$={()=>chooseGoods(false)} data_path$={Goods$.rowPath_$.stock_sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="Stock SKU"/>
            <GoodsPartnerSku$ on_change$={()=>chooseGoods(true)} data_path$={Goods$.rowPath_$.partner_sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={23}/>
            <GoodsUom$ data_path$={Goods$.rowPath_$.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:Goods$.rowPath_$.stock_sku$,change_mode$:"DontChange"}]} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9} title$="Unit"/>
            <GoodsQuantity$ data_path$={Goods$.rowPath_$.quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsNetPrice$ data_path$={Goods$.rowPath_$.net_price$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsGrossPrice$ data_path$={Goods$.rowPath_$.gross_price$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsNetTotal$ data_path$={Goods$.rowPath_$.net_total$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsGrossTotal$ data_path$={Goods$.rowPath_$.gross_total$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsPartnerItemUnit$ data_path$={Goods$.rowPath_$.partner_item_unit$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:Goods$.rowPath_$.stock_sku$,change_mode$:"DontChange"}]} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <GoodsVatRate$ data_path$={Goods$.rowPath_$.vat_rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9}/>
            <GoodsVat$ data_path$={Goods$.rowPath_$.vat$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsFactor$ data_path$={Goods$.rowPath_$.factor$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsComment$ data_path$={Goods$.rowPath_$.comment$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Goods$>
            </GoodsPage$>
            <InputsPage$ title$="Inputs" vertical_stretch$ horizontal_stretch$ >
            <Inputs$ data_path$={p.inputs$} use_alternation_row_color$ height_in_table_rows$={8} >
            <InputsBar$ command_source$={Inputs$}></InputsBar$>
            <InputsSku$ data_path$={Inputs$.rowPath_$.sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="SKU"/>
            <InputsQuantity$ data_path$={Inputs$.rowPath_$.quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <InputsCost$ data_path$={Inputs$.rowPath_$.cost$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <InputsUnitCost$ data_path$={Inputs$.rowPath_$.unit_cost$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <InputsWarehouse$ data_path$={Inputs$.rowPath_$.warehouse$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Inputs$>
            </InputsPage$>
            <EquipmentPage$ title$="Equipment" vertical_stretch$ horizontal_stretch$ >
            <Equipment$ data_path$={p.equipment$} use_alternation_row_color$ height_in_table_rows$={8} >
            <EquipmentBar$ command_source$={Equipment$}></EquipmentBar$>
            <EquipmentSku$ data_path$={Equipment$.rowPath_$.sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="SKU"/>
            <EquipmentQuantity$ data_path$={Equipment$.rowPath_$.quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <EquipmentRemaining$ data_path$={Equipment$.rowPath_$.remaining$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <EquipmentLoss$ data_path$={Equipment$.rowPath_$.loss$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Equipment$>
            </EquipmentPage$>
            <StaffPage$ title$="Staff" vertical_stretch$ horizontal_stretch$ >
            <Staff$ data_path$={p.staff$} use_alternation_row_color$ height_in_table_rows$={8} >
            <StaffBar$ command_source$={Staff$}></StaffBar$>
            <StaffEmployee$ data_path$={Staff$.rowPath_$.employee$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={22}/>
            <StaffPosition$ data_path$={Staff$.rowPath_$.position$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <StaffRate$ data_path$={Staff$.rowPath_$.rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <StaffBanquetPercent$ data_path$={Staff$.rowPath_$.banquet_percent$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Staff$>
            </StaffPage$>
            <PaymentsPage$ title$="Payments" vertical_stretch$ horizontal_stretch$ >
            <Payments$ data_path$={p.payments$} use_alternation_row_color$ height_in_table_rows$={8} >
            <PaymentsBar$ command_source$={Payments$}></PaymentsBar$>
            <PaymentsPaymentDocument$ data_path$={Payments$.rowPath_$.payment_document$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Payments$>
            </PaymentsPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <EventDate$ data_path$={p.event_date$} horizontal_stretch$ auto_max_width$={false}/>
                    <Guests$ data_path$={p.guests$} horizontal_stretch$ auto_max_width$={false}/>
                    <Venue$ data_path$={p.venue$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <CostRatio$ data_path$={p.cost_ratio$} horizontal_stretch$ auto_max_width$={false}/>
                    <Duration$ data_path$={p.duration$} horizontal_stretch$ auto_max_width$={false}/>
                    <PlannedCost$ data_path$={p.planned_cost$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail2$>
                <Detail3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Discount$ data_path$={p.discount$} horizontal_stretch$ auto_max_width$={false}/>
                    <Status$ data_path$={p.status$} horizontal_stretch$ auto_max_width$={false}/>
                    <IncludesVat$ data_path$={p.includes_vat$}/>
                </Detail3$>
                <Detail4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <BanquetTotal$ data_path$={p.banquet_total$} horizontal_stretch$ auto_max_width$={false}/>
                    <ApplyVat$ data_path$={p.apply_vat$}/>
                </Detail4$>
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
        <Budget$/>
        <Invoice$/>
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
