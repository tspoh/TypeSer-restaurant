import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../../../shared-ui/document";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_item_vertical_align, ui_enum_form_item_title_location, ui_enum_usual_group_behavior, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {FForm, Sys_ui_event} from "typeser/ui";
import {md_form, sys_include_in_interface, attr_ref, attr_scalar, attr_tree, sys_integer, sys_bool, sys_data_time} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields, BL, MU, RU, SpecChildren, SpecCommands, SpecTypes, SpecValues, U} from "typeser/types";
import {type Ref, sameRef$, isEmptyRef$} from "typeser/ref";
import type {attr_tree_wrapper} from "typeser/tree-wrappers";
import {formCommand$} from "typeser/commands";
import {errorMessage$} from "typeser/utils";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_button, sys_ui_f_group_page, sys_ui_f_tree_view, sys_ui_f_group_pages} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {openReferenceObject$} from "src/platform/ui/form/reference-tools";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, preview, metrics, type EstimateRequest} from "../../../shared-ui/records";
import {available, calculate, type Node, type Choice, makeReader, compatible, money, losses, summary, difference} from "../../../shared-ui/cost";
import {rest_recipe, rest_sku_type, rest_uom, rest_receipt, rest_supplier_prices, rest_preparation, rest_enterprise, rest_warehouse, rest_quantity, rest_amount, rest_norm, rest_production_part, rest_stock_section, rest_partner_sku, rest_attachment, rest_attachment_owner, app_user, cmd_cash_in_from_cash_out, cmd_cash_in_from_sale, cmd_cash_in_from_shift, cmd_cash_in_from_supplier_return, cmd_cash_in_from_transaction_template, cmd_cash_out_from_cash_in, cmd_cash_out_from_customer_return, cmd_cash_out_from_dividends, cmd_cash_out_from_payroll, cmd_cash_out_from_receipt, cmd_cash_out_from_service_receipt, cmd_cash_out_from_transaction_template, cmd_customer_return_from_sale, cmd_document_movements, cmd_output_from_sale, cmd_output_from_shift, cmd_payroll_from_banquet, cmd_payroll_from_timesheet, cmd_posted_cost, cmd_preparation_from_recipe, cmd_recipe_from_output, cmd_recipe_from_preparation, cmd_sale_from_banquet, cmd_series_path, cmd_service_receipt_from_cash_out, cmd_supplier_return_from_receipt, cmd_surplus_from_inventory, cmd_transfer_from_receipt, cmd_write_off_from_banquet, cmd_write_off_from_inventory, cmd_write_off_from_receipt, configuration, rest_access_grant, rest_access_group, rest_access_membership, rest_access_permission, rest_accrual_type, rest_active_recipe, rest_activity, rest_advance_bank, rest_advance_operation, rest_advances, rest_advances_recorder, rest_alcohol_license, rest_alcohol_movement, rest_alcohol_movement_batch_type, rest_alcohol_movement_recorder, rest_alcohol_type, rest_allocation, rest_amount_unsigned, rest_bank, rest_bank_account, rest_bank_account_owner, rest_banquet, rest_banquet$equipment, rest_banquet$goods, rest_banquet$inputs, rest_banquet$payments, rest_banquet$staff, rest_banquet_status, rest_barcode, rest_bonus_scale, rest_bonus_scale$tiers, rest_cash_flow_item, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_in, rest_cash_in$commissions, rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in_basis, rest_cash_location_ref, rest_cash_operation, rest_cash_out, rest_cash_out$other_expenses, rest_cash_out$payment_details, rest_cash_out$payroll, rest_cash_out_basis, rest_cash_plan, rest_cash_plan$expenditure, rest_cash_plan$income, rest_cash_receipt_type, rest_change_reason, rest_contact_field, rest_contact_kind, rest_contact_type, rest_conversion, rest_currency, rest_currency_funds, rest_customer_account, rest_customer_bank, rest_customer_return, rest_customer_return$goods, rest_date, rest_decimal_6, rest_department, rest_disassembly, rest_disassembly$inputs, rest_disassembly$outputs, rest_discount, rest_discount$conditions, rest_discount_content, rest_discount_scope, rest_discount_type, rest_dismissal, rest_dismissal$employees, rest_dividends, rest_dividends$accruals, rest_employee, rest_employee_card, rest_employee_recorder, rest_employee_sales, rest_employee_sales_recorder, rest_enterprise$organizations, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_expense_item, rest_expense_item_profit_allocation_type, rest_expense_operation, rest_expense_report, rest_expense_report$operations, rest_expense_report_operations_row_item_type, rest_external_system, rest_file, rest_flow_direction, rest_funds, rest_funds_recorder, rest_gender, rest_hiring, rest_hiring$employees, rest_hours, rest_import_log, rest_income_item, rest_income_operation, rest_incoming_settlement, rest_inspection, rest_inspection$employees, rest_inspection_history, rest_inventory, rest_inventory$allocations, rest_inventory$components, rest_inventory$stock, rest_labor_norm, rest_legal_profile, rest_legal_profile_owner, rest_license_type, rest_lookup, rest_menu, rest_menu$departments, rest_menu$list, rest_menu_price, rest_mobile_report, rest_norm_unsigned, rest_number_10_0, rest_number_15_0, rest_number_3_0_unsigned, rest_number_6_0_unsigned, rest_offset, rest_offset$costs, rest_offset$partners, rest_offset_partners_row_basis_type, rest_opening, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening$goods, rest_opening$partner_balances, rest_opening_operation, rest_organization, rest_organization$contacts, rest_organization_department, rest_organization_policy, rest_outgoing_settlement, rest_output, rest_output$inputs, rest_output$outputs, rest_output_operation, rest_partner, rest_partner_balance, rest_partner_balance_recorder, rest_partner_catalog, rest_partner_settlement_basis, rest_partner_type, rest_payment_calendar, rest_payment_sales, rest_payment_type, rest_payroll, rest_payroll$commissions, rest_payroll$employees, rest_payroll_balance, rest_payroll_balance_recorder, rest_payroll_basis_type, rest_person, rest_planning_interval, rest_position, rest_position$checks, rest_position$expenses, rest_preparation$inputs, rest_preparation$outputs, rest_preparation_type, rest_production_map, rest_profit_plan, rest_profit_plan$expenditure, rest_profit_plan$income, rest_quantity_unsigned, rest_rate, rest_rate_unsigned, rest_receipt$extra_costs, rest_receipt$goods, rest_recipe$ingredients, rest_report_content, rest_report_document, rest_report_node, rest_report_request, rest_report_result, rest_report_type, rest_report_variant, rest_rounding, rest_rounding_method, rest_sale, rest_sale$discounts, rest_sale$goods, rest_sale_operation, rest_sales, rest_sales_cost, rest_sales_recorder, rest_series, rest_series_cost, rest_series_mode, rest_series_stock, rest_service_receipt, rest_service_receipt$services, rest_settings, rest_settlement_item, rest_settlement_method, rest_setup, rest_shift, rest_shift$discounts, rest_shift$lines, rest_shift$operations, rest_shift$payment_types, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_sku_or_partner_sku, rest_sku_property, rest_sku_property_value, rest_sku_scope, rest_sku_value, rest_sku_weight, rest_staff_check, rest_staffing, rest_stock_cost, rest_stock_document, rest_subsystems, rest_supplier_basis, rest_supplier_price, rest_supplier_prices$goods, rest_supplier_return, rest_supplier_return$goods, rest_surplus, rest_surplus$goods, rest_text_10, rest_text_11, rest_text_12, rest_text_13, rest_text_150, rest_text_2, rest_text_20, rest_text_200, rest_text_255, rest_text_3, rest_text_5, rest_text_50, rest_text_9, rest_till, rest_time, rest_timesheet, rest_timesheet$days, rest_timesheet$hours, rest_transaction_template, rest_transfer, rest_transfer$goods, rest_unit, rest_user, rest_user$contacts, rest_vat_rate, rest_venue, rest_work_hours, rest_work_schedule, rest_work_schedule$days, rest_write_off, rest_write_off$goods, trigger} from "../md";
import {suggestUnits} from "../../../shared-ui/lines";


// auto code here:
/*<<MD*/
export type Form = typeof rest_recipe$form_object
export class rest_recipe$form_object extends md_form {
    declare source_recipe$: Ref<rest_recipe>
    declare purchase$: Ref<rest_receipt>
    declare price_list$: Ref<rest_supplier_prices>
    declare preparation$: Ref<rest_preparation>
    declare other_version$: Ref<rest_recipe>
    declare place$: Ref<rest_enterprise>
    declare store$: Ref<rest_warehouse>
    declare as_of$: Date
    declare volume$: number
    declare source_row$: number
    declare sale_price$: number
    declare manual$: number
    declare markup_model$: number
    declare gross_basis$: boolean
    declare breakdown$: attr_tree_wrapper<rest_production_part>
    static readonly owner$: typeof rest_recipe
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: any = {
        static$: () => ({owner$: rest_recipe, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, main_object_form$: true, code$: 441, description$: "Recipe"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({source_recipe$: {role: attr_ref, type: rest_recipe, code$: 1, description$: "Child recipe"}, purchase$: {role: attr_ref, type: rest_receipt, code$: 2, description$: "Receipt"}, price_list$: {role: attr_ref, type: rest_supplier_prices, code$: 3, description$: "Supplier prices"}, preparation$: {role: attr_ref, type: rest_preparation, code$: 4, description$: "Preparation"}, other_version$: {role: attr_ref, type: rest_recipe, code$: 5, description$: "Other version"}, place$: {role: attr_ref, type: rest_enterprise, code$: 6, description$: "Enterprise"}, store$: {role: attr_ref, type: rest_warehouse, code$: 7, description$: "Warehouse"}, as_of$: {role: attr_scalar, type: sys_data_time, code$: 8, description$: "Estimate at"}, volume$: {role: attr_scalar, type: rest_quantity, code$: 9, description$: "Volume"}, source_row$: {role: attr_scalar, type: sys_integer, code$: 10, description$: "Source line (0 if unique)"}, sale_price$: {role: attr_scalar, type: rest_amount, code$: 11, description$: "Sale price"}, manual$: {role: attr_scalar, type: rest_amount, code$: 12, description$: "Temporary price"}, markup_model$: {role: attr_scalar, type: rest_norm, code$: 13, description$: "Target markup %"}, gross_basis$: {role: attr_scalar, type: sys_bool, code$: 14, description$: "Gross prices"}, breakdown$: {role: attr_tree, type: rest_production_part, code$: 15, description$: "Estimate"}} as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_recipe$form_object extends rest_recipe {
    parameters$: Sys_ui_form_parameters & {main$: rest_recipe; estimate?: EstimateRequest}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {IngredientsAdd$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const {DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, IngredientsBar$, RecipeRelatedBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Sku$, Uom$, InputNorm$, InputWeight$, IngredientsSku$}=items(sys_ui_f_field_input)
    const {IngredientsUom$, IngredientsQuantity$, IngredientsProcessingOne$, IngredientsNetWeight$, IngredientsProcessingTwo$, IngredientsYieldQuantity$, IngredientsYieldWeight$}=items(sys_ui_f_field_input)
    const {IngredientsCostPercent$, NodeSku$, NodeQuantity$, NodeUom$, NodeCost$, Purchase$, PriceList$}=items(sys_ui_f_field_input)
    const {Preparation$, SourceRecipe$, Manual$, AsOf$, Place$, Store$, Volume$}=items(sys_ui_f_field_input)
    const {SourceRow$, SalePrice$, MarkupModel$, OtherVersion$, Method$, PrintEnterprise$}=items(sys_ui_f_field_input)
    const {Department$, PrintOrganization$, PrintWarehouse$, Estimator$, Supervisor$, PrintDate$, Comment$}=items(sys_ui_f_field_input)
    const {Author$, Editor$}=items(sys_ui_f_field_input)
    const {Posted$, GrossBasis$, ReverseConversion$, Disassembly$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, MassButtons$, Context1$, Context2$, SourceButtons$}=items(sys_ui_f_group_usual)
    const {Source1$, Source2$, Source3$, Sale$, CompareActions$, Detail1$, Detail2$}=items(sys_ui_f_group_usual)
    const {Detail3$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Ingredients$}=items(sys_ui_f_table_view<typeof f.ingredients$>)
    const {ConversionMessage$, SourceDetail$, Issues$, Totals$, Comparison$, Materials$}=items(Decoration)
    const {Weigh$, CopyWeight$, ShowBranch$, SetPurchase$, SetPriceList$, SetPreparation$, SetSourceRecipe$}=items(sys_ui_f_button)
    const {SetManual$, OpenSource$, ClearChoice$, Remember$, Compare$, Other$, RecipeRelatedOpen$}=items(sys_ui_f_button)
    const {AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {CompositionPage$, EstimatePage$, ComparePage$, TechnologyPage$, RecipeRelatedPage$, DetailsPage$}=items(sys_ui_f_group_page)
    const {AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {CompareSelected$,TogglePreview$}=items(sys_ui_f_button)
    const {PreviewSku$,PreviewQuantity$,PreviewUnit$,PreviewAmount$,PreviewSource$}=items(sys_ui_f_field_input)
    const {SideBySide$}=items(sys_ui_f_group_usual)
    const {QuickTree$,Breakdown$}=items(sys_ui_f_tree_view<typeof f.breakdown$>)
    const {RecipeRelated$, AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pricing$, RecipeHeader$, SourceInfo$, Parameters$, ReceiptPair$, PricePair$, PrepPair$, RecipePair$}=items(sys_ui_f_group_usual)
    const {PricesPage$, ProductionPage$, ManualPage$}=items(sys_ui_f_group_page)
    const {Pages$, Sources$}=items(sys_ui_f_group_pages)
    // Compact windows keep the drill-down on its own page. No duplicate input editor.
    const small=typeof window!=="undefined"&&window.matchMedia?.("(max-width: 1000px)")?.matches
    const short=small||typeof window!=="undefined"&&window.matchMedia?.("(max-height: 880px)")?.matches
    const pairAxis=small?ui_enum_child_form_items_group.vertical$:ui_enum_child_form_items_group.horizontal_if_possible$
    QuickTree$.visible$=!small
    const domain={rest_recipe,rest_receipt,rest_preparation,rest_supplier_prices,rest_stock_section,rest_partner_sku}
    const reader=makeReader()
    const suggest=suggestUnits()
    function units(){
        for(const row of f.ingredients$)suggest(row,row.sku$,message=>{ConversionMessage$.title$=message})
    }
    units()
    f.use$(p.ingredients$.ver)(units)
    const picks=new Map<string,Choice>()
    const occurrences=new WeakMap<object,number>()
    let serial=0
    function occurrence(row:object){
        if(!occurrences.has(row))occurrences.set(row,++serial)
        return "1."+occurrences.get(row)
    }
    const sourceKey=(path:string)=>{
        const [,index,...nested]=path.split(".")
        const row=[...f.ingredients$][Number(index)-1]
        return row?[occurrence(row),...nested].join("."):path
    }
    const request=f.parameters$.estimate
    f.as_of$=new Date()
    f.volume$=f.input_norm$
    f.sale_price$=request?.price??0
    f.place$=f.print_enterprise$
    if(request?.comparison)f.other_version$=request.comparison
    const view=new Map<object,Node>()
    let current:Node|undefined,baseline:Node|undefined,baselineLabel="",revision=0
    f.use$(Ingredients$.path$.current_data$)(()=>{
        const i=[...f.ingredients$].findIndex(r=>r===Ingredients$.current_data$)
        const row=f.breakdown$.firstRow?.children.find((_,j)=>j===i)
        if(row)QuickTree$.current_row$=row
    })
    function selected(){const row=Breakdown$.current_data$;return row&&view.get(row)}
    function detail(){
        const node=selected()
        SourceDetail$.title$=node?[node.path,node.source,node.document instanceof rest_receipt?"Currency "+node.document.currency$:"",node.error,"Quantity "+node.quantity.toFixed(6),"Factor "+(node.factor??"—"),"Amount "+money(node.amount)].filter(Boolean).join(" · "):"Select a branch to see its source."
        OpenSource$.enabled$=!!node?.document&&node.document!==f.parameters$.main$
    }
    f.use$(Breakdown$.path$.current_data$)(detail)
    const unitCost=()=>current?.amount!==undefined&&current.quantity>0?current.amount/current.quantity:undefined
    function totals(){
        const cost=unitCost()
        const issues=[...view.values()].filter(n=>n.error).map(n=>n.path+" "+n.error)
        const suggested=cost!==undefined?money(cost*(1+f.markup_model$/100)):"—"
        Totals$.title$=current?("Estimate · "+(current.amount===undefined?"Incomplete · Known "+money(current.known):"Total "+money(current.amount))+" · "+metrics(cost,f.sale_price$)+" · Proposed "+suggested):"Calculating…"
        Issues$.title$=issues.join(" · ")
        Issues$.visible$=!!issues.length
        request?.report?.(cost)
    }
    f.use$(p.sale_price$,p.markup_model$)(totals)
    async function recalc(){
        const ticket=++revision
        const path=selected()?.path
        current=undefined
        totals()
        const chosen=new Map<string,Choice>()
        for(const [i,row] of [...f.ingredients$].entries()){
            const key=occurrence(row)
            for(const [saved,pick] of picks)if(saved===key||saved.startsWith(key+"."))chosen.set("1."+(i+1)+saved.slice(key.length),pick)
        }
        const result=await calculate(domain,f.parameters$.main$,f.volume$,{date:f.as_of$,enterprise:f.place$,warehouse:f.store$,gross:f.gross_basis$},chosen,reader)
        if(f.lifetime_signal_$.aborted||ticket!==revision)return
        current=result
        Materials$.title$="Grouping ingredients…"
        void Promise.all([...summary(result).values()].map(async line=>{
            if(!line.name||isEmptyRef$(line.name))return "Choose an ingredient."
            const product=await reader.product(line.name)
            const unit=await reader.unit(product.uom$)
            return (sameRef$(product.sku_type$,rest_sku_type.service$)?"Service · ":"Material · ")+product.description$+" · "+line.quantity.toFixed(6)+" "+unit.symbol$+" · "+money(line.amount)
        })).then(lines=>{
            if(revision===ticket&&!f.lifetime_signal_$.aborted)Materials$.title$=lines.join("\n")
        }).catch(()=>{if(revision===ticket&&!f.lifetime_signal_$.aborted)Materials$.title$="Ingredient summary unavailable."})
        f.breakdown$.clear()
        view.clear()
        type Branch=ReturnType<typeof f.breakdown$.addLast>
        let focus:Branch|undefined
        function append(node:Node,parent?:Branch){
            const data={sku$:node.sku,uom$:node.unit,quantity$:Number(node.quantity.toFixed(3))}
            const row=parent?parent.addChild(data):f.breakdown$.addLast(data)
            view.set(row,node)
            if(node.path===path)focus=row
            node.children.forEach(child=>append(child,row))
            return row
        }
        const root=append(result)
        Breakdown$.current_row$=focus??root
        QuickTree$.current_row$=focus??root
        totals()
        detail()
    }
    function choose(pick:Partial<Choice>|undefined){
        const node=selected()
        if(!node||node.path==="1"){SourceInfo$.collapsed$=false;SourceDetail$.title$="Choose an ingredient in Estimate first.";return}
        const key=sourceKey(node.path)
        for(const existing of picks.keys())if(existing===key||existing.startsWith(key+"."))picks.delete(existing)
        if(pick)picks.set(key,{...pick,sku:node.sku,unit:node.unit})
        void recalc()
    }
    async function selectSource(ref:Ref<rest_recipe>|Ref<rest_supplier_prices>|Ref<rest_receipt>|Ref<rest_preparation>){
        const node=selected(),ticket=revision
        if(isEmptyRef$(ref))throw Error("Choose a document.")
        const document=available(await ref.get_object_$())
        if(node===selected()&&ticket===revision&&!f.lifetime_signal_$.aborted)choose({document,line:f.source_row$})
    }
    async function compare(other:boolean){
        const now=current
        if(!now)return
        const tick=revision
        const place={date:f.as_of$,enterprise:f.place$,warehouse:f.store$,gross:f.gross_basis$}
        let a=baseline,b=now
        let label=baselineLabel
        if(other){
            if(isEmptyRef$(f.other_version$))throw Error("Choose the other version.")
            const recipe=await f.other_version$.get_object_$().then(available)
            const sources=new Map<string,Choice>()
            for(const [i,r] of [...f.ingredients$].entries()){
                const match=[...recipe.ingredients$][i],pick=picks.get(occurrence(r))
                if(match&&pick&&sameRef$(match.sku$,r.sku$)&&sameRef$(match.uom$,r.uom$))sources.set("1."+(i+1),pick)
            }
            a=now;label=now.source+" · "+now.asOf?.toISOString()
            const amount=f.volume$*compatible(f.sku$,await reader.unit(f.uom$))/compatible(recipe.sku$,await reader.unit(recipe.uom$))
            b=await calculate(domain,recipe,amount,place,sources,reader)
        }
        if(!a)throw Error("Save a comparison point first.")
        const lines=await Promise.all(difference(a,b).map(async r=>{
            const name=(await reader.product(r.sku)).description$
            const cell=(s:typeof r.x)=>s?s.quantity.toFixed(6)+" × "+money(s.price)+" = "+money(s.amount)+" ["+s.paths.join(", ")+"]":"Absent"
            return name+" · "+cell(r.x)+" → "+cell(r.y)+" · Δ "+money(r.delta)
        }))
        if(tick===revision&&!f.lifetime_signal_$.aborted)Comparison$.title$=[label+" vs "+b.source+" · "+b.asOf?.toISOString()+(b.basis?" · Gross":" · Net"),...lines].join("\n")
    }
    const previous=new WeakMap<object,number[]>()
    let changing=false
    function convert(){
        if(changing)return
        changing=true
        try{
            for(const row of f.ingredients$){
                const state=()=>[row.quantity$,row.processing_one$,row.net_weight$,row.processing_two$,row.yield_quantity$]
                const old=previous.get(row),next=state()
                previous.set(row,next)
                if(!old||next.every((v,i)=>v===old[i]))continue
                const reverse=f.reverse_conversion$
                const result=losses(reverse?row.yield_quantity$:row.quantity$,row.processing_one$,row.processing_two$,reverse,old[2]!==row.net_weight$?row.net_weight$:undefined)
                row.net_weight$=Number(result.net.toFixed(3))
                if(reverse)row.quantity$=Number(result.gross.toFixed(3))
                else row.yield_quantity$=Number(result.output.toFixed(3))
                previous.set(row,state())
            }
            ConversionMessage$.title$=""
        }catch(e){ConversionMessage$.title$=errorMessage$(e)}
        finally{changing=false}
    }
    convert()
    async function weigh(){
        const proposed=await Promise.all([...f.ingredients$].map(async r=>{
            const item=await reader.product(r.sku$),u=await reader.unit(r.uom$)
            const q=f.reverse_conversion$?r.yield_quantity$:r.yield_quantity$||losses(r.quantity$,r.processing_one$,r.processing_two$,false).output
            const base=await reader.unit(item.uom$)
            const mass=item.unit_weight$||(base.symbol$==="kg"?1:base.symbol$==="g"?0.001:0)
            if(!(mass>0))throw Error("Missing unit mass for "+item.description$)
            return {r,weight:Number((q*compatible(r.sku$,u)*mass).toFixed(3)),name:item.description$}
        }))
        await preview(f,"Update yield weights?",proposed.map(x=>x.name+" → "+x.weight+" kg"),()=>{
            for(const x of proposed)x.r.yield_weight$=x.weight
            f.modified$=true
        })
    }
    f.use$(p.ingredients$.ver)(convert)
    f.use$(p.ingredients$.ver,p.sku$,p.uom$,p.input_norm$,p.place$,p.store$,p.as_of$,p.gross_basis$,p.volume$,p.date$)(()=>void recalc())
    void recalc()
    const syncRecipeRelated=()=>{
        RecipeRelatedPage$.visible$=!isEmptyRef$(f.sku$)
        if(RecipeRelatedPage$.visible$) RecipeRelated$.data_path$=records(rest_recipe,rest_recipe.fields_$.sku$,f.sku$)
    }
    syncRecipeRelated()
    f.use$(p.sku$)(syncRecipeRelated)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_recipe.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_recipe.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    const applyAuthor=edits.author()
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        try{compatible(f.sku$,await reader.unit(f.uom$))}catch{event.report_error_$(p.uom$,"Choose a compatible output unit.")}
        for(const row of f.ingredients$){
            if(!(row.quantity$>0))event.report_table_error_$(Ingredients$,row,IngredientsQuantity$,"Gross quantity must be positive.")
            try{compatible(row.sku$,await reader.unit(row.uom$))}catch{event.report_table_error_$(Ingredients$,row,IngredientsUom$,"Choose a unit for the ingredient.")}
        }
        if(!(f.input_norm$>0))event.report_error_$(p.input_norm$,"Output norm must be positive.")
        for(const r of f.ingredients$)if(r.processing_one$>100||r.processing_two$>100||f.reverse_conversion$&&(r.processing_one$===100||r.processing_two$===100))event.report_table_error_$(Ingredients$,r,IngredientsProcessingOne$,"Check loss percentages.")
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
        </Commands$>
        <RecipeHeader$ behavior$={small?ui_enum_usual_group_behavior.collapsible$:ui_enum_usual_group_behavior.usual$} title$="Recipe details" collapsed$={small}>
        <Header1$ group$={pairAxis} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ >
        <Code$ data_path$={p.code$} title$="Number"/>
        <Date$ data_path$={p.date$} width$={20}/>
        <Posted$ data_path$={p.posted$} read_only$/>
        </Header1$>
        <Header2$ group$={pairAxis} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ >
        <Sku$ data_path$={p.sku$} title$="SKU"/>
        <Uom$ data_path$={p.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:p.sku$,change_mode$:"DontChange"}]} title$="Unit" horizontal_stretch$ auto_max_width$={false}/>
        <InputNorm$ data_path$={p.input_norm$} title$="Output norm"/>
        </Header2$>
        <Header3$ group$={pairAxis} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ >
        <InputWeight$ data_path$={p.input_weight$}/>
        <ReverseConversion$ data_path$={p.reverse_conversion$}/>
        <Disassembly$ data_path$={p.disassembly$}/>
        </Header3$>
        </RecipeHeader$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <CompositionPage$ title$="Ingredients" vertical_stretch$ horizontal_stretch$ >
            <SideBySide$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} vertical_stretch$ horizontal_stretch$>
            <Ingredients$ data_path$={p.ingredients$} use_alternation_row_color$ height_in_table_rows$={5} >
            <IngredientsBar$ command_source$={Ingredients$}>
                <IngredientsAdd$ command_source$={Ingredients$} standard_command_key$={keyNames$.add_row$}/>
                <TogglePreview$ command$={formCommand$("Toggle preview",()=>{QuickTree$.visible$=!QuickTree$.visible$})}/>
            </IngredientsBar$>
            <IngredientsSku$ data_path$={Ingredients$.rowPath_$.sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="SKU"/>
            <IngredientsUom$ data_path$={Ingredients$.rowPath_$.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:Ingredients$.rowPath_$.sku$,change_mode$:"DontChange"}]} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9} title$="Unit"/>
            <IngredientsQuantity$ data_path$={Ingredients$.rowPath_$.quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11} title$="Gross"/>
            <IngredientsProcessingOne$ data_path$={Ingredients$.rowPath_$.processing_one$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11} title$="Loss 1 %"/>
            <IngredientsNetWeight$ data_path$={Ingredients$.rowPath_$.net_weight$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <IngredientsProcessingTwo$ data_path$={Ingredients$.rowPath_$.processing_two$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11} title$="Loss 2 %"/>
            <IngredientsYieldQuantity$ data_path$={Ingredients$.rowPath_$.yield_quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <IngredientsYieldWeight$ data_path$={Ingredients$.rowPath_$.yield_weight$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <IngredientsCostPercent$ data_path$={Ingredients$.rowPath_$.cost_percent$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Ingredients$>
            <QuickTree$ data_path$={p.breakdown$} read_only$ initial_tree_view_level$={3} height_in_table_rows$={5}>
                <PreviewSku$ data_path$={QuickTree$.rowPath_$.sku$} title$="Estimate" width$={16}/>
                <PreviewQuantity$ data_path$={QuickTree$.rowPath_$.quantity$} title$="Quantity" width$={10} custom_table_cell$={(use,r)=>view.get(use(r)[0])?.quantity.toFixed(6)}/>
                <PreviewUnit$ data_path$={QuickTree$.rowPath_$.uom$} title$="Unit" width$={6}/>
                <PreviewAmount$ data_path$={QuickTree$.rowPath_$.uom$.factor$} title$="Amount" width$={8} custom_table_cell$={(use,r)=>money(view.get(use(r)[0])?.amount)}/>
                <PreviewSource$ data_path$={QuickTree$.rowPath_$.sku$.code$} title$="Source" width$={16} custom_table_cell$={(use,r)=>view.get(use(r)[0])?.source}/>
            </QuickTree$>
            </SideBySide$>
            <ConversionMessage$/>
            <MassButtons$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
            <Weigh$ command$={formCommand$("Calculate weights", weigh)}/><CopyWeight$ command$={formCommand$("Copy total weight", async()=>{const total=[...f.ingredients$].reduce((a,r)=>a+r.yield_weight$,0);await preview(f,"Copy output mass?",[f.input_weight$+" → "+total+" kg"],()=>{f.input_weight$=Number(total.toFixed(3));f.modified$=true})})}/><ShowBranch$ command$={formCommand$("Show in estimate", ()=>{const i=[...f.ingredients$].findIndex(r=>r===Ingredients$.current_data$); if(i<0)return;Pages$.current_page$=EstimatePage$;const row=[...f.breakdown$][0]?.children.find((r,j)=>j===i);if(row)Breakdown$.current_row$=row})}/>
            </MassButtons$>
            </CompositionPage$>
            <EstimatePage$ title$="Estimate" vertical_stretch$ horizontal_stretch$ >
            <Parameters$ behavior$={ui_enum_usual_group_behavior.collapsible$} title$="Estimate parameters" collapsed$={short}>
            <Context1$ group$={pairAxis} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ >
            <AsOf$ data_path$={p.as_of$}/>
            <Place$ data_path$={p.place$}/>
            <Store$ data_path$={p.store$}/>
            </Context1$>
            <Context2$ group$={pairAxis} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$ >
            <Volume$ data_path$={p.volume$}/>
            <SourceRow$ data_path$={p.source_row$}/>
            <GrossBasis$ data_path$={p.gross_basis$}/>
            </Context2$>
            </Parameters$>
            <Breakdown$ data_path$={p.breakdown$} read_only$ initial_tree_view_level$={5} height_in_table_rows$={4} vertical_stretch$={!short}>
            <NodeSku$ data_path$={Breakdown$.rowPath_$.sku$} title$="SKU"/>
            <NodeQuantity$ data_path$={Breakdown$.rowPath_$.quantity$} custom_table_cell$={(use,row)=><>{view.get(use(row)[0])?.quantity.toFixed(6)}</>} title$="Gross"/>
            <NodeUom$ data_path$={Breakdown$.rowPath_$.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:Breakdown$.rowPath_$.sku$,change_mode$:"DontChange"}]} title$="Unit"/>
            <NodeCost$ data_path$={Breakdown$.rowPath_$.uom$.factor$} read_only$ title$="Estimate" custom_table_cell$={(use,row)=><>{money(view.get(use(row)[0])?.amount)}</>}/>
            </Breakdown$>
            <Totals$/>
            <Issues$/>
            {!small&&<SourceDetail$/>}
            <Pricing$ group$={typeof window!=="undefined"&&window.matchMedia?.("(max-width: 1350px)")?.matches?ui_enum_child_form_items_group.vertical$:pairAxis} horizontal_stretch$>
            <SourceInfo$ horizontal_stretch$={small} behavior$={small?ui_enum_usual_group_behavior.collapsible$:ui_enum_usual_group_behavior.usual$} title$="Source details" collapsed$={small}>
            {small&&<SourceDetail$/>}
            <SourceButtons$ group$={pairAxis}>
            <OpenSource$ command$={formCommand$("Open source", async()=>{const doc=selected()?.document;if(doc)await openReferenceObject$(f,doc.ref$.ref_guid_$)})}/><ClearChoice$ command$={formCommand$("Remove price", ()=>choose(undefined))}/><Remember$ command$={formCommand$("Remember estimate", ()=>{baseline=current;baselineLabel=(current?.source??"")+" · "+f.as_of$.toISOString();Comparison$.title$="Comparison point saved."})}/>
            </SourceButtons$>
            </SourceInfo$>
            <Sale$ behavior$={small?ui_enum_usual_group_behavior.collapsible$:ui_enum_usual_group_behavior.usual$} title$="Sale price and markup" collapsed$={small} group$={pairAxis} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
                <SalePrice$ width$={12} data_path$={p.sale_price$}/><MarkupModel$ width$={10} data_path$={p.markup_model$}/>
            </Sale$>
            </Pricing$>
            <Sources$ horizontal_stretch$ vertical_stretch$={false}>
                <PricesPage$ title$="Purchase">
                <Source1$ group$={pairAxis} horizontal_stretch$>
                    <ReceiptPair$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$>
                        <Purchase$ data_path$={p.purchase$}/><SetPurchase$ vertical_align_in_group$={ui_enum_item_vertical_align.bottom$} command$={formCommand$("Use Receipt", ()=>selectSource(f.purchase$))}/>
                    </ReceiptPair$>
                    <PricePair$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$>
                        <PriceList$ data_path$={p.price_list$}/><SetPriceList$ vertical_align_in_group$={ui_enum_item_vertical_align.bottom$} command$={formCommand$("Use Price list", ()=>selectSource(f.price_list$))}/>
                    </PricePair$>
                </Source1$>
                </PricesPage$>
                <ProductionPage$ title$="Production">
                <Source2$ group$={pairAxis} horizontal_stretch$>
                    <PrepPair$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$>
                        <Preparation$ data_path$={p.preparation$}/><SetPreparation$ vertical_align_in_group$={ui_enum_item_vertical_align.bottom$} command$={formCommand$("Use Preparation", ()=>selectSource(f.preparation$))}/>
                    </PrepPair$>
                    <RecipePair$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$>
                        <SourceRecipe$ data_path$={p.source_recipe$}/><SetSourceRecipe$ vertical_align_in_group$={ui_enum_item_vertical_align.bottom$} command$={formCommand$("Use Recipe", ()=>selectSource(f.source_recipe$))}/>
                    </RecipePair$>
                </Source2$>
                </ProductionPage$>
                <ManualPage$ title$="Manual">
                <Source3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$>
                    <Manual$ data_path$={p.manual$}/><SetManual$ vertical_align_in_group$={ui_enum_item_vertical_align.bottom$} command$={formCommand$("Use Manual", ()=>choose({manual:f.manual$}))}/>
                </Source3$>
                </ManualPage$>
            </Sources$>
            </EstimatePage$>
            <ComparePage$ title$="Comparison" vertical_stretch$ horizontal_stretch$ >
            <OtherVersion$ data_path$={p.other_version$}/><CompareActions$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
            <Compare$ command$={formCommand$("Compare with saved point", ()=>compare(false))}/><Other$ command$={formCommand$("Compare version", ()=>compare(true))}/>
            </CompareActions$><Comparison$/><Materials$/>
            </ComparePage$>
            <TechnologyPage$ title$="Technology" vertical_stretch$ horizontal_stretch$ >
            <Method$ data_path$={p.method$}/>
            </TechnologyPage$>
            <RecipeRelatedPage$ title$="Versions" vertical_stretch$ horizontal_stretch$ >

            <CompareSelected$ command$={formCommand$("Compare selected version",async()=>{
                const key=RecipeRelated$.current_key_$()
                if(typeof key!=="string")throw Error("Select a version.")
                f.other_version$=rest_recipe.getRef$(key)
                await compare(true)
                Pages$.current_page$=ComparePage$
            })}/>
            <RecipeRelated$ automatic_object_commands$={false} read_only$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$>
            <RecipeRelatedBar$ command_source$={RecipeRelated$} auto_fill$={false}><RecipeRelatedOpen$ command$={formCommand$("Open", ()=>RecipeRelated$.open_current_row_$())}/></RecipeRelatedBar$>
            </RecipeRelated$>
            </RecipeRelatedPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <PrintEnterprise$ data_path$={p.print_enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                    <Department$ data_path$={p.department$} horizontal_stretch$ auto_max_width$={false}/>
                    <PrintOrganization$ data_path$={p.print_organization$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <PrintWarehouse$ data_path$={p.print_warehouse$} horizontal_stretch$ auto_max_width$={false}/>
                    <Estimator$ data_path$={p.estimator$} horizontal_stretch$ auto_max_width$={false}/>
                    <Supervisor$ data_path$={p.supervisor$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail2$>
                <Detail3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <PrintDate$ data_path$={p.print_date$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail3$>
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
        <Extra1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} child_items_width$={ui_enum_child_form_items_width.equal$} representation$={ui_enum_usual_group_representation.normal_separation$} horizontal_stretch$>
            <Author$ on_change$={applyAuthor} data_path$={p.author$} horizontal_stretch$/>
            <Editor$ data_path$={p.editor$} horizontal_stretch$/>
        </Extra1$>
        <Extra2$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <Comment$ data_path$={p.comment$} horizontal_stretch$ auto_max_width$={false}/>
        </Extra2$>
    </Form$>
}
