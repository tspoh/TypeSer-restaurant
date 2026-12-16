import {round,vat,writeLine} from "./lines"
import {entityProblem} from "./entities"
import {doQueryBox$} from "src/platform/ui/form/system-forms"
import {ui_enum_question_dialog_mode as buttons,ui_enum_dialog_return_code as answer} from "src/platform/ui/model/ui-enums"
import {callCustomTrigger$} from "src/platform/runtime/custom-trigger-runtime"
import {operationResponseError$} from "src/platform/runtime/operation-messages"
import {confirmObjectAction$} from "src/platform/ui/form/standard-object-actions"
import {isEmptyRef$,sameRef$} from "typeser/ref"
import type * as md from "../md"
import {assigned,type StockLine} from "./stock"
import {compatible,makeReader,money} from "./cost"

type Id={ref_guid_$:string}
type Position={
    date$:Date, enterprise$?:Id, department$?:Id, warehouse$?:Id, partner$?:Id,
    organization$?:md.rest_receipt["organization$"], offset_organization$?:md.rest_cash_in["offset_organization$"],
    parameters$:{main$:{ref$:Id & {metadata_$:{code$:number}}}}, modified$:boolean,lifetime_signal_$:AbortSignal
}
type Balance={sku:string,unit:string,title:string,qty:number,cost:number}
type Lot=Omit<Balance,"cost">&{series:string,doc:string|null,line:string|null,section:string|null,expires:string,supplier:string,cost:number|null}
export type BanquetNeed={warehouse:string,title:string,version:string,sku:string,unit:string,qty:number,cost:number}
export type PostingUse={key:string,output?:boolean,loss?:boolean,series?:string,qty:number,unit:string,doc:string}
type Answers={
    author:{id:string}
    entities:{id:string,title:string}
    receiptEntities:{id:string,code:string,organization:string|null,currency:string|null,currencyCode:string|null,returnCurrency:string|null,returnCode:string|null}
    authorize:never
    cashPlan:{id:string,title:string,income:boolean}
    profitPlan:{id:string,title:string,income:boolean}
    supplied:{sku:string,qty:number,unit:string}
    production:{id:string,kind:"sale"|"shift",date:string,code:string}
    cost:{register:string,rn:number,title:string,qty:number,cost:number|null,direction:string,warehouse:string|null,
        series:string|null,line:string|null,origin:string|null,sourceLine:string|null}
    rate:{rate:number,multiplier:number,currency:string}
    stock:Balance
    lots:Lot
    recipe:{sku:string,recipe:string,date:string}
    menu:{sku:string,vat:string,price:number,date:string,source:string}
    supplier:{sku:string,unit:string,net:number,gross:number,source:string}
    debt:{limit?:number|null,kind?:string,partner:string,basis:string,role:string,currency:string,organization:string,item:string,amount:number}
    staffMonth:{employee:string,position:string,schedule:{date:string,hours:number}[]}
    staff:{title?:string,hours?:number,amount?:number,method?:string,employee:string,position:string,department:string,rate:number,salary:number}
    wages:{employee:string,department:string,month:string,amount:number}
    service:{id:string}
    paid:{doc:string,amount:number}
    banquetNeeds:BanquetNeed
    banquetAdvance:{doc:string,amount:number}
    used:PostingUse
}
export type Scope={date:Date,target?:number,organization?:string,offset?:string,rec?:string,enterprise?:string,department?:string,warehouse?:string,partner?:string,currency?:string,basis?:string,items?:string[],start?:Date}
type Domain=Pick<typeof import("../md"),"rest_vat_rate"|"rest_accrual_type"|"rest_allocation"|"rest_customer_return"|"rest_disassembly"|"rest_inventory"|"rest_lookup"|"rest_opening"|"rest_person"|"rest_position"|"rest_preparation"|"rest_receipt"|"rest_sale"|"rest_series"|"rest_sku"|"rest_stock_document"|"rest_stock_section"|"rest_surplus"|"rest_timesheet"|"rest_transfer"|"rest_uom"|"rest_shift"|"rest_supplier_return"|"rest_cash_flow_item"|"rest_income_item"|"rest_expense_item"|"rest_settlement_item"|"rest_sku_category"|"rest_incoming_settlement"|"rest_outgoing_settlement"|"rest_service_receipt">&{trigger:Pick<typeof import("../md").trigger,"rest_lookup$">}
type ReadPosting=<K extends keyof Answers>(action:K,params:Scope)=>Promise<Answers[K][]>
export function postingTools(md:Domain,confirm=confirmObjectAction$,query?:ReadPosting){
    function scope(f:Position,writing=true):Scope {
        const ref=f.parameters$.main$.ref$
        return {date:f.date$,rec:ref.ref_guid_$,target:writing?ref.metadata_$.code$:undefined,
            organization:f.organization$?.ref_guid_$,offset:f.offset_organization$?.ref_guid_$,
            enterprise:f.enterprise$?.ref_guid_$,department:f.department$?.ref_guid_$,
            warehouse:f.warehouse$?.ref_guid_$,partner:f.partner$?.ref_guid_$}
    }
    async function readPosting<K extends keyof Answers>(action:K,params:Scope):Promise<Answers[K][]> {
        if(params.items&&!params.items.length)return []
        if(query)return query(action,params)
        const request$=JSON.stringify({...params,action})
        const reply=await callCustomTrigger$(md.trigger.rest_lookup$,md.rest_lookup.adjust_value$({request$}))
        if(!reply.ok)throw operationResponseError$(reply,"Could not read posted data.")
        const rows:unknown=JSON.parse(reply.data.answer$)
        if(!Array.isArray(rows))throw Error("Invalid posting response.")
        return rows
    }
    type Payroll=Pick<md.rest_payroll,"employees$"|"commissions$"|"total$">
    async function timesheetLines(t:Payroll,params:Scope){
        const available=await readPosting("staff",params)
        return available.flatMap(x=>{
            if(!x.method||x.hours===undefined||x.amount===undefined)throw Error("Incomplete timesheet data.")
            if([...t.employees$].some(e=>e.person$.ref_guid_$===x.employee&&e.position$.ref_guid_$===x.position&&
                e.accrual_type$.ref_guid_$===x.method&&e.rate$===x.rate))return []
            return [{title:x.title??"",person$:md.rest_person.getRef$(x.employee),position$:md.rest_position.getRef$(x.position),
                accrual_type$:md.rest_accrual_type.getRef$(x.method),quantity$:x.hours,rate$:x.rate,amount$:x.amount}]
        })
    }
    function appendTimesheet(t:Payroll,rows:Awaited<ReturnType<typeof timesheetLines>>){
        for(const {title,...values} of rows)Object.assign(t.employees$.addLast(),values)
        t.total$=Number([...t.employees$,...t.commissions$].reduce((n,x)=>n+x.amount$,0).toFixed(2))
    }
    async function addTimesheetLines(f:Position & Pick<md.rest_payroll,"employees$"|"commissions$"|"total$"|"basis$"|"accrual_period$"|"department$"|"enterprise$">){
        const ref=f.basis$
        if(!(ref instanceof md.rest_timesheet))throw Error("Select a timesheet.")
        const apply=guarded(f,()=>[f.basis$?.ref_guid_$,f.accrual_period$,f.total$,
            [...f.employees$].map(e=>[e.person$.ref_guid_$,e.position$.ref_guid_$,e.accrual_type$.ref_guid_$,e.rate$,e.quantity$,e.amount$]),
            [...f.commissions$].map(e=>e.amount$)])
        const sheet=await md.rest_timesheet.getRef$(ref.ref_guid_$).get_object_$()
        if(!sheet||!sheet.posted$||sheet.is_deleted$||!sameRef$(sheet.enterprise$,f.enterprise$)||!sameRef$(sheet.department$,f.department$))
            throw Error("Choose a posted timesheet for this enterprise and department.")
        const empty=f.accrual_period$.getUTCFullYear()<=1
        if(!empty&&sheet.date$.toISOString().slice(0,7)!==f.accrual_period$.toISOString().slice(0,7))
            throw Error("Choose the timesheet month.")
        const rows=await timesheetLines(f,{...scope(f),basis:ref.ref_guid_$})
        await apply("Add timesheet lines?",rows.map(x=>x.title+" · "+x.quantity$+" h × "+x.rate$+" · "+money(x.amount$)),()=>{
            if(empty)f.accrual_period$=sheet.date$
            appendTimesheet(f,rows)
        })
    }
    function guarded(f:Position,snapshot:()=>unknown){
        const fingerprint=()=>JSON.stringify([scope(f),snapshot()])
        const initial=fingerprint()
        return async(title:string,lines:string[],apply:()=>void)=>{
            if(!lines.length)throw Error("No eligible rows at this date.")
            if(f.lifetime_signal_$.aborted||fingerprint()!==initial)return
            const summary=[f.date$.toISOString().slice(0,19).replace("T"," "),...lines].join("\n")
            if(!await confirm(f,summary,title))return
            if(f.lifetime_signal_$.aborted||fingerprint()!==initial)return
            if(f.organization$&&f.enterprise$){
                const entities=await readPosting("entities",{date:f.date$,enterprise:f.enterprise$.ref_guid_$})
                if(f.lifetime_signal_$.aborted||fingerprint()!==initial)return
                const problem=entityProblem(entities,f.organization$)||entityProblem(entities,f.offset_organization$,true)
                if(problem)throw Error(problem)
            }
            apply()
            f.modified$=true
        }
    }
    async function inventory(f:Position & Pick<md.rest_inventory,"stock$"|"components$">,month:boolean){
        const lines=()=>[...f.stock$.iterate(),...f.components$.iterate()]
        const apply=guarded(f,()=>lines().map(l=>[l.line_key$,l.sku$.ref_guid_$,l.book_quantity$,l.actual_quantity$]))
        const present=new Set(lines().map(l=>l.sku$.ref_guid_$))
        const start=new Date(f.date$)
        start.setUTCDate(1)
        start.setUTCHours(0,0,0,0)
        const rows=(await readPosting("stock",{...scope(f),start:month?start:undefined})).filter(r=>!present.has(r.sku))
        const next=rows.map(r=>({sku$:md.rest_sku.getRef$(r.sku),uom$:md.rest_uom.getRef$(r.unit),line_key$:crypto.randomUUID(),book_quantity$:r.qty}))
        await apply("Add shared enterprise stock quantities?",rows.map(r=>r.title+" · "+r.qty+" · "+money(r.cost)),()=>{
            for(const row of next)Object.assign(f.stock$.addLast(),row)
        })
    }
    async function countAction(f:Position & Pick<md.rest_inventory,"stock$"|"components$"|"allocations$">,
        action:"check"|"uncheck"|"reset"|"refresh"){
        const stock=[...f.stock$.iterate()],components=[...f.components$],lots=[...f.allocations$]
        const snapshot=()=>[[...f.stock$.iterate(),...f.components$].map(l=>[l.line_key$,l.sku$.ref_guid_$,l.uom$.ref_guid_$,
            l.book_quantity$,l.actual_quantity$,"reconciled$" in l&&l.reconciled$]),
            [...f.allocations$].map(a=>[a.line_key$,a.series$.ref_guid_$,a.book_quantity$,a.actual_quantity$])]
        const apply=guarded(f,snapshot)
        if(action==="refresh"){
            const rows=[...[...f.stock$].filter(l=>!l.children.length),...components]
            const items=rows.map(l=>l.sku$.ref_guid_$)
            const balance=await readPosting("stock",{...scope(f),items})
            const reader=makeReader()
            const changes:{r:typeof rows[number],qty:number}[]=[]
            for(const r of rows){
                if(isEmptyRef$(r.sku$)||lots.some(a=>a.line_key$===r.line_key$))continue
                if(items.indexOf(r.sku$.ref_guid_$)!==items.lastIndexOf(r.sku$.ref_guid_$))continue
                const unit=compatible(r.sku$,await reader.unit(r.uom$))
                const record=balance.find(b=>b.sku===r.sku$.ref_guid_$)
                if(!record)continue
                const qty=Number((record.qty/unit).toFixed(6))
                if(qty!==r.book_quantity$)changes.push({r,qty})
            }
            await apply("Refresh book quantities? Repeated and allocated items are skipped.",changes.map(({r,qty})=>
                r.sku$+" · "+r.book_quantity$+" → "+qty+" · Counted "+r.actual_quantity$),()=>{
                for(const {r,qty} of changes)r.book_quantity$=qty
            })
        }else if(action==="reset"){
            const rows=[...stock,...components].filter(l=>l.actual_quantity$!==0)
            const allocations=lots.filter(a=>a.actual_quantity$!==0)
            await apply("Clear actual counts and reconciliation marks?",[...rows.map(r=>r.sku$+" · "+r.actual_quantity$+" → 0"),
                ...allocations.map(a=>a.series$+" · "+a.actual_quantity$+" → 0")],()=>{
                for(const r of [...rows,...allocations])r.actual_quantity$=0
                for(const r of stock)r.reconciled$=false
            })
        }else{
            const value=action==="check",rows=stock.filter(l=>l.reconciled$!==value)
            await apply(value?"Mark as reconciled?":"Clear reconciliation marks?",rows.map(r=>r.sku$+" · "+r.actual_quantity$),
                ()=>{for(const r of rows)r.reconciled$=value})
        }
    }
    async function activeStaff(f:Position & Pick<md.rest_timesheet,"days$"|"enterprise$"|"department$">,schedule=false){
        if(isEmptyRef$(f.enterprise$)||isEmptyRef$(f.department$))throw Error("Choose an enterprise and department.")
        const apply=guarded(f,()=>[...f.days$].map(r=>[r.employee$.ref_guid_$,r.position$.ref_guid_$,r.norm$,
            [...r.hours$].map(h=>[h.date$,h.hours$])]))
        const rows=await readPosting("staffMonth",scope(f))
        const changes=rows.flatMap(r=>{
            const current=[...f.days$].find(d=>d.employee$.ref_guid_$===r.employee&&d.position$.ref_guid_$===r.position)
            if(!schedule&&current)return []
            const existing=new Set(current?[...current.hours$].map(h=>h.date$.toISOString().slice(0,10)):[])
            if(schedule&&r.schedule.some(h=>!h.hours||h.hours>24))throw Error("Check shift duration in the staffing plan.")
            const days=schedule?r.schedule.filter(h=>!existing.has(h.date)):[]
            if(schedule&&!days.length)return []
            const norm=schedule?r.schedule.reduce((n,d)=>n+d.hours,0):0
            return [{current,employee:md.rest_person.getRef$(r.employee),position:md.rest_position.getRef$(r.position),days,norm}]
        })
        await apply(schedule?"Add missing scheduled days?":"Add assignments active during the month?",
            changes.map(r=>r.employee+" · "+r.position+(schedule?" · "+r.days.length+" days · "+r.norm+" h planned":"")),()=>{
            for(const r of changes){
                const day=r.current??f.days$.addLast({employee$:r.employee,position$:r.position})
                if(!day.norm$&&r.norm)day.norm$=r.norm
                for(const h of r.days)day.hours$.addLast({date$:new Date(h.date+"T00:00:00Z"),hours$:h.hours})
            }
        })
    }
    const protectedPrices=new WeakSet<object>()
    const manualPrices=new WeakSet<object>()
    function preservePrices(rows:Iterable<{gross_price$:number,net_price$:number}>,existing?:boolean){
        for(const r of rows){
            if(existing===undefined)manualPrices.add(r)
            if(existing!==false||r.gross_price$||r.net_price$)protectedPrices.add(r)
        }
    }
    function menuPrice(prices:Answers["menu"][],sku:string,rate:md.rest_sale$goods["vat_rate$"],applyVat:boolean){
        const exact=prices.find(p=>p.sku===sku&&p.vat===rate.ref_guid_$)
        if(exact||applyVat)return exact
        // A menu without VAT and an exempt product both represent untaxed sales.
        const empty=md.rest_vat_rate.getRef$()
        if(!isEmptyRef$(rate)&&!sameRef$(rate,md.rest_vat_rate.exempt$))return
        const other=isEmptyRef$(rate)?md.rest_vat_rate.exempt$:empty
        return prices.find(p=>p.sku===sku&&p.vat===other.ref_guid_$)
    }
    // Only explicit SKU choices replace a price. Bulk fills still protect stored and manual values.
    const selections=new WeakMap<object,object>()
    function beginSelection(row:md.rest_sale$goods|md.rest_receipt$goods){
        const revision={}
        selections.set(row,revision)
        manualPrices.delete(row)
        protectedPrices.delete(row)
        return ()=>selections.get(row)===revision&&!manualPrices.has(row)
    }
    async function selectedPrice(f:Position & Pick<md.rest_sale,"partner_input$"|"apply_vat$"|"includes_vat$"|"enterprise$"|"partner$">,
                                 r:md.rest_sale$goods|md.rest_receipt$goods,menu:boolean,current:()=>boolean){
        if(!current()||isEmptyRef$(r.stock_sku$)||menu&&"component_of$" in r&&assigned(r.component_of$))return
        const key=()=>menu||!f.partner_input$?r.stock_sku$:r.partner_sku$
        const sku=key()
        if(!sku||isEmptyRef$(sku)||isEmptyRef$(menu?f.enterprise$:f.partner$)||f.date$.getFullYear()<=1)return
        const snapshot=()=>JSON.stringify([scope(f),key()?.ref_guid_$,r.stock_sku$.ref_guid_$,r.uom$.ref_guid_$,
            r.vat_rate$.ref_guid_$,f.apply_vat$,f.includes_vat$,f.partner_input$,r.gross_price$,r.net_price$])
        const before=snapshot(),params={...scope(f),items:[sku.ref_guid_$]}
        const valid=()=>!f.lifetime_signal_$.aborted&&current()&&before===snapshot()
        if(menu){
            const price=menuPrice(await readPosting("menu",params),sku.ref_guid_$,r.vat_rate$,f.apply_vat$)
            if(!valid())return
            const gross=price?.price??0
            writeLine(r,{gross_price$:gross,net_price$:round(gross/(1+(f.apply_vat$?vat(md.rest_vat_rate,r.vat_rate$):0)))})
        }else{
            const price=(await readPosting("supplier",params)).find(p=>p.sku===sku.ref_guid_$&&p.unit===r.uom$.ref_guid_$)
            if(!valid())return
            writeLine(r,{gross_price$:price?.gross??0,net_price$:price?.net??0})
        }
    }
    async function menuPrices(f:Position & Pick<md.rest_sale,"goods$"|"apply_vat$"|"includes_vat$">,current?:()=>md.rest_sale$goods|undefined){
        const lines=()=>[...f.goods$.iterate()].filter(l=>!assigned(l.component_of$)&&!isEmptyRef$(l.stock_sku$))
        const apply=guarded(f,()=>[f.apply_vat$,f.includes_vat$,lines().map(r=>[current?.()===r,protectedPrices.has(r),manualPrices.has(r),
            r.line_key$,r.stock_sku$.ref_guid_$,r.uom$.ref_guid_$,r.vat_rate$.ref_guid_$,r.gross_price$,r.net_price$,r.quantity$,r.discount_amount$])])
        const items=lines().map(r=>r.stock_sku$.ref_guid_$)
        const prices=await readPosting("menu",{...scope(f),items})
        const changes=lines().flatMap(r=>{
            const p=menuPrice(prices,r.stock_sku$.ref_guid_$,r.vat_rate$,f.apply_vat$)
            if(!p||p.price===r.gross_price$||(current?r!==current():protectedPrices.has(r)||r.gross_price$!==0||r.net_price$!==0))return []
            return [{r,p}]
        })
        if(!current&&!changes.length&&lines().length&&lines().every(r=>manualPrices.has(r)))return
        await apply(current?"Replace selected menu price?":"Fill missing menu prices?",changes.map(({r,p})=>r.stock_sku$+" · "+money(r.gross_price$)+" → "+money(p.price)+" · "+p.date.slice(0,10)),()=>{
            for(const {r,p} of changes)writeLine(r,{gross_price$:p.price})
        })
    }
    async function supplierPrices(f:Position & Pick<md.rest_receipt,"goods$"|"partner_input$"|"apply_vat$"|"includes_vat$">,current?:()=>md.rest_receipt$goods|undefined){
        const lines=()=>[...f.goods$.iterate()]
        const apply=guarded(f,()=>[f.partner_input$,f.apply_vat$,f.includes_vat$,lines().map(r=>[current?.()===r,protectedPrices.has(r),manualPrices.has(r),
            r.line_key$,r.partner_sku$?.ref_guid_$,r.stock_sku$.ref_guid_$,r.uom$.ref_guid_$,r.vat_rate$.ref_guid_$,r.gross_price$,r.net_price$,r.quantity$])])
        const key=(r:ReturnType<typeof lines>[number])=>(f.partner_input$?r.partner_sku$:r.stock_sku$)?.ref_guid_$
        const prices=await readPosting("supplier",{...scope(f),items:lines().map(key).filter((id):id is string=>!!id)})
        const changes=lines().flatMap(r=>{
            const p=prices.find(x=>x.sku===key(r)&&x.unit===r.uom$.ref_guid_$)
            if(!p||p.gross===r.gross_price$&&p.net===r.net_price$||(current?r!==current():protectedPrices.has(r)||r.gross_price$||r.net_price$))return []
            return [{r,p}]
        })
        if(!current&&!changes.length&&lines().length&&lines().every(r=>manualPrices.has(r)))return
        await apply(current?"Replace selected supplier prices?":"Fill missing supplier prices?",changes.map(({r,p})=>r.stock_sku$+" · "+money(r.net_price$)+" / "+money(r.gross_price$)+" → "+money(p.net)+" / "+money(p.gross)),()=>{
            for(const {r,p} of changes)writeLine(r,{net_price$:p.net,gross_price$:p.gross})
        })
    }


    function stockOrigin(id:string){
        const types=[md.rest_receipt,md.rest_preparation,md.rest_opening,md.rest_transfer,md.rest_inventory,md.rest_customer_return,md.rest_surplus,md.rest_disassembly]
        const type=types.find(t=>t.code$===parseInt(id.slice(-4),16))
        if(!type)throw Error("Unknown stock origin.")
        return md.rest_stock_document.adjust_value$(type.getRef$(id))
    }
    async function pickLot(f:Position & Pick<md.rest_sale,"allocations$">,current:()=>StockLine|undefined,selected:()=>md.rest_allocation|undefined){
        const l=current(),r=selected()
        if(!l||!r||r.line_key$!==l.row.line_key$)throw Error("Select an allocation on the current line.")
        const allocations=()=>[...f.allocations$]
        const apply=guarded(f,()=>[current()?.row.line_key$,current()?.warehouse.ref_guid_$,current()?.sku.ref_guid_$,current()?.amount,
            selected()===r,allocations().map(a=>[a.line_key$,a.series$.ref_guid_$,a.source_document$?.ref_guid_$,a.source_line$,a.uom$.ref_guid_$,a.quantity$])])
        const reader=makeReader()
        const lots=await readPosting("lots",{...scope(f),warehouse:l.warehouse.ref_guid_$,items:[l.sku.ref_guid_$]})
        const factor=compatible(l.sku,await reader.unit(l.unit))
        let required=l.amount*factor
        for(const a of allocations()){
            if(a===r)continue
            const sameLine=a.line_key$===l.row.line_key$
            const lot=lots.find(x=>x.series===a.series$.ref_guid_$&&(!x.doc||x.doc===a.source_document$?.ref_guid_$&&x.line===a.source_line$))
            if(!sameLine&&!lot)continue
            const q=a.quantity$*compatible(l.sku,await reader.unit(a.uom$))
            if(sameLine)required-=q
            if(lot&&sameRef$(a.warehouse$,l.warehouse))lot.qty-=q
        }
        const choices=lots.filter(x=>x.qty>0&&(isEmptyRef$(r.series$)||x.series===r.series$.ref_guid_$)&&
            (!x.doc||isEmptyRef$(r.source_document$)||x.doc===r.source_document$?.ref_guid_$)&&(!assigned(r.source_line$)||x.line===r.source_line$))
        const describe=(x:Lot)=>[x.title,x.supplier,x.qty+" available",x.expires.slice(0,10),x.doc??"Quantity only",x.line,
            x.cost===null?null:money(x.cost)].filter(Boolean).join(" · ")
        if(!choices.length||required<=0)throw Error("No remaining quantity for this allocation.")
        let lot:Lot|undefined
        if(choices.length===1)lot=choices[0]
        else for(const option of choices){
            const decision=await doQueryBox$(describe(option)+"\nUse this lot? No shows the next lot.",
                buttons.yes_no_cancel$,0,answer.cancel$,"Choose stock",undefined,{owner$:f})
            if(decision===answer.yes$){lot=option;break}
            if(decision!==answer.no$)return
        }
        if(!lot)return
        const origin=lot.doc?stockOrigin(lot.doc):null
        const qty=Number(Math.min(required,lot.qty).toFixed(6))
        await apply("Allocate available stock?",[describe(lot),"Storage units to allocate: "+qty],()=>{
            r.uom$=md.rest_uom.getRef$(lot.unit)
            r.warehouse$=l.warehouse
            r.series$=md.rest_series.getRef$(lot.series)
            r.quantity$=qty
            if(origin&&lot.line&&lot.section){
                r.source_document$=origin
                r.source_section$=md.rest_stock_section.getRef$(lot.section)
                r.source_line$=lot.line
                r.source_series$=r.series$
            }
        })
    }
    async function stockValue(f:Position,lines:StockLine[]){
        const selected=lines.filter(l=>!isEmptyRef$(l.sku)&&!isEmptyRef$(l.warehouse))
        const places=[...new Set(selected.map(l=>l.warehouse.ref_guid_$))]
        const report=await Promise.all(places.map(async warehouse=>{
            const items=selected.filter(l=>l.warehouse.ref_guid_$===warehouse).map(l=>l.sku.ref_guid_$)
            const rows=await readPosting("stock",{...scope(f,false),warehouse,items})
            return rows.map(r=>r.title+" · "+r.qty+" · "+money(r.cost)+" · "+money(r.qty?r.cost/r.qty:undefined)+" / unit")
        }))
        if(!f.lifetime_signal_$.aborted)await doQueryBox$(report.flat().join("\n")||"No movements at this date.",
            buttons.ok$,0,undefined,"Shared enterprise stock before this document",undefined,{owner$:f})
    }

    async function plan(f:Position & Pick<md.rest_cash_plan|md.rest_profit_plan,"income$"|"expenditure$"|"plan_start$">,cash:boolean){
        const keys=()=>[...f.income$,...f.expenditure$].map(r=>("cash_flow_item$" in r?r.cash_flow_item$:"income_item$" in r?r.income_item$:r.expense_item$).ref_guid_$)
        const apply=guarded(f,()=>[f.plan_start$,keys()])
        const used=new Set(keys())
        const rows=(await readPosting(cash?"cashPlan":"profitPlan",scope(f))).filter(r=>!used.has(r.id))
        await apply("Add missing plan items?",rows.map(r=>(r.income?"Income · ":"Expense · ")+r.title),()=>{
            for(const r of rows){
                const item=cash?{cash_flow_item$:md.rest_cash_flow_item.getRef$(r.id)}:
                    r.income?{income_item$:md.rest_income_item.getRef$(r.id)}:{expense_item$:md.rest_expense_item.getRef$(r.id)}
                Object.assign((r.income?f.income$:f.expenditure$).addLast(),item)
            }
        })
    }
    function settlementItem(id:string){
        const type=id&&[md.rest_expense_item,md.rest_income_item,md.rest_sku_category].find(t=>t.code$===parseInt(id.slice(-4),16))
        return type?md.rest_settlement_item.adjust_value$(type.getRef$(id)):undefined
    }
    async function settlements(f:Position & Pick<md.rest_cash_in|md.rest_cash_out,"payment_details$"|"currency$"|"organization$"|"exchange_rate$"|"total$">,incoming:boolean){
        if(!f.partner$||isEmptyRef$(f.currency$)||isEmptyRef$(f.organization$))throw Error("Select partner, currency and legal entity.")
        const keys=()=>[...f.payment_details$].map(r=>[r.settlement_document$?.ref_guid_$,r.item$?.ref_guid_$,r.payment_amount$,r.exchange_rate$,r.multiplier$])
        const apply=guarded(f,()=>[keys(),f.currency$.ref_guid_$,f.organization$.ref_guid_$,f.total$,f.exchange_rate$])
        const remaining=new Map<string,number>()
        const key=(basis:string,item?:string)=>basis+"/"+(item?.startsWith("00000000-0000-0000-0000-00000000")?"":item??"")
        let budget=f.total$||Infinity
        for(const row of f.payment_details$){
            const k=key(row.settlement_document$?.ref_guid_$??"",row.item$?.ref_guid_$)
            remaining.set(k,(remaining.get(k)??0)+row.payment_amount$)
            budget-=row.payment_amount$
        }
        const [rows,rates]=await Promise.all([readPosting("debt",scope(f)),readPosting("rate",{...scope(f),items:[f.currency$.ref_guid_$]})])
        const rate=rates[0]
        if(!rate)throw Error("No exchange rate at this date.")
        const changes=rows.flatMap(r=>{
            if(!r.basis||r.currency!==f.currency$.ref_guid_$||r.organization!==f.organization$.ref_guid_$||(incoming?r.amount>=0:r.amount<=0))return []
            const type=[md.rest_sale,md.rest_receipt,md.rest_shift,md.rest_opening,md.rest_service_receipt,md.rest_customer_return,md.rest_supplier_return]
                .find(t=>t.code$===parseInt(r.basis.slice(-4),16))
            if(!type)return []
            const basis=type.getRef$(r.basis)
            const doc=(incoming?md.rest_incoming_settlement:md.rest_outgoing_settlement).adjust_value$(basis)
            const amount=Number(Math.min(budget,Math.abs(r.amount)-(remaining.get(key(r.basis,r.item))??0)).toFixed(2))
            if(amount<=0)return []
            budget-=amount
            return [{doc,amount,basis,item:settlementItem(r.item)}]
        })
        await apply("Append outstanding amounts?",changes.map(x=>x.basis+(x.item?" · "+x.item:"")+" · "+money(x.amount)),()=>{
            for(const x of changes)Object.assign(f.payment_details$.addLast(),{settlement_document$:x.doc,item$:x.item,payment_amount$:x.amount,exchange_rate$:rate.rate,multiplier$:rate.multiplier})
            if(!f.exchange_rate$)f.exchange_rate$=Number((rate.rate/rate.multiplier).toFixed(4))
            if(!f.total$)f.total$=Number([...f.payment_details$].reduce((v,l)=>v+l.payment_amount$,0).toFixed(2))
        })
    }
    return {timesheetLines,appendTimesheet,addTimesheetLines,countAction,preservePrices,beginSelection,selectedPrice,settlementItem,plan,settlements,readPosting,scope,guarded,inventory,activeStaff,menuPrices,supplierPrices,pickLot,stockValue}
}
