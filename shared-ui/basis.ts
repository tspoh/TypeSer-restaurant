import {activeEntities,entityProblem} from "./entities"
import {rest_document_movements} from "../forms/rest_document_movements"
import {rest_series_path} from "../forms/rest_series_path"
import {referenceWindow$} from "src/platform/ui/form/reference-tools"
import {doQueryBox$} from "src/platform/ui/form/system-forms"
import {ui_enum_dialog_return_code as answer,ui_enum_question_dialog_mode as buttons} from "src/platform/ui/model/ui-enums"
import {attr_table_wrapper as RuntimeAttrTable} from "src/platform/metadata/tree-wrappers"
import type {CommandContext$,CommandParameter$,value_list_item_any} from "src/platform/metadata/metadata"
import {confirmObjectAction$,persistentEditorParameters$} from "src/platform/ui/form/standard-object-actions"
import {sameRef$,isEmptyRef$,type Ref} from "typeser/ref"
import type * as m from "../md"
import {available,compatible,makeReader,money} from "./cost"
import {assigned,ingredientsFor} from "./stock"
import {postingTools,type Scope,type BanquetNeed,type PostingUse} from "./posting"

type Source=m.rest_receipt|m.rest_service_receipt|m.rest_sale|m.rest_shift|m.rest_inventory|m.rest_banquet|
    m.rest_payroll|m.rest_dividends|m.rest_customer_return|m.rest_supplier_return|m.rest_transaction_template|
    m.rest_cash_in|m.rest_cash_out|m.rest_timesheet|m.rest_recipe|m.rest_output|m.rest_preparation
type Target=typeof m.rest_cash_in|typeof m.rest_cash_out|typeof m.rest_sale|typeof m.rest_write_off|typeof m.rest_surplus|
    typeof m.rest_transfer|typeof m.rest_customer_return|typeof m.rest_supplier_return|typeof m.rest_output|
    typeof m.rest_recipe|typeof m.rest_preparation|typeof m.rest_payroll|typeof m.rest_service_receipt
type Owner=CommandContext$["form$"]
function round(value:number){return Number(value.toFixed(2))}
function guid(){return crypto.randomUUID()}
type Domain=Pick<typeof import("../md"),"rest_vat_rate"|"rest_accrual_type"|"rest_allocation"|"rest_banquet"|"rest_banquet_status"|"rest_cash_in"|"rest_cash_in_basis"|"rest_cash_location_ref"|"rest_cash_out"|"rest_cash_out_basis"|"rest_currency"|"rest_customer_return"|"rest_department"|"rest_disassembly"|"rest_dividends"|"rest_expense_operation"|"rest_income_operation"|"rest_incoming_settlement"|"rest_inventory"|"rest_lookup"|"rest_opening"|"rest_organization"|"rest_outgoing_settlement"|"rest_output"|"rest_partner"|"rest_payroll"|"rest_payroll_basis_type"|"rest_person"|"rest_position"|"rest_preparation"|"rest_receipt"|"rest_recipe"|"rest_sale"|"rest_sale_operation"|"rest_series"|"rest_service_receipt"|"rest_shift"|"rest_sku"|"rest_sku_type"|"rest_stock_document"|"rest_stock_section"|"rest_supplier_return"|"rest_surplus"|"rest_till"|"rest_timesheet"|"rest_transaction_template"|"rest_transfer"|"rest_uom"|"rest_cash_flow_item"|"rest_income_item"|"rest_expense_item"|"rest_settlement_item"|"rest_sku_category"|"rest_write_off">&{trigger:Pick<typeof import("../md").trigger,"rest_lookup$">}
async function chooseWarehouse(owner:Owner,options:Pick<BanquetNeed,"warehouse"|"title">[]){
    const choices=new RuntimeAttrTable<value_list_item_any>([
        ...options.map(x=>({presentation$:x.title,value$:x.warehouse})),
        {presentation$:"Cancel",value$:answer.cancel$}
    ])
    const selected=await doQueryBox$("Select one warehouse for this write-off.",choices,0,answer.cancel$,"Banquet ingredients",undefined,{owner$:owner})
    return options.find(x=>x.warehouse===selected)?.warehouse
}

export function shiftSingleDepartment(s:{
    lines$:{iterate():Iterable<{component_of$:string,department$:m.rest_shift$lines["department$"]}>},
    operations$:{iterate():Iterable<{department$:m.rest_shift$lines["department$"],lines$:{iterate():Iterable<{component_of$:string,department$:m.rest_shift$lines["department$"]}>}}>},
}){
    const deps:m.rest_shift$lines["department$"][]=[]
    let hasEmpty=false
    const add=(dep:m.rest_shift$lines["department$"]|undefined)=>{
        if(!dep||isEmptyRef$(dep)){hasEmpty=true;return}
        if(!deps.some(d=>sameRef$(d,dep)))deps.push(dep)
    }
    for(const r of s.lines$.iterate())if(!assigned(r.component_of$))add(r.department$)
    for(const op of s.operations$.iterate())for(const r of op.lines$.iterate())if(!assigned(r.component_of$))add(isEmptyRef$(r.department$)?op.department$:r.department$)
    return !hasEmpty&&deps.length===1?deps[0]:undefined
}

export function commandTools(m:Domain,readPosting=postingTools(m).readPosting,readerFactory=makeReader,pick=chooseWarehouse){
    function origin(line:string,s:m.rest_receipt,lot:m.rest_allocation,key:string,qty:number){
        return {section$:m.rest_stock_section.goods$.ref$,line_key$:key,quantity$:qty,series$:lot.series$,warehouse$:s.warehouse$,uom$:lot.uom$,
            source_document$:m.rest_stock_document.adjust_value$(s.ref$),source_section$:lot.section$,source_line$:line,source_series$:lot.series$}
    }
    async function claimed(sku:m.rest_sale$goods["stock_sku$"],unit:m.rest_sale$goods["uom$"],
        claims:{unit:string,qty:number}[],reader:ReturnType<typeof makeReader>){
        if(!claims.length)return 0
        const factor=compatible(sku,await reader.unit(unit))
        let used=0
        for(const c of claims){
            if(!c.unit||c.unit===unit.ref_guid_$)used+=c.qty
            else used+=c.qty*compatible(sku,await reader.unit(m.rest_uom.getRef$(c.unit)))/factor
        }
        return Number(used.toFixed(6))
    }
    function returnReceipt(s:m.rest_receipt,t:m.rest_supplier_return){
        t.warehouse$=s.warehouse$
        t.partner_input$=s.partner_input$;t.includes_vat$=s.includes_vat$;t.apply_vat$=s.apply_vat$
        for(const line of s.goods$.iterate()){
            const r=t.goods$.addLast()
            r.receipt$=m.rest_receipt.getRef$(s.ref$.ref_guid_$)
            r.line_key$=guid();r.stock_sku$=line.stock_sku$;r.partner_sku$=line.partner_sku$
            r.quantity$=line.quantity$;r.uom$=line.uom$;r.book_quantity$=line.book_quantity$
            r.gross_price$=line.gross_price$;r.net_price$=line.net_price$;r.vat_rate$=line.vat_rate$
            r.gross_total$=line.gross_total$;r.net_total$=line.net_total$;r.vat$=line.vat$
            t.total$=round(t.total$+r.gross_total$)
            for(const a of s.allocations$)if(a.line_key$===line.line_key$)
                Object.assign(t.allocations$.addLast(),origin(line.line_key$,s,a,r.line_key$,a.quantity$))
        }
    }
    async function fromReceipt(s:m.rest_receipt,t:m.rest_transfer|m.rest_write_off,scope:Scope){
        const lines=[...s.goods$].filter(l=>!l.immediate_write_off$)
        const items=lines.map(l=>l.stock_sku$.ref_guid_$)
        const query={...scope,items,warehouse:s.warehouse$.ref_guid_$}
        const [stock,lots]=await Promise.all([readPosting("stock",query),readPosting("lots",{...query,basis:undefined})])
        const reader=readerFactory()
        if(t instanceof m.rest_transfer)t.source_warehouse$=s.warehouse$
        else t.warehouse$=s.warehouse$
        t.receipt$=m.rest_receipt.getRef$(s.ref$.ref_guid_$)
        for(const line of lines){
            const sku=line.stock_sku$,key=guid()
            const factor=compatible(sku,await reader.unit(line.uom$))
            const balance=stock.find(b=>b.sku===sku.ref_guid_$)
            if(!balance||balance.qty<=0)continue
            const limit=Math.min(balance.qty,line.book_quantity$*factor)
            if(limit<=0)continue
            let q=0
            const parts=[...s.allocations$].filter(a=>a.line_key$===line.line_key$)
            for(const lot of parts){
                const match=lots.find(b=>b.series===lot.series$.ref_guid_$&&(!b.doc||b.doc===scope.basis&&b.line===line.line_key$))
                if(!match)continue
                const unit=compatible(sku,await reader.unit(lot.uom$))
                const take=Math.min(limit-q,lot.quantity$*unit,match.qty)
                if(take<=0)continue
                Object.assign(t.allocations$.addLast(),origin(line.line_key$,s,lot,key,take/unit))
                match.qty-=take;q+=take
            }
            if(!parts.length)q=limit
            if(q<=0)continue
            balance.qty-=q
            const r=t.goods$.addLast()
            r.line_key$=key;r.sku$=sku;r.uom$=m.rest_uom.getRef$(balance.unit);r.quantity$=q
        }
        if(!t.goods$.length)throw Error("No available stock from this receipt.")
    }
    function returnSale(s:m.rest_sale,t:m.rest_customer_return){
        t.sale$=m.rest_sale.getRef$(s.ref$.ref_guid_$);t.warehouse$=s.warehouse$;t.includes_vat$=s.includes_vat$
        for(const line of s.goods$.iterate()){
            const r=t.goods$.addLast()
            r.line_key$=guid();r.stock_sku$=line.stock_sku$;r.partner_sku$=line.partner_sku$
            r.quantity$=line.quantity$;r.uom$=line.uom$;r.vat_rate$=line.vat_rate$
            r.gross_price$=line.gross_price$;r.net_price$=line.net_price$
            r.gross_total$=line.gross_total$;r.net_total$=line.net_total$;r.vat$=line.vat$
            t.total$=round(t.total$+r.gross_total$)
        }
    }
    async function outputRows(s:m.rest_shift|m.rest_sale,scope:Scope,usage?:PostingUse[]){
        const used=usage??await readPosting("used",scope)
        const rows=s instanceof m.rest_sale?[...s.goods$.iterate()]:[...s.lines$.iterate(),...[...s.operations$].flatMap(op=>[...op.lines$.iterate()])]
        const list=[]
        const reader=readerFactory()
        const remaining=new Map<string,number>()
        const recipes=await readPosting("recipe",{...scope,items:rows.map(r=>("stock_sku$" in r?r.stock_sku$:r.sku$).ref_guid_$)})
        for(const r of rows){
            if(assigned(r.component_of$))continue
            const sku="stock_sku$" in r?r.stock_sku$:r.sku$
            const type=(await reader.product(sku)).sku_type$
            if(sameRef$(type,m.rest_sku_type.service$.ref$))continue
            const id=sku.ref_guid_$
            const factor=compatible(sku,await reader.unit(r.uom$))
            const consumed=remaining.get(id)??await claimed(sku,r.uom$,used.filter(x=>x.key===id&&!x.loss),reader)*factor
            remaining.set(id,Math.max(0,consumed-r.quantity$*factor))
            const q=Number((r.quantity$-consumed/factor).toFixed(6))
            if(q<=0)continue
            const recipe=sameRef$(type,m.rest_sku_type.bundle$.ref$)&&recipes.find(x=>x.sku===sku.ref_guid_$)
            list.push({sku$:sku,quantity$:q,uom$:r.uom$,line_key$:guid(),...(recipe?{recipe$:m.rest_recipe.getRef$(recipe.recipe)}:{})})
        }
        if(!list.length)throw Error("No outstanding production for this source.")
        return list
    }

    async function cash(s:Source,t:m.rest_cash_in|m.rest_cash_out,p:Scope){
        if(s instanceof m.rest_transaction_template){
            if(s.is_group$)throw Error("Select a template, not a folder.")
            if(!s.operation$)throw Error("Choose the template operation.")
            if(t instanceof m.rest_cash_in&&s.operation$.metadata_$.code$===m.rest_income_operation.code$)t.operation$=m.rest_income_operation.getRef$(s.operation$.ref_guid_$)
            else if(t instanceof m.rest_cash_out&&s.operation$.metadata_$.code$===m.rest_expense_operation.code$)t.operation$=m.rest_expense_operation.getRef$(s.operation$.ref_guid_$)
            else throw Error("This template is for the opposite payment direction.")
            t.cash_location$=s.cash_location$;t.cash_item$=s.cash_item$;t.total$=s.amount$;t.person$=s.person$
            t.cash$=s.cash_location$?.metadata_$.code$===m.rest_till.code$;t.offset_location$=s.offset_location$;t.offset_organization$=s.offset_organization$
            return
        }
        if(s instanceof m.rest_cash_in||s instanceof m.rest_cash_out){
            const transfer=sameRef$(s.operation$,m.rest_income_operation.transfer$.ref$)||sameRef$(s.operation$,m.rest_expense_operation.transfer$.ref$)
            t.total$=s.total$;t.person$=s.person$;t.cash_item$=s.cash_item$;t.exchange_rate$=s.exchange_rate$
            t.cash_location$=transfer?s.offset_location$:s.cash_location$;t.cash$=transfer?s.offset_cash$:s.cash$
            if(transfer){
                t.offset_location$=s.cash_location$;t.offset_cash$=s.cash$;t.offset_organization$=s.organization$;t.organization$=s.offset_organization$
            }
            if(s instanceof m.rest_cash_in&&t instanceof m.rest_cash_out){
                if(transfer){t.transfer_from$=m.rest_cash_in.getRef$(s.ref$.ref_guid_$);t.operation$=m.rest_expense_operation.getRef$(m.rest_expense_operation.transfer$.ref$.ref_guid_$)}
                else if(sameRef$(s.operation$,m.rest_income_operation.customer_receipt$.ref$))t.operation$=m.rest_expense_operation.getRef$(m.rest_expense_operation.customer_refund$.ref$.ref_guid_$)
                else if(sameRef$(s.operation$,m.rest_income_operation.supplier_refund$.ref$))t.operation$=m.rest_expense_operation.getRef$(m.rest_expense_operation.pay_supplier$.ref$.ref_guid_$)
                else if(sameRef$(s.operation$,m.rest_income_operation.advance_refund$.ref$))t.operation$=m.rest_expense_operation.getRef$(m.rest_expense_operation.advance$.ref$.ref_guid_$)
                else throw Error("No matching expense operation.")
            }
            if(s instanceof m.rest_cash_out&&t instanceof m.rest_cash_in){
                if(transfer){t.transfer_from$=m.rest_cash_out.getRef$(s.ref$.ref_guid_$);t.operation$=m.rest_income_operation.getRef$(m.rest_income_operation.transfer$.ref$.ref_guid_$)}
                else if(sameRef$(s.operation$,m.rest_expense_operation.pay_supplier$.ref$))t.operation$=m.rest_income_operation.getRef$(m.rest_income_operation.supplier_refund$.ref$.ref_guid_$)
                else if(sameRef$(s.operation$,m.rest_expense_operation.customer_refund$.ref$))t.operation$=m.rest_income_operation.getRef$(m.rest_income_operation.customer_receipt$.ref$.ref_guid_$)
                else if(sameRef$(s.operation$,m.rest_expense_operation.advance$.ref$))t.operation$=m.rest_income_operation.getRef$(m.rest_income_operation.advance_refund$.ref$.ref_guid_$)
                else throw Error("No matching income operation.")
            }
            return
        }
        if(s instanceof m.rest_payroll&&t instanceof m.rest_cash_out){
            t.basis$=m.rest_cash_out_basis.adjust_value$(s.ref$);t.operation$=m.rest_expense_operation.getRef$(m.rest_expense_operation.payroll$.ref$.ref_guid_$)
            for(const x of await readPosting("wages",p)){
                const r=t.payroll$.addLast()
                r.employee$=m.rest_person.getRef$(x.employee);r.department$=m.rest_department.getRef$(x.department)
                r.accrual_period$=new Date(x.month+"Z");r.amount$=x.amount;t.total$+=r.amount$
            }
        }else if(s instanceof m.rest_shift&&t instanceof m.rest_cash_in){
            if(!s.accepted$)throw Error("Accept the shift first.")
            t.cash_location$=m.rest_cash_location_ref.adjust_value$(s.till$);t.cash$=true
            t.operation$=m.rest_income_operation.getRef$(m.rest_income_operation.other$.ref$.ref_guid_$);t.basis$=m.rest_cash_in_basis.adjust_value$(s.ref$)
            const till=await readerFactory().till(s.till$)
            if(!sameRef$(till.owner$,s.enterprise$)||!sameRef$(till.organization$,s.organization$))throw Error("Check the shift till and legal entity.")
            t.currency$=till.currency$
            const [rate]=await readPosting("rate",{...p,items:[t.currency$.ref_guid_$]})
            if(!rate)throw Error("No exchange rate at this date.")
            t.exchange_rate$=Number((rate.rate/rate.multiplier).toFixed(4))
            t.total$=s.cash_received$-(await readPosting("paid",p)).reduce((n,x)=>n+x.amount,0)
            if(t.total$>0)t.other_income$.addLast().amount$=t.total$
        }else{
            const debt=await readPosting("debt",p)
            const sources=new Map<string,{ref:Source["ref$"]|Ref<m.rest_sale>|Ref<m.rest_receipt>,limit:number}>()
            if(s instanceof m.rest_customer_return)sources.set(s.sale$.ref_guid_$,{ref:s.sale$,limit:s.total$})
            else if(s instanceof m.rest_supplier_return)for(const row of s.goods$){
                const key=row.receipt$.ref_guid_$
                sources.set(key,{ref:row.receipt$,limit:round((sources.get(key)?.limit??0)+row.gross_total$)})
            }else sources.set(s.ref$.ref_guid_$,{ref:s.ref$,limit:"total$" in s?s.total$:Infinity})
            const due=[]
            const role=s instanceof m.rest_sale||s instanceof m.rest_customer_return?"customer$":s instanceof m.rest_dividends?"founder$":"supplier$"
            for(const x of debt){
                const pooled=!x.basis||x.basis.startsWith("00000000-0000-0000-0000-00000000")
                if((x.kind&&x.kind!==role)||(t instanceof m.rest_cash_in?x.amount>=0:x.amount<=0))continue
                if("organization$" in s&&!isEmptyRef$(s.organization$)&&x.organization!==s.organization$.ref_guid_$)continue
                if("currency$" in s&&!isEmptyRef$(s.currency$)&&x.currency!==s.currency$.ref_guid_$)continue
                let left=Math.min(Math.abs(x.amount),x.limit??Infinity)
                for(const [id,source] of sources){
                    if(!pooled&&id!==x.basis)continue
                    const amount=Math.min(source.limit,left)
                    if(!(amount>0))continue
                    due.push({...x,amount,origin:source.ref,pooled})
                    source.limit=round(source.limit-amount);left=round(left-amount)
                }
            }
            if(new Set(due.map(x=>x.partner)).size>1)throw Error("Select one partner before allocating payment.")
            const rates=await readPosting("rate",{...p,items:due.map(x=>x.currency)})
            if(due.some(x=>x.pooled))t.comment$="Pooled balance. Confirm allocation to this document before posting."
            for(const x of due){
                const rate=rates.find(r=>r.currency===x.currency)
                if(!rate)throw Error("No exchange rate at this date.")
                t.exchange_rate$=Number((rate.rate/rate.multiplier).toFixed(4))
                t.partner$=m.rest_partner.getRef$(x.partner);t.currency$=m.rest_currency.getRef$(x.currency);t.organization$=m.rest_organization.getRef$(x.organization)
                if(t instanceof m.rest_cash_in){
                    t.operation$=m.rest_income_operation.getRef$((s instanceof m.rest_sale?m.rest_income_operation.customer_receipt$:m.rest_income_operation.supplier_refund$).ref$.ref_guid_$)
                    t.basis$=m.rest_cash_in_basis.adjust_value$(s.ref$)
                    t.payment_details$.addLast().settlement_document$=m.rest_incoming_settlement.adjust_value$(x.origin)
                }else{
                    t.operation$=m.rest_expense_operation.getRef$((s instanceof m.rest_dividends?m.rest_expense_operation.dividends$:s instanceof m.rest_customer_return?m.rest_expense_operation.customer_refund$:m.rest_expense_operation.pay_supplier$).ref$.ref_guid_$)
                    t.basis$=m.rest_cash_out_basis.adjust_value$(s.ref$)
                    const detail=t.payment_details$.addLast()
                    if(!(s instanceof m.rest_dividends))detail.settlement_document$=m.rest_outgoing_settlement.adjust_value$(x.origin)
                }
                const r=[...t.payment_details$].at(-1)!
                r.multiplier$=rate.multiplier;r.exchange_rate$=rate.rate
                const item=postingTools(m).settlementItem(x.item)
                if(item)r.item$=item
                r.payment_amount$=Math.abs(x.amount)
                t.total$+=r.payment_amount$
            }
        }
        if(t.total$<=0)throw Error("No open amount for this document.")
    }
    type Output=m.rest_output$outputs|m.rest_preparation$outputs
    function copyRecipe(t:m.rest_recipe,row:Output){
        if(!isEmptyRef$(row.recipe$))throw Error("This output already has a recipe.")
        if(isEmptyRef$(row.sku$)||isEmptyRef$(row.uom$)||row.quantity$<=0)throw Error("Enter the SKU, unit and output quantity first.")
        t.sku$=row.sku$;t.uom$=row.uom$;t.input_norm$=row.quantity$
        for(const x of row.inputs$)Object.assign(t.ingredients$.addLast(),{sku$:x.part$.sku$,uom$:x.part$.uom$,quantity$:x.part$.quantity$})
    }
    async function recipeForRow(owner:Owner,current:()=>Output|undefined){
        const row=current()
        if(!row)throw Error("Select one output.")
        const t=m.rest_recipe.create_new_$()
        copyRecipe(t,row)
        await readPosting("authorize",{date:new Date(),target:m.rest_recipe.code$})
        if(owner.lifetime_signal_$.aborted||current()!==row)return
        const params=persistentEditorParameters$(t,owner)
        let saved=false
        await m.rest_recipe.main_object_form$.open_$({...params,before_accept$:async(value,form,options)=>{
            if(!sameRef$(row.sku$,t.sku$)||!sameRef$(row.uom$,t.uom$)||t.disassembly$)throw Error("Keep the output SKU, unit and production method.")
            const result=await params.before_accept$(value,form,options)
            saved=true
            return result
        }})
        if(!saved||owner.lifetime_signal_$.aborted||current()!==row||!isEmptyRef$(row.recipe$))return
        row.recipe$=m.rest_recipe.getRef$(t.ref$.ref_guid_$)
        owner.modified$=true
    }
    // Expand sets only. A stocked product (even one made from a recipe) is itself the input.
    type Input=Pick<m.rest_output$outputs,"sku$"|"uom$"|"quantity$">
    async function outputInputs(row:Input & Partial<Pick<m.rest_output$outputs,"recipe$">>,scope:Scope,reader=readerFactory(),parents:string[]=[]):Promise<Input[]>{
        const sku=row.sku$,type=(await reader.product(sku)).sku_type$
        if(sameRef$(type,m.rest_sku_type.service$.ref$))return []
        if(!sameRef$(type,m.rest_sku_type.bundle$.ref$)){
            return [{sku$:sku,uom$:row.uom$,quantity$:row.quantity$}]
        }
        if(parents.includes(sku.ref_guid_$))throw Error("Recipe cycle.")
        let recipe=row.recipe$
        if(!recipe||isEmptyRef$(recipe)){
            const link=(await readPosting("recipe",{...scope,items:[sku.ref_guid_$]})).find(x=>x.sku===sku.ref_guid_$)
            if(!link)throw Error("No active recipe for set "+sku+".")
            recipe=m.rest_recipe.getRef$(link.recipe)
        }
        const inputs:Input[]=[]
        const path=[...parents,sku.ref_guid_$]
        for(const part of await ingredientsFor(recipe,row,reader)){
            inputs.push(...await outputInputs(part,scope,reader,path))
        }
        return inputs
    }
    async function appendOutputs(t:m.rest_output,src:m.rest_sale|m.rest_shift,p:Scope){
        const reader=readerFactory()
        const used=await readPosting("used",p)
        for(const row of await outputRows(src,p,used)){
            const output=t.outputs$.addLast()
            Object.assign(output,row)
            for(const part of await outputInputs(row,p,reader)){
                const input=output.inputs$.addLast()
                input.line_key$=guid()
                input.warehouse$=t.warehouse$
                Object.assign(input.part$,part)
                if(!sameRef$(part.sku$,row.sku$))continue
                // Preserve a known lot split only when the remaining source quantities are unambiguous.
                const claims=used.filter(x=>x.key===row.sku$.ref_guid_$&&!x.loss)
                if(claims.some(x=>x.output||!x.series))continue
                const originals=(src instanceof m.rest_sale?[...src.goods$.iterate()]:[...src.lines$.iterate(),...[...src.operations$].flatMap(op=>[...op.lines$.iterate()])])
                    .filter(r=>sameRef$("stock_sku$" in r?r.stock_sku$:r.sku$,row.sku$))
                if(originals.length!==1)continue
                const lots=[...src.allocations$].filter(a=>a.line_key$===originals[0].line_key$)
                if(new Set(lots.map(a=>a.series$.ref_guid_$)).size!==lots.length||
                    claims.some(x=>!lots.some(a=>a.series$.ref_guid_$===x.series)))continue
                for(const a of lots){
                    const returned=await claimed(row.sku$,a.uom$,claims.filter(x=>x.series===a.series$.ref_guid_$),reader)
                    const quantity=Number((a.quantity$-returned).toFixed(6))
                    if(quantity<=0)continue
                    Object.assign(t.allocations$.addLast(),{
                        section$:m.rest_stock_section.inputs$.ref$,line_key$:input.line_key$,warehouse$:input.warehouse$,
                        series$:a.series$,uom$:a.uom$,quantity$:quantity,source_document$:a.source_document$,
                        source_section$:a.source_section$,source_line$:a.source_line$,source_series$:a.source_series$
                    })
                }
            }
        }
    }
    async function basedOn(ref:Ref<Source>,type:Target,owner:Owner){
        if(owner.modified$)throw Error("Save your changes before creating a related document.")
        const s=available(await ref.get_object_$())
        if(s instanceof m.rest_cash_out&&type===m.rest_service_receipt&&s.posted$){
            const [linked]=await readPosting("service",{date:s.date$,basis:s.ref$.ref_guid_$})
            if(linked){
                const doc=available(await m.rest_service_receipt.getRef$(linked.id).get_object_$())
                if(!owner.lifetime_signal_$.aborted&&!owner.modified$)await type.main_object_form$.open_$(persistentEditorParameters$(doc,owner))
                return
            }
        }
        const t=await makeDraft(s,type,owner)
        if(!t||owner.lifetime_signal_$.aborted||owner.modified$)return
        await readPosting("authorize",{date:t.date$,target:type.code$,
            basis:s instanceof m.rest_transaction_template?undefined:s.ref$.ref_guid_$,
            enterprise:"enterprise$" in t?t.enterprise$.ref_guid_$:undefined,
            organization:"organization$" in t?t.organization$.ref_guid_$:undefined,
            offset:"offset_organization$" in t?t.offset_organization$.ref_guid_$:undefined})
        if((t instanceof m.rest_cash_in||t instanceof m.rest_cash_out)&&t.comment$.startsWith("Pooled balance.")&&
            !await confirmObjectAction$(owner,t.comment$+"\n"+[...t.payment_details$].map(r=>r.settlement_document$+" · "+r.payment_amount$).join("\n"),"Allocate pooled balance?"))return
        if("organization$" in t)await checkSource(t)
        if(owner.lifetime_signal_$.aborted||owner.modified$)return
        await type.main_object_form$.open_$(persistentEditorParameters$(t,owner))
    }
    async function banquetIngredients(s:m.rest_banquet,owner:Owner){
        const q={date:new Date(),basis:s.ref$.ref_guid_$,enterprise:s.enterprise$.ref_guid_$}
        let needs=await readPosting("banquetNeeds",q)
        if(!needs.length)throw Error("No remaining ingredients for this banquet.")
        const warehouses=new Map(needs.map(row=>[row.warehouse,row]))
        if(warehouses.size>1){
            const selected=await pick(owner,[...warehouses.values()])
            if(!selected||owner.lifetime_signal_$.aborted||owner.modified$)return
            const current=await readPosting("banquetNeeds",q)
            if(current.length&&current[0].version!==needs[0].version)throw Error("The banquet has changed. Reopen the order.")
            needs=current.filter(row=>row.warehouse===selected)
            if(!needs.length)throw Error("No remaining ingredients at this warehouse.")
        }
        const warehouse=[...s.inputs$].find(r=>r.warehouse$.ref_guid_$===needs[0].warehouse)?.warehouse$
        if(!warehouse)throw Error("The banquet has changed. Reopen the order.")
        return {warehouse,needs}
    }
    async function makeDraft(s:Source,type:Target,owner:Owner){
        const ref=s.ref$
        if(s.is_deleted$||("posted$" in s&&!s.posted$))throw Error("Select an active posted source.")
        let ingredients:Awaited<ReturnType<typeof banquetIngredients>>
        if(s instanceof m.rest_banquet){
            if(!sameRef$(s.status$,m.rest_banquet_status.approved$.ref$)&&!sameRef$(s.status$,m.rest_banquet_status.posted$.ref$))throw Error("Approve this banquet first.")
            if(type===m.rest_write_off){
                ingredients=await banquetIngredients(s,owner)
                if(!ingredients)return
            }
        }
        const t=type.create_new_$()
        if("enterprise$" in s&&"enterprise$" in t)t.enterprise$=s.enterprise$
        if("organization$" in s&&"organization$" in t)t.organization$=s.organization$
        if("department$" in s&&"department$" in t)t.department$=s.department$
        if("partner$" in s&&"partner$" in t)t.partner$=s.partner$
        if("currency$" in s&&"currency$" in t)t.currency$=s.currency$
        const p:Scope={date:t.date$,basis:ref.ref_guid_$,enterprise:"enterprise$" in s?s.enterprise$.ref_guid_$:undefined,
            partner:"partner$" in s?s.partner$.ref_guid_$:undefined}
        if(t instanceof m.rest_cash_in||t instanceof m.rest_cash_out)await cash(s,t,p)
        else if(s instanceof m.rest_receipt&&t instanceof m.rest_supplier_return)returnReceipt(s,t)
        else if(s instanceof m.rest_receipt&&(t instanceof m.rest_transfer||t instanceof m.rest_write_off))await fromReceipt(s,t,p)
        else if(s instanceof m.rest_sale&&t instanceof m.rest_customer_return)returnSale(s,t)
        else if((s instanceof m.rest_shift||s instanceof m.rest_sale)&&t instanceof m.rest_output){
            if(s instanceof m.rest_sale)t.sale$=m.rest_sale.getRef$(s.ref$.ref_guid_$)
            else {
                t.shift$=m.rest_shift.getRef$(s.ref$.ref_guid_$)
                const dep=shiftSingleDepartment(s)
                if(dep)t.department$=dep
            }
            t.warehouse$=s.warehouse$
            await appendOutputs(t,s,p)
        }
        else if(s instanceof m.rest_inventory&&(t instanceof m.rest_surplus||t instanceof m.rest_write_off)){
            const used=await readPosting("supplied",p)
            if(!s.separate_acts$)throw Error("This inventory adjusted stock directly.")
            t.inventory$=m.rest_inventory.getRef$(ref.ref_guid_$);t.warehouse$=s.warehouse$
            const differences=new Map<string,{sku$:m.rest_inventory$stock["sku$"],uom$:m.rest_inventory$stock["uom$"],quantity$:number}>()
            for(const l of [...[...s.stock$].filter(l=>!l.children.length),...s.components$]){
                const id=l.sku$.ref_guid_$+"/"+l.uom$.ref_guid_$
                const row=differences.get(id)??{sku$:l.sku$,uom$:l.uom$,quantity$:0}
                row.quantity$+=l.actual_quantity$-l.book_quantity$
                differences.set(id,row)
            }
            for(const x of used){
                const row=differences.get(x.sku+"/"+x.unit)
                if(row)row.quantity$-=x.qty
            }
            for(const row of differences.values()){
                const qty=Number((row.quantity$*(t instanceof m.rest_surplus?1:-1)).toFixed(6))
                if(qty>0)Object.assign(t.goods$.addLast(),{...row,quantity$:qty,line_key$:guid()})
            }
            if(!t.goods$.length)throw Error("No matching differences.")
        }
        else if(s instanceof m.rest_banquet){
            if(t instanceof m.rest_sale){
                t.banquet$=m.rest_banquet.getRef$(ref.ref_guid_$)
                t.operation$=m.rest_sale_operation.getRef$(m.rest_sale_operation.customer_sale$.ref$.ref_guid_$)
                t.includes_vat$=s.includes_vat$;t.apply_vat$=s.apply_vat$
                for(const l of s.goods$){
                    const r=t.goods$.addLast()
                    r.line_key$=guid();r.stock_sku$=l.stock_sku$;r.uom$=l.uom$;r.quantity$=l.quantity$
                    r.gross_price$=l.gross_price$;r.net_price$=l.net_price$;r.gross_total$=l.gross_total$;r.net_total$=l.net_total$
                    r.vat$=l.vat$;r.vat_rate$=l.vat_rate$;t.total$+=r.gross_total$
                }
                const advances=s.payments$.length?await readPosting("banquetAdvance",p):[]
                if(advances.length!==s.payments$.length)throw Error("Check posted banquet payments.")
                t.payable$=round(t.total$-advances.reduce((sum,x)=>sum+x.amount,0))
                if(t.payable$<0)throw Error("Banquet payments exceed the sale amount.")
            }else if(t instanceof m.rest_write_off&&ingredients){
                t.banquet$=m.rest_banquet.getRef$(ref.ref_guid_$)
                t.warehouse$=ingredients.warehouse
                for(const l of ingredients.needs){
                    Object.assign(t.goods$.addLast(),{sku$:m.rest_sku.getRef$(l.sku),uom$:m.rest_uom.getRef$(l.unit),line_key$:guid(),quantity$:l.qty,cost$:l.cost})
                    t.total$=round(t.total$+l.cost)
                }
            }else if(t instanceof m.rest_payroll){
                t.basis$=m.rest_payroll_basis_type.adjust_value$(s.ref$);t.accrual_period$=s.event_date$
                for(const l of s.staff$){
                    const r=t.employees$.addLast()
                    r.person$=l.employee$;r.position$=l.position$
                    // Round hours to two decimal places before multiplying by the rate.
                    const seconds=s.duration$.getUTCHours()*3600+s.duration$.getUTCMinutes()*60+s.duration$.getUTCSeconds()
                    r.quantity$=Math.round((seconds*1000+s.duration$.getUTCMilliseconds())/36000)/100
                    r.accrual_type$=m.rest_accrual_type.getRef$(m.rest_accrual_type.hourly_rate$.ref$.ref_guid_$)
                    r.rate$=l.rate$
                    // Rates, money and percentages all have scale 2. Round the combined amount once.
                    const cents=(v:number)=>BigInt(Math.round(v*100))
                    const value=cents(r.quantity$)*cents(r.rate$)*100n+cents(s.banquet_total$)*cents(l.banquet_percent$)
                    r.amount$=Number((value+(value<0n?-5000n:5000n))/10000n)/100
                    t.total$=round(t.total$+r.amount$)
                }
            }
        }
        else if(s instanceof m.rest_cash_out&&t instanceof m.rest_service_receipt){
            if(!sameRef$(s.operation$,m.rest_expense_operation.pay_supplier$.ref$))throw Error("Choose a supplier payment.")
            if([...s.payment_details$].some(x=>!isEmptyRef$(x.settlement_document$)))throw Error("This payment is already allocated to a document.")
            t.payment$=m.rest_cash_out.getRef$(ref.ref_guid_$)
            for(const x of s.payment_details$){
                const l=t.services$.addLast()
                l.amount$=x.payment_amount$;l.vat$=x.vat$;l.vat_rate$=x.vat_rate$;t.total$+=l.amount$
            }
        }
        else if((s instanceof m.rest_output||s instanceof m.rest_preparation)&&t instanceof m.rest_recipe){
            const candidates=[...s.outputs$.iterate()].filter(x=>isEmptyRef$(x.recipe$))
            if(!candidates.length)throw Error("All outputs already have recipes.")
            let chosen=false
            for(const row of candidates){
                if(candidates.length>1&&!await confirmObjectAction$(owner,row.sku$+" · "+row.quantity$,"Create a recipe for this output?"))continue
                copyRecipe(t,row)
                chosen=true;break
            }
            if(!chosen)return
        }
        else if(s instanceof m.rest_recipe&&t instanceof m.rest_preparation){
            if(s.disassembly$)throw Error("Select a production recipe.")
            const active=await readPosting("recipe",{...p,items:[s.sku$.ref_guid_$]})
            if(!active.some(x=>x.recipe===ref.ref_guid_$))throw Error("This recipe is no longer active.")
            t.enterprise$=s.print_enterprise$;t.organization$=s.print_organization$;t.source_warehouse$=s.print_warehouse$
            const r=t.outputs$.addLast()
            r.sku$=s.sku$;r.uom$=s.uom$;r.recipe$=m.rest_recipe.getRef$(ref.ref_guid_$);r.quantity$=s.input_norm$;r.line_key$=guid()
            for(const part of await ingredientsFor(r.recipe$,r,readerFactory())){
                const l=r.inputs$.addLast()
                l.line_key$=guid();Object.assign(l.part$,part)
            }
        }
        else if(s instanceof m.rest_timesheet&&t instanceof m.rest_payroll){
            t.basis$=m.rest_payroll_basis_type.adjust_value$(s.ref$);t.accrual_period$=s.date$
            const helpers=postingTools(m,undefined,readPosting)
            const rows=await helpers.timesheetLines(t,{...p,department:s.department$.ref_guid_$})
            helpers.appendTimesheet(t,rows)
            if(!t.employees$.length)throw Error("No eligible employees.")
        }
        else throw Error("Incompatible source and destination.")
        return t
    }


    async function checkSource(t:Pick<m.rest_output,"enterprise$"|"organization$">&Partial<Pick<m.rest_cash_in,"offset_organization$">>){
        if(isEmptyRef$(t.enterprise$)&&isEmptyRef$(t.organization$)&&isEmptyRef$(t.offset_organization$))return
        const rows=await activeEntities(m,t.enterprise$)
        const problem=entityProblem(rows,t.organization$)||entityProblem(rows,t.offset_organization$,true)
        if(problem)throw Error("Source document. "+problem)
    }
    async function productionPeriod(f:Owner & Pick<m.rest_output,"organization$"|"date$"|"enterprise$"|"department$"|"warehouse$">,month:boolean){
        if(isEmptyRef$(f.enterprise$))throw Error("Select the enterprise first.")
        const start=new Date(f.date$)
        start.setUTCHours(0,0,0,0)
        if(month)start.setUTCDate(1)
        const snapshot=()=>JSON.stringify([f.date$,f.enterprise$.ref_guid_$,f.organization$.ref_guid_$,f.department$.ref_guid_$,f.warehouse$.ref_guid_$])
        const initial=snapshot()
        const sources=await readPosting("production",{start,date:f.date$,enterprise:f.enterprise$.ref_guid_$,
            department:f.department$.ref_guid_$,warehouse:f.warehouse$.ref_guid_$})
        if(!sources.length)throw Error("No outstanding production in this period.")
        for(const [i,x] of sources.entries()){
            if(f.lifetime_signal_$.aborted||initial!==snapshot())return
            const choice=await doQueryBox$(x.kind+" "+x.code+" · "+x.date.replace("T"," ")+
                "\nOpen a separate output draft? No skips this source. Cancel stops selection.",buttons.yes_no_cancel$,0,
                answer.no$,"Outstanding production "+(i+1)+" / "+sources.length,undefined,{owner$:f})
            if(choice===answer.no$)continue
            if(choice!==answer.yes$||f.lifetime_signal_$.aborted||initial!==snapshot())return
            const src=available(await (x.kind==="sale"?m.rest_sale:m.rest_shift).getRef$(x.id).get_object_$())
            if(!src.posted$||!sameRef$(src.enterprise$,f.enterprise$)||src.date$>f.date$||src.date$<start)throw Error("Source changed. Refresh the period.")
            if(!isEmptyRef$(f.organization$)&&!sameRef$(f.organization$,src.organization$))throw Error("The production source has a different legal entity.")
            await checkSource(src)
            const t=m.rest_output.create_new_$()
            t.date$=new Date(f.date$);t.enterprise$=src.enterprise$;t.warehouse$=src.warehouse$;t.organization$=src.organization$
            if(src instanceof m.rest_sale){t.sale$=m.rest_sale.getRef$(x.id);t.department$=src.department$}
            else {
                t.shift$=m.rest_shift.getRef$(x.id)
                // Assign a single unambiguous shift department; mixed-department shifts stay unallocated until split.
                const dep=shiftSingleDepartment(src)
                if(dep)t.department$=dep
            }
            await appendOutputs(t,src,{date:t.date$,basis:x.id,target:m.rest_output.code$,organization:t.organization$.ref_guid_$,
                enterprise:t.enterprise$.ref_guid_$,department:t.department$.ref_guid_$})
            if(f.lifetime_signal_$.aborted||initial!==snapshot())return
            await m.rest_output.main_object_form$.open_$(persistentEditorParameters$(t,f))
        }
    }
    async function openCostReport(document:CommandParameter$<typeof import("../md").cmd_posted_cost>,owner:CommandContext$["form$"]){
        const rows=await readPosting("cost",{date:new Date(),rec:document.ref_guid_$})
        const report=rows.map(r=>[r.register+" #"+r.rn,r.direction,r.title,r.warehouse,r.series,r.qty+" units",
            r.cost===null?null:money(r.cost),r.line&&"Line "+r.line,r.origin&&"Source "+r.origin,r.sourceLine].filter(Boolean).join(" · "))
        if(!owner.lifetime_signal_$.aborted)await doQueryBox$(report.join("\n")||"No posted movements.",
            buttons.ok$,0,undefined,"Posted cost by register",undefined,{owner$:owner})
    }
    return {openCostReport,basedOn,outputRows,outputInputs,makeDraft,productionPeriod,recipeForRow,copyRecipe}
}

export async function openMovementReport(document:CommandParameter$<typeof m.cmd_document_movements>, owner:CommandContext$["form$"]){
    const options={...referenceWindow$(owner),document}
    await rest_document_movements.open_$(options)
}
export async function openSeriesPath(series:Ref<m.rest_series>, owner:CommandContext$["form$"]){
    const options={...referenceWindow$(owner),series}
    await rest_series_path.open_$(options)
}
