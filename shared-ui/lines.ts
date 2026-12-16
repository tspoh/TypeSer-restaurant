import type {rest_receipt$extra_costs,rest_vat_rate,rest_sku,rest_uom} from "../md"
import {sameRef$,isEmptyRef$,type Ref} from "typeser/ref"
import {numberFixedText$} from "src/platform/core/format"
import {makeReader} from "./cost"

// A manual receipt selection uses the first match. A draft created from a
// receipt copies each row as-is, even when several rows have the same SKU.
export function receiptItem<T extends {stock_sku$:Ref<rest_sku>}>(rows:Iterable<T>,sku:Ref<rest_sku>){
    for(const row of rows)if(sameRef$(row.stock_sku$,sku))return row
}

export function sum<T>(rows:Iterable<T>,amount:(row:T)=>number){
    let result=0
    for(const r of rows)result+=amount(r)
    return result
}
export function round(value:number){return Number(numberFixedText$(value,2))}
export function vat(type:typeof rest_vat_rate,value:Ref<rest_vat_rate>){
    if(sameRef$(value,type.vat_10$)||sameRef$(value,type.vat_10_110$))return .10
    if(sameRef$(value,type.vat_18$)||sameRef$(value,type.vat_18_118$))return .18
    if(sameRef$(value,type.vat_20$)||sameRef$(value,type.vat_20_120$))return .20
    return 0
}
// Attached rows notify table subscribers through Row.set. A detached row
// editor owns a plain memory object and observes its individual fields.
export function writeLine<T extends object>(row:T,changes:Partial<NoInfer<T>>){
    if("set" in row&&typeof row.set==="function"){
        for(const [field,value] of Object.entries(changes))row.set(field,value)
    }else Object.assign(row,changes)
}

export function assigned(key?:string){return !!key&&key!=="00000000-0000-0000-0000-000000000000"}

type Priced={
    quantity$:number,net_price$?:number,gross_price$:number,net_total$?:number,gross_total$:number,vat$:number,
    vat_rate$:Ref<rest_vat_rate>,discount_amount$?:number,discounted_price$?:number,component_of$?:string,
    extra_costs$?:number,book_cost$?:number,book_quantity$?:number
}
// Quantity is stored to three decimal places, unit prices to two. Round the
// product once, as in rest_check_money, including exact half-cent weights.
function lineAmount(q:number,price:number){
    const product=BigInt(Math.round(q*1000))*BigInt(Math.round(price*100))
    return Number((product+(product<0?-500n:500n))/1000n)/100
}
export function priceChanges(type:typeof rest_vat_rate){
    const snapshot=(r:Priced,gross:boolean,tax:boolean,capitalize:boolean)=>({
        qty:r.quantity$,net:r.net_price$,price:r.gross_price$,netTotal:r.net_total$,total:r.gross_total$,
        discount:r.discount_amount$,after:r.discounted_price$,part:assigned(r.component_of$),
        rate:tax?vat(type,r.vat_rate$):0,gross,capitalize,extra:r.extra_costs$
    })
    const before=new WeakMap<Priced,ReturnType<typeof snapshot>>()
    const byDiscountedPrice=new WeakSet<Priced>()
    const editing=new WeakSet<Priced>()
    let busy=false
    function calculate(rows:Iterable<Priced>,gross:boolean,tax:boolean,capitalize=false){
        if(busy)return
        busy=true
        try{
            for(const r of rows){
                if(editing.has(r))continue
                const last=before.get(r),next=snapshot(r,gross,tax,capitalize)
                if(!last){
                    before.set(r,next)
                    continue
                }
                const {qty:q,rate,part}=next
                const netEdited=last.net!==next.net,priceEdited=last.price!==next.price
                const amountEdited=last.total!==next.total,netAmountEdited=last.netTotal!==next.netTotal
                const moneyChanged=netEdited||priceEdited||amountEdited||netAmountEdited||last.after!==next.after||
                    last.discount!==next.discount||last.qty!==q||last.part!==part||last.gross!==gross||last.rate!==rate
                if(!moneyChanged&&last.extra===next.extra&&last.capitalize===capitalize)continue
                if(moneyChanged){
                    if(last.after!==next.after&&!priceEdited&&!netEdited&&!amountEdited&&!netAmountEdited)
                        byDiscountedPrice.add(r)
                    else if(last.discount!==next.discount||priceEdited||netEdited||amountEdited||netAmountEdited)
                        byDiscountedPrice.delete(r)
                    const factor=100+Math.round(rate*100)
                    const discount=r.discount_amount$??0
                    // Derive both unit prices even when quantity is still empty.
                    if(q&&!part&&(amountEdited||netAmountEdited)){
                        const total=amountEdited?r.gross_total$:round((r.net_total$??0)*factor/100)
                        r.gross_price$=round((total+discount)/q)
                    }
                    if(r.net_price$!==undefined){
                        const fromGross=amountEdited||netAmountEdited||(priceEdited!==netEdited?priceEdited:gross)
                        if(fromGross)r.net_price$=round(r.gross_price$*100/factor)
                        if(!fromGross||!gross)r.gross_price$=round(r.net_price$*factor/100)
                        if(!fromGross&&gross)r.net_price$=round(r.gross_price$*100/factor)
                    }
                    const base=part?0:lineAmount(q,r.gross_price$)
                    if(byDiscountedPrice.has(r)&&r.discounted_price$!==undefined&&q&&!part)
                        r.discount_amount$=round(base-lineAmount(q,r.discounted_price$))
                    const total=part||!q?0:round(base-(r.discount_amount$??0))
                    const net=round(total*100/factor)
                    r.gross_total$=total
                    r.vat$=round(total-net)
                    if(r.net_total$!==undefined)r.net_total$=net
                    if(r.discounted_price$!==undefined&&!byDiscountedPrice.has(r))
                        r.discounted_price$=q?round(total/q):r.gross_price$
                }
                if(r.book_cost$!==undefined&&r.net_total$!==undefined&&r.extra_costs$!==undefined){
                    if(q!==last.qty&&(r.book_quantity$===last.qty||!r.book_quantity$))r.book_quantity$=q
                    r.book_cost$=round((capitalize?r.gross_total$:r.net_total$)+r.extra_costs$)
                }
                before.set(r,snapshot(r,gross,tax,capitalize))
            }
        }finally{busy=false}
    }
    // The platform copies the accepted fields one by one. Those assignments
    // must not be interpreted as another series of manual price edits.
    calculate.edit=(source:Priced,draft:Priced)=>{
        editing.add(source)
        if(byDiscountedPrice.has(source))byDiscountedPrice.add(draft)
        return (cancel:boolean)=>{
            editing.delete(source)
            if(cancel)return
            const saved=before.get(draft)
            if(saved)before.set(source,saved)
            if(byDiscountedPrice.has(draft))byDiscountedPrice.add(source)
            else byDiscountedPrice.delete(source)
        }
    }
    return calculate
}

// Freight and other receipt charges have amounts but no unit or quantity.
export function chargeChanges(type:typeof rest_vat_rate){
    type Charge=Pick<rest_receipt$extra_costs,"net_total$"|"gross_total$"|"vat$"|"vat_rate$">
    const before=new WeakMap<Charge,{net:number,total:number,factor:number}>()
    return (rows:Iterable<Charge>,gross:boolean,tax:boolean)=>{
        for(const r of rows){
            const factor=100+(tax?Math.round(vat(type,r.vat_rate$)*100):0)
            const last=before.get(r)
            const net=r.net_total$,total=r.gross_total$
            if(last&&(last.net!==net||last.total!==total||last.factor!==factor)){
                const fromGross=last.total!==total||last.net===net&&gross
                const amount=fromGross?total:round(net*factor/100)
                const base=fromGross?round(total*100/factor):net
                before.set(r,{net:base,total:amount,factor})
                r.gross_total$=amount
                r.net_total$=base
                r.vat$=round(amount-base)
            }else before.set(r,{net,total,factor})
        }
    }
}
export function suggestUnits(){
    const known=new WeakMap<object,Ref<rest_sku>>()
    const reader=makeReader()
    return (row:{uom$:Ref<rest_uom>},sku:Ref<rest_sku>,failed:(reason:string)=>void)=>{
        const old=known.get(row)
        known.set(row,sku)
        if(!old||sameRef$(old,sku)||isEmptyRef$(sku))return
        const previous=row.uom$
        void reader.product(sku).then(item=>{
            if(sameRef$(known.get(row),sku)&&sameRef$(previous,row.uom$)&&!isEmptyRef$(item.uom$))row.uom$=item.uom$
        }).catch(()=>failed("Choose a compatible unit."))
    }
}
export function dayKey(d:Date){
    return d.toISOString().slice(0,10)
}
export function shiftDay(d:Date,offset:number){
    const day=new Date(d.getTime())
    day.setUTCHours(0,0,0,0)
    day.setUTCDate(day.getUTCDate()+offset)
    return day
}

// The standard detached editor can expose fields outside the visible columns.
// Keep identifiers assigned by the document even if that draft is edited.
export function preserveKey<T extends {line_key$:string}>(editor:{
    row$:T
    path_$:T
    use$:(path:string)=>(listener:()=>void)=>()=>void
}){
    const key=editor.row$.line_key$
    editor.use$(editor.path_$.line_key$)(()=>{
        if(editor.row$.line_key$!==key)editor.row$.line_key$=key
    })
}
