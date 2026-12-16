import type {md_persistent} from "typeser"
import {isEmptyRef$,sameRef$,type Ref} from "typeser/ref"
import {withObjectCommandErrors$} from "src/platform/ui/form/standard-object-actions"
import type * as md from "../md"
import {profileDefaults,type ProfileFields,type ProfileTarget} from "./records"
import {available} from "./cost"
import {priceChanges,shiftDay,writeLine} from "./lines"
import {postingTools} from "./posting"

type Model=Parameters<typeof postingTools>[0]&Pick<typeof import("../md"),"rest_user"|"rest_partner_sku"|"rest_sale$goods">
type Document={
    parameters$:{main$:md_persistent,read_only$?:boolean|null}
    date$:Date,author$:Ref<md.rest_user>,lifetime_signal_$:AbortSignal
}

// Track work started by field changes so a quick Save can't overtake a price or a mapping.
export function documentEdits(f:Document,model:Model){
    const pending=new Set<Promise<unknown>>()
    function run(title:string,action:()=>Promise<void>){
        const work=withObjectCommandErrors$(f,action,title)
        pending.add(work)
        void work.finally(()=>pending.delete(work))
        return work
    }
    async function finish(){
        while(pending.size){
            const results=await Promise.all([...pending])
            if(results.includes(false))return false
        }
        return !f.lifetime_signal_$.aborted
    }
    function author(defaults?:{target:ProfileTarget,fields:ProfileFields}){
        const draft=()=>!f.lifetime_signal_$.aborted&&!f.parameters$.read_only$&&isEmptyRef$(f.parameters$.main$.ref$)
        let revision=0
        function apply(initial=false){
            if(!draft())return
            const ticket=++revision
            void run("Author",async()=>{
                if(initial&&isEmptyRef$(f.author$)){
                    const [profile]=await postingTools(model).readPosting("author",{date:f.date$})
                    if(!draft()||ticket!==revision||!profile||!isEmptyRef$(f.author$))return
                    f.author$=model.rest_user.getRef$(profile.id)
                }
                if(defaults&&draft()&&!isEmptyRef$(f.author$))await profileDefaults(defaults.target,defaults.fields,model)
            })
        }
        apply(true)
        return ()=>apply()
    }
    return {run,finish,author}
}

type Partner={partner$:Ref<md.rest_partner>,lifetime_signal_$:AbortSignal}
export function paymentTerms(f:Partner & {date$:Date,due_date$:Date},empty:Date){
    let revision=0
    let applied:{partner:Ref<md.rest_partner>,days:number,due:number}|undefined
    function setDue(days:number){
        f.due_date$=shiftDay(f.date$,days)
        applied={partner:f.partner$,days,due:f.due_date$.getTime()}
    }
    async function partner(){
        const ref=f.partner$,due=f.due_date$.getTime(),ticket=++revision
        const automatic=applied?.due===due
        applied=undefined
        if(isEmptyRef$(ref)){
            if(automatic)f.due_date$=empty
            return
        }
        const profile=await ref.get_object_$().then(available)
        if(!f.lifetime_signal_$.aborted&&ticket===revision&&sameRef$(ref,f.partner$)&&due===f.due_date$.getTime())
            setDue(profile.payment_days$)
    }
    function date(){
        if(applied&&applied.due===f.due_date$.getTime()&&sameRef$(applied.partner,f.partner$))setDue(applied.days)
    }
    return {partner,date}
}

type Goods=md.rest_sale$goods|md.rest_receipt$goods|md.rest_banquet$goods|md.rest_customer_return$goods|md.rest_supplier_return$goods

// Capture the row, not the table cursor. Never apply a late reply to a new choice or to a deleted row.
export async function selectGoods(model:Model,f:Partner,r:Goods,partnerItem:boolean,live:()=>boolean,mappedSku:(sku:Ref<md.rest_sku>)=>void){
    const value=partnerItem?r.partner_sku$:r.stock_sku$
    if(!value||isEmptyRef$(value))return false
    const partner=f.partner$,previous=r.stock_sku$,unit=r.uom$,vat=r.vat_rate$
    const active=()=>!f.lifetime_signal_$.aborted&&live()&&sameRef$(partner,f.partner$)&&
        sameRef$(previous,r.stock_sku$)&&(!partnerItem||sameRef$(value,r.partner_sku$))
    const mapped=value instanceof model.rest_partner_sku?await model.rest_partner_sku.getRef$(value.ref_guid_$).get_object_$().then(available):undefined
    if(!active())return false
    if(mapped&&!isEmptyRef$(partner)){
        const catalog=(await partner.get_object_$().then(available)).default_catalog$
        if(!active())return false
        if(!sameRef$(catalog,mapped.owner$))throw Error("Different partner catalog.")
    }
    const sku=mapped?.sku$??model.rest_sku.getRef$(value.ref_guid_$)
    const product=await sku.get_object_$().then(available)
    if(!active())return false
    if(partnerItem&&!sameRef$(previous,sku)){
        mappedSku(sku)
        writeLine(r,{stock_sku$:sku})
    }
    if(sameRef$(unit,r.uom$))writeLine(r,{uom$:mapped?.base_unit$??product.uom$})
    if(sameRef$(vat,r.vat_rate$))writeLine(r,{vat_rate$:mapped?.vat_rate$??product.vat_rate$})
    return true
}

// The standard editor writes its detached copy to the source only after OK.
export function afterRowEdit(){
    let accept:(()=>void)|undefined
    return {
        watch(action:()=>void){accept=action},
        end(event:{cancel_edit$:boolean}){
            const action=accept
            accept=undefined
            if(!event.cancel_edit$)action?.()
        }
    }
}

export type RowEditor<T>={
    row$:T,path_$:T
    use$:<P extends unknown[]>(...paths:P)=>(listener:(...values:P)=>void)=>()=>void
}

// Trees and small screens use a detached copy. Keep calculations local until OK.
// If OK wins the race with a lookup, finish that selection on the accepted row.
export function goodsEditor<T extends Goods>(model:Model,owner:{includes_vat$:boolean,capitalize_vat$?:boolean},tax:()=>boolean,
    calculate:ReturnType<typeof priceChanges>,
    choose:(row:T,partner:boolean,live:()=>boolean,price:()=>boolean,mapped:(sku:Ref<md.rest_sku>)=>void)=>Promise<unknown>,
    preserveZero?:(source:T)=>void){
    let close:((cancel:boolean)=>void)|undefined
    function open(editor:RowEditor<T>,source:T,present:()=>boolean){
        const {row$:row,path_$:p,use$}=editor
        const finish=calculate.edit(source,row)
        const update=()=>calculate([row],owner.includes_vat$,tax(),owner.capitalize_vat$)
        update()
        use$(p.quantity$,p.net_total$,p.gross_total$,p.vat_rate$,p.net_price$,p.gross_price$)(update)
        if("extra_costs$" in row)use$((p as md.rest_receipt$goods).extra_costs$)(update)
        if(row instanceof model.rest_sale$goods){
            const price=p as md.rest_sale$goods
            use$(price.discount_amount$,price.discounted_price$)(update)
            const parent=row.component_of$
            use$(price.component_of$)(()=>{if(row.component_of$!==parent)row.component_of$=parent})
        }
        // An accepted zero may follow a price that existed only in the draft.
        const hasPrice=()=>!!(row.gross_price$||row.net_price$)
        let priced=hasPrice()
        if(preserveZero)use$(p.net_price$,p.gross_price$)(()=>{if(hasPrice())priced=true})
        let mapped:Ref<md.rest_sku>|undefined
        let request:{partner:boolean,net:number,gross:number}|undefined
        function select(partner:boolean){
            priced=false
            const ticket={partner,net:row.net_price$,gross:row.gross_price$}
            request=ticket
            const live=()=>ticket===request
            const price=()=>owner.includes_vat$?ticket.gross===row.gross_price$:ticket.net===row.net_price$
            void choose(row,partner,live,price,sku=>{mapped=sku}).finally(()=>{if(live())request=undefined})
        }
        use$(p.partner_sku$)(()=>select(true))
        use$(p.stock_sku$)(()=>{
            const auto=mapped&&sameRef$(mapped,row.stock_sku$)
            mapped=undefined
            if(!auto)select(false)
        })
        close=cancel=>{
            finish(cancel)
            const current=request
            request=undefined
            if(cancel||!present())return
            const manualZero=priced&&!hasPrice()
            if(current){
                const price=()=>!manualZero&&(owner.includes_vat$?current.gross===source.gross_price$:current.net===source.net_price$)
                void choose(source,current.partner,present,price,()=>{})
            }
            if(manualZero)preserveZero?.(source)
        }
    }
    function end(event:{cancel_edit$:boolean}){
        close?.(event.cancel_edit$)
        close=undefined
    }
    return {open,end}
}
