import type {Row,RowInput} from "src/platform/metadata/impl-tree"
import type {Ref} from "typeser/ref"
import {isEmptyRef$,sameRef$} from "typeser/ref"
import type {rest_shift,rest_sku,rest_stock_document,rest_uom,rest_series,rest_stock_section,rest_warehouse,rest_inventory,rest_sale,rest_conversion,rest_series_mode,rest_recipe} from "../md"
import {assigned,suggestUnits} from "./lines"
import {compatible,makeReader,scale,available,money} from "./cost"

type Allocation=ReturnType<rest_sale["allocations$"]["addLast"]> | ReturnType<rest_inventory["allocations$"]["addLast"]>
type Key={line_key$:string,component_of$?:string}
export type StockLine={
    row:Key
    checkOwner?:object
    noStockMovement?:boolean
    section:rest_stock_section
    sku:Ref<rest_sku>
    unit:Ref<rest_uom>
    amount:number
    book?:number
    warehouse:Ref<rest_warehouse>
    cost?:number
    costLabel?:string
    unitOwner:{uom$:Ref<rest_uom>}
}
// Keep components in the key map even when their physical issue is recorded in production.
export function shiftStockLines(m:{rest_stock_section:typeof rest_stock_section},
    f:Pick<rest_shift,"operations$"|"lines$"|"warehouse$">){
    const lines:StockLine[]=[]
    function append(rows:rest_shift["lines$"],checkOwner?:object){
        for(const row of rows.iterate())lines.push({
            row,checkOwner,unitOwner:row,section:m.rest_stock_section.lines$,sku:row.sku$,unit:row.uom$,amount:row.quantity$,warehouse:f.warehouse$,
            noStockMovement:true
        })
    }
    for(const op of f.operations$.iterate())append(op.lines$,op)
    append(f.lines$)
    return lines
}

export function nestedStockRow<P,R extends Key>(parents:Iterable<P>,children:(parent:P)=>Iterable<R>,target?:StockLine){
    if(!target)return
    let group=0
    for(const parent of parents){
        group++
        let index=0
        for(const row of children(parent)){
            index++
            if(row===target.row)return {parent,row,group,index}
        }
    }
}

// The stock F9 draft copies the current row without its tree children.
// Restore those children before renew() so the complete branch shares one key map.
export function copyBranches<T extends object>(source?:Row<T>,target?:Row<T>){
    if(!source||!target||source===target||target.children.length)return
    for(const child of source.children)target.addChild(child.toJSON() as RowInput<T>)
}
export {assigned}
export function renew(rows:Key[],next:()=>string=()=>crypto.randomUUID()){
    const keys=new Map<string,string>()
    for(const row of rows){
        const key=next()
        if(assigned(row.line_key$))keys.set(row.line_key$,key)
        row.line_key$=key
    }
    for(const row of rows){
        if(row.component_of$)row.component_of$=keys.get(row.component_of$)??""
    }
    return keys
}
export function matching(line:StockLine,a:Allocation){
    return line.row.line_key$===a.line_key$&&sameRef$(line.section,a.section$)
}
// Resolve only the document chosen in this allocation. The document union is
// the runtime boundary for reading its lines without traversing the ledger.
export async function originalLot(a:Allocation){
    const source:InstanceType<typeof rest_stock_document.types$>|null=a.source_document$
    if(!source||isEmptyRef$(source)||isEmptyRef$(a.series$))throw Error("Choose a source document and series.")
    const type=source.metadata_$ as typeof rest_stock_document.types$
    const doc=await type.getRef$(source.ref_guid_$).get_object_$().then(available)
    const rows=[...doc.allocations$].filter(r=>sameRef$(r.series$,a.series$)&&
        (isEmptyRef$(a.source_section$)||sameRef$(a.source_section$,r.section$)))
    if(rows.length!==1)throw Error("Select a source section with one matching series.")
    return {code:doc.code$,row:rows[0]}
}
export function stockEditor(domain:{rest_series_mode:typeof rest_series_mode,rest_stock_section:typeof rest_stock_section},all:()=>StockLine[],
        allocations:Iterable<Allocation & {delete():unknown}>,conversions:Iterable<rest_conversion & {delete():unknown}>,
        report:(message:string,visible:boolean,lot?:Allocation)=>void,reader=makeReader()){
    const suggest=suggestUnits()
    function observe(){
        const lines=all()
        for(const line of lines)suggest(line.unitOwner,line.sku,msg=>report(msg,false))
        if(current){
            const next=lines.find(l=>l.row===current?.row)
            if(!next||!sameRef$(next.sku,current.sku))void select()
            else if(next.amount!==current.amount||next.book!==current.book||!sameRef$(next.unit,current.unit)||!sameRef$(next.warehouse,current.warehouse))void select(next)
        }
    }
    function initializeCopy(){
        const rows=all().map(l=>l.row)
        if(!rows.length)return
        const changed=renew(rows)
        for(const a of allocations)a.line_key$=changed.get(a.line_key$)??""
        for(const c of conversions){
            c.input_line$=changed.get(c.input_line$)??""
            c.output_line$=changed.get(c.output_line$)??""
        }
        report("Copied lines have new identifiers. Check all source documents and series.",false)
    }
    let current:StockLine|undefined,index=0,request=0
    function lots(line:StockLine){return [...allocations].filter(a=>matching(line,a))}
    function dependencies(rows:Key[]){
        const keys=new Set(rows.map(r=>r.line_key$))
        return [...allocations].some(a=>keys.has(a.line_key$))||[...conversions].some(c=>keys.has(c.input_line$)||keys.has(c.output_line$))||
            all().some(l=>l.row.component_of$&&keys.has(l.row.component_of$)&&!keys.has(l.row.line_key$))
    }
    async function check(line:StockLine){
        const sku=await reader.product(line.sku)
        const mode=sku.series_mode$
        const rows=lots(line)
        const factor=compatible(line.sku,await reader.unit(line.unit))
        if(assigned(line.row.component_of$)){
            return {show:!!rows.length,error:rows.length?"Remove allocations from this non-stock line.":"",text:"Component of a set."}
        }
        // Only inputs of an output consume stock. Existing sales may carry optional lot references.
        if(line.noStockMovement&&!rows.length)return {show:false,error:"",text:"Series are recorded on the inputs of the output document."}
        if(isEmptyRef$(mode)||sameRef$(mode,domain.rest_series_mode.none$)){
            return {show:!!rows.length,error:rows.length?"Remove allocations for this non-serialized item.":"",text:"Series not required."}
        }
        let actual=0,book=0
        const errors:string[]=[]
        for(const a of rows){
            if(isEmptyRef$(a.series$)||isEmptyRef$(a.warehouse$)||!sameRef$(a.warehouse$,line.warehouse)){errors.push("Check series and warehouse.");continue}
            const unit=compatible(line.sku,await reader.unit(a.uom$))
            actual+=("quantity$" in a?a.quantity$:a.actual_quantity$)*unit
            if("book_quantity$" in a)book+=a.book_quantity$*unit
            if(!isEmptyRef$(a.source_document$)&&(!assigned(a.source_line$)||isEmptyRef$(a.source_section$)))errors.push("Choose the original line.")
        }
        if(Math.abs(actual-line.amount*factor)>0.000001)errors.push("Allocated quantity differs.")
        if(line.book!==undefined&&Math.abs(book-line.book*factor)>0.000001)errors.push("Book quantity differs.")
        const value=sameRef$(mode,domain.rest_series_mode.quantity_cost$)?" · "+(line.costLabel??"Document line cost")+" "+money(line.cost):""
        return {show:true,error:errors.join(" "),text:"Allocated "+actual.toFixed(6)+" / "+(line.amount*factor).toFixed(6)+(line.book===undefined?"":" · Book "+book.toFixed(6)+" / "+(line.book*factor).toFixed(6))+value}
    }
    async function select(line?:StockLine,offset=0){
        const ticket=++request
        if(!line){current=undefined;report("Select a stock line.",false);return}
        index=line.row===current?.row?index+offset:0
        current=line
        const rows=lots(line)
        index=rows.length?(index+rows.length)%rows.length:0
        const lot=rows[index]
        report("Checking series…",!!lot,lot)
        try{
            const {show,error,text}=await check(line)
            let details=""
            if(lot&&!isEmptyRef$(lot.series$)){
                const s=await reader.series(lot.series$)
                details=[s.supplier_number$,s.expires_at$.getUTCFullYear()>1?"Expires "+s.expires_at$.toISOString().slice(0,10):""].filter(Boolean).join(" · ")
            }
            if(ticket===request)report([rows.length?(index+1)+" / "+rows.length:"No allocations",text,error,details].filter(Boolean).join(" · "),show,lot)
        }catch{if(ticket===request)report("Check the SKU, unit and access to series.",!!lot,lot)}
    }
    async function validate(fail:(line:StockLine|undefined,message:string)=>void){
        const lines=all()
        const keys=new Map<string,StockLine>()
        for(const line of lines){
            const key=line.row.line_key$
            if(!assigned(key)||keys.has(key))fail(line,"Missing or duplicate stock line key.")
            keys.set(key,line)
        }
        for(const a of allocations){
            const line=keys.get(a.line_key$)
            if(!line||!matching(line,a))fail(line,"Unlinked allocation.")
        }
        const quantity=new Map<string,number>()
        for(const c of conversions){
            const from=keys.get(c.input_line$),to=keys.get(c.output_line$)
            if(!from||!to||!sameRef$(from.section,domain.rest_stock_section.inputs$)||!sameRef$(to.section,domain.rest_stock_section.outputs$))fail(from,"Choose both conversion lines.")
            else {
                for(const [line,series] of [[from,c.input_series$],[to,c.output_series$]] as const){
                    const rows=lots(line)
                    if((rows.length||!isEmptyRef$(series))&&!rows.some(a=>sameRef$(a.series$,series)))fail(line,"Conversion series does not match its line.")
                }
                try{
                    if(!(c.input_quantity$>0))fail(from,"Positive conversion quantity required.")
                    const value=c.input_quantity$*compatible(from.sku,await reader.unit(c.input_uom$))
                    const key=c.input_line$+c.input_series$.ref_guid_$
                    quantity.set(key,(quantity.get(key)??0)+value)
                }catch{fail(from,"Check the conversion unit.")}
            }
        }
        const series=new Map<Ref<rest_series>,Promise<rest_series>>()
        await Promise.all(lines.map(async line=>{
            const parent=line.row.component_of$
            if(parent&&assigned(parent)){
                const owner=keys.get(parent)
                if(!owner||assigned(owner.row.component_of$)||owner.checkOwner!==line.checkOwner)fail(line,"Missing set parent in this check.")
            }
            try{
                const result=await check(line)
                if(sameRef$(line.section,domain.rest_stock_section.inputs$)&&quantity.size){
                    const rows=lots(line)
                    if(!rows.length){
                        const converted=[...quantity].filter(([k])=>k.startsWith(line.row.line_key$)).reduce((n,[,q])=>n+q,0)
                        if(Math.abs(converted-line.amount*compatible(line.sku,await reader.unit(line.unit)))>1e-6)fail(line,"Check converted input quantity.")
                    }
                    const allocated=new Map<string,number>()
                    for(const row of rows)if("quantity$" in row){
                        const key=row.line_key$+row.series$.ref_guid_$
                        allocated.set(key,(allocated.get(key)??0)+row.quantity$*compatible(line.sku,await reader.unit(row.uom$)))
                    }
                    for(const [key,q] of allocated)if(Math.abs(q-(quantity.get(key)??0))>1e-6)fail(line,"Converted series quantity differs.")
                }
                if(result.error)fail(line,result.error)
                for(const a of lots(line)){
                    if(isEmptyRef$(a.series$))continue
                    if(!series.has(a.series$))series.set(a.series$,reader.series(a.series$))
                    if(!sameRef$((await series.get(a.series$))?.owner$,line.sku))fail(line,"Series belongs to another SKU.")
                }
            }catch{fail(line,"Verify the item, unit and access to series.")}
        }))
    }
    return {observe,initializeCopy,select,validate,dependencies,lots,current:()=>current,refresh:()=>select(all().find(l=>l.row===current?.row))}
}

export function splitError(amount:number,rows:Iterable<{cost_percent$:number,cost$:number}>,withCost:boolean){
    const list=[...rows]
    if(!list.length||list.some(r=>r.cost_percent$<0||r.cost_percent$>100)||Math.abs(list.reduce((v,r)=>v+r.cost_percent$,0)-100)>0.00001)return "Allocate 100% for this input."
    if(withCost&&Math.abs(list.reduce((v,r)=>v+r.cost$,0)-amount)>=0.005)return "Outputs must add up to the input cost."
}
export async function ingredientsFor(recipe:Ref<rest_recipe>,line:{sku$:Ref<rest_sku>,uom$:Ref<rest_uom>,quantity$:number},reader=makeReader()){
    if(isEmptyRef$(recipe))throw Error("Choose a recipe.")
    const doc=await reader.recipe(recipe)
    if(!sameRef$(doc.sku$,line.sku$)||doc.disassembly$||doc.is_deleted$)throw Error("Choose a compatible recipe.")
    const ratio=scale(line.quantity$,compatible(line.sku$,await reader.unit(line.uom$)),doc.input_norm$,compatible(line.sku$,await reader.unit(doc.uom$)))
    return [...doc.ingredients$].map(r=>({sku$:r.sku$,uom$:r.uom$,quantity$:Number((r.quantity$*ratio).toFixed(3))}))
}
