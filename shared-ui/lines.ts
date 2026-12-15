import type {rest_vat_rate,rest_sku,rest_uom} from "../md"
import {sameRef$,isEmptyRef$,type Ref} from "typeser/ref"
import {makeReader} from "./cost"

export function sum<T>(rows:Iterable<T>,amount:(row:T)=>number){
    let result=0
    for(const r of rows)result+=amount(r)
    return result
}
export function round(value:number){return Number(value.toFixed(2))}
export function vat(type:typeof rest_vat_rate,value:Ref<rest_vat_rate>){
    if(sameRef$(value,type.vat_10$)||sameRef$(value,type.vat_10_110$))return .10
    if(sameRef$(value,type.vat_18$)||sameRef$(value,type.vat_18_118$))return .18
    if(sameRef$(value,type.vat_20$)||sameRef$(value,type.vat_20_120$))return .20
    return 0
}
type Priced={
    quantity$:number,net_price$?:number,gross_price$:number,net_total$?:number,gross_total$:number,vat$:number,
    vat_rate$:Ref<rest_vat_rate>,discount_amount$?:number,discounted_price$?:number
}
// Track individual row edits. The first observation is always a snapshot, never a recalculation.
export function priceChanges(type:typeof rest_vat_rate){
    const snapshot=(r:Priced)=>[r.quantity$,r.net_price$,r.gross_price$,r.net_total$,r.gross_total$,r.discount_amount$,vat(type,r.vat_rate$),r.discounted_price$]
    const before=new WeakMap<Priced,ReturnType<typeof snapshot>>()
    let busy=false
    return (rows:Iterable<Priced>,gross:boolean,tax:boolean)=>{
        if(busy)return
        busy=true
        try{
            for(const r of rows){
                const last=before.get(r),next=snapshot(r)
                before.set(r,next)
                if(!last||last.every((v,i)=>v===next[i]))continue
                const ratio=1+(tax?vat(type,r.vat_rate$):0)
                const q=r.quantity$
                const discount=r.discount_amount$??0
                const fromGross=last[4]!==next[4]||last[2]!==next[2]||(gross&&last[1]===next[1]&&last[3]===next[3])
                const totalChanged=last[3]!==next[3]||last[4]!==next[4]
                const netUnit=r.net_price$??r.gross_price$/ratio
                const value=totalChanged?(fromGross?r.gross_total$:(r.net_total$??0)*ratio):
                    last[7]!==next[7]?(r.discounted_price$??0)*q:(fromGross?r.gross_price$:netUnit*ratio)*q-discount
                r.gross_total$=round(value)
                const net=round(value/ratio)
                r.vat$=round(r.gross_total$-net)
                if("net_total$" in r)r.net_total$=net
                if(q){
                    if(totalChanged||!fromGross)r.gross_price$=round((value+discount)/q)
                    if(r.net_price$!==undefined&&(totalChanged||fromGross))r.net_price$=round((value+discount)/q/ratio)
                    if(r.discounted_price$!==undefined)r.discounted_price$=round(value/q)
                }
                before.set(r,snapshot(r))
            }
        }finally{busy=false}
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
