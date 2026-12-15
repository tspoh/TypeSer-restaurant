// No posting or valuation registers. All amounts stay unrounded until presentation.
import type {Ref} from "typeser/ref"
import {isEmptyRef$, sameRef$} from "typeser/ref"
import type {rest_sku,rest_uom,rest_recipe,rest_receipt,rest_supplier_prices,rest_partner_sku,rest_preparation,rest_enterprise,rest_warehouse,rest_series,rest_stock_section,rest_till} from "../md"
import {errorMessage$} from "typeser/utils"

export function losses(gross:number,one:number,two:number,reverse:boolean,net?:number) {
    if ([one,two].some(v=>v<0||v>100)) throw Error("Loss must be between 0 and 100%.")
    const a=1-one/100,b=1-two/100
    if (reverse&&(!a||!b)) throw Error("Cannot reverse 100% loss.")
    const intermediate=net??(reverse?gross/b:gross*a)
    return {gross:reverse?intermediate/a:gross,net:intermediate,output:reverse?gross:intermediate*b}
}
export function measures(cost:number|undefined,price:number){
    return {markup:cost?100*(price-cost)/cost:undefined,margin:price&&cost!==undefined?100*(price-cost)/price:undefined}
}
export function scale(required:number,factor:number,norm:number,outputFactor:number){
    if(!(factor>0&&norm>0&&outputFactor>0))throw Error("Positive output norm and unit factors required.")
    return required*factor/(norm*outputFactor)
}
export function money(value?:number){return value===undefined?"—":value.toFixed(2)}
export type Product=Ref<rest_sku>
type Unit=Ref<rest_uom>
type Source=rest_recipe|rest_receipt|rest_preparation|rest_supplier_prices
export type Choice={document?:Source,manual?:number,line?:number,sku:Product,unit:Unit}
export type Place={date:Date,enterprise:Ref<rest_enterprise>,warehouse:Ref<rest_warehouse>,gross:boolean}
export interface Node {
    path:string
    sku:Product
    unit:Unit
    quantity:number
    factor?:number
    amount?:number
    known:number
    children:Node[]
    source:string
    error?:string
    document?:Source
    basis?:boolean
    asOf?:Date
    currency?:string
    series?:Ref<rest_series>
}
export function leaves(n:Node):Node[]{return n.children.length?n.children.flatMap(leaves):[n]}
export function describe(doc:Source){
    return doc.code$+" · "+doc.date$.toISOString().slice(0,10)+(doc.posted$?" · Posted":" · Draft")
}
type Domain=Pick<typeof import("../md"),"rest_recipe"|"rest_preparation"|"rest_receipt"|"rest_supplier_prices"|"rest_partner_sku"|"rest_stock_section">
export function validSource(doc:Source,p:Place,{rest_recipe,rest_receipt,rest_preparation,rest_supplier_prices}:Domain,linked=false){
    if(doc.is_deleted$||doc.date$>p.date)throw Error("Deleted or future source.")
    const org=doc instanceof rest_recipe?doc.print_enterprise$:doc instanceof rest_supplier_prices?undefined:doc.enterprise$
    if(!isEmptyRef$(p.enterprise)&&!isEmptyRef$(org)&&!sameRef$(org,p.enterprise))throw Error("Enterprise mismatch.")
    const store=doc instanceof rest_receipt?doc.warehouse$:doc instanceof rest_preparation?doc.destination_warehouse$:undefined
    if(!linked&&!isEmptyRef$(p.warehouse)&&store&&!sameRef$(p.warehouse,store))throw Error("Warehouse mismatch.")
}
export function fold(n:Node){
    n.known=n.children.reduce((v,c)=>v+c.known,0)
    const currencies=new Set(n.children.map(c=>c.currency).filter(Boolean))
    if(currencies.size>1)n.error="Different currencies."
    n.currency=[...currencies][0]
    if(!n.error&&n.children.every(c=>c.amount!==undefined))n.amount=n.known
}
export function available<T>(record:T|undefined):T{
    if(!record)throw Error("Unavailable record.")
    return record
}
export function makeReader(){
    const units=new Map<Unit,Promise<rest_uom>>()
    const products=new Map<Product,Promise<rest_sku>>()
    return {
        till(ref:Ref<rest_till>){return ref.get_object_$().then(available)},
        recipe(ref:Ref<rest_recipe>){return ref.get_object_$().then(available)},
        series(ref:Ref<rest_series>){return ref.get_object_$().then(available)},
        async load(ref:Ref<rest_receipt>|Ref<rest_preparation>){return available(await ref.get_object_$())},
        unit(ref:Unit){
            if(isEmptyRef$(ref))throw Error("Choose a unit.")
            if(!units.has(ref))units.set(ref,ref.get_object_$().then(available).catch(e=>{units.delete(ref);throw e}))
            return units.get(ref)!
        },
        product(ref:Product){
            if(isEmptyRef$(ref))throw Error("Choose an item.")
            if(!products.has(ref))products.set(ref,ref.get_object_$().then(available).catch(e=>{products.delete(ref);throw e}))
            return products.get(ref)!
        }
    }
}
export function compatible(sku:Product,uom:rest_uom){
    if(!sameRef$(uom.owner$,sku)||!(uom.factor$>0))throw Error("Incompatible unit or missing factor.")
    return uom.factor$
}
export async function calculate(domain:Domain,recipe:rest_recipe,volume:number,where:Place,picks:Map<string,Choice>,reader=makeReader()){
    const {rest_recipe,rest_preparation,rest_receipt,rest_partner_sku,rest_stock_section}=domain
    const records=new Map<string,Promise<Source>>()
    async function visit(sku:Product,unit:Unit,quantity:number,path:string,parents:Product[],source?:Source,sourceLine?:string,series?:Ref<rest_series>):Promise<Node>{
        const n:Node={path,sku,unit,quantity,source:"No source",known:0,children:[],series}
        try{
            if(!(quantity>0))throw Error("Positive quantity required.")
            n.factor=compatible(sku,await reader.unit(unit))
            const choice=picks.get(path)
            if(choice&&(!sameRef$(choice.sku,sku)||!sameRef$(choice.unit,unit)))throw Error("Selection changed. Choose the source again.")
            if(choice?.manual!==undefined){
                n.source="Manual"
                n.amount=n.known=choice.manual*quantity
                return n
            }
            let doc=choice?.document??source
            // Re-read selected private prices on each estimate, including a repeated calculation.
            if(choice?.document instanceof rest_receipt || choice?.document instanceof rest_preparation){
                const ref=choice.document instanceof rest_receipt
                    ?rest_receipt.getRef$(choice.document.ref$.ref_guid_$)
                    :rest_preparation.getRef$(choice.document.ref$.ref_guid_$)
                if(!records.has(ref.ref_guid_$))records.set(ref.ref_guid_$,reader.load(ref))
                doc=await records.get(ref.ref_guid_$)
            }
            if(!doc)throw Error("Choose a price or recipe.")
            validSource(doc,where,domain,!!sourceLine)
            n.document=doc
            n.source=describe(doc)
            const rowIndex=choice?.line
            if(doc instanceof rest_recipe){
                if(!sameRef$(doc.sku$,sku))throw Error("Different recipe item.")
                if(parents.some(p=>sameRef$(p,sku)))throw Error("Cycle: "+(await Promise.all([...parents,sku].map(async p=>(await reader.product(p)).description$))).join(" → "))
                const k=scale(quantity,n.factor,doc.input_norm$,compatible(sku,await reader.unit(doc.uom$)))
                n.children=await Promise.all([...doc.ingredients$].map((r,i)=>visit(r.sku$,r.uom$,r.quantity$*k,path+"."+(i+1),[...parents,sku])))
                if(!n.children.length)throw Error("No ingredients.")
                fold(n)
            }else if(doc instanceof rest_preparation){
                if(!doc.specify_cost$)throw Error("Document cost not specified.")
                const rows=[...doc.outputs$].filter((r,i)=>sameRef$(r.sku$,sku)&&(!sourceLine||sourceLine===r.line_key$)&&(!rowIndex||rowIndex===i+1))
                if(rows.length!==1)throw Error("Choose one matching output by line.")
                const out=rows[0]
                if(series&&![...doc.allocations$].some(a=>a.line_key$===out.line_key$&&sameRef$(a.section$,rest_stock_section.outputs$)&&sameRef$(series,a.series$)))throw Error("Output series mismatch.")
                if(parents.some(p=>sameRef$(p,sku)))throw Error("Circular preparation source: "+path)
                const k=scale(quantity,n.factor,out.quantity$,compatible(sku,await reader.unit(out.uom$)))
                n.known=n.amount=out.cost$*k
                const inputs=doc.pooled$?doc.inputs$:out.inputs$
                const links=[...doc.conversions$].filter(c=>c.output_line$===out.line_key$&&(!series||sameRef$(c.output_series$,series)))
                for(const c of links){
                    const r=[...inputs].find(x=>x.line_key$===c.input_line$)
                    if(!r)throw Error("Missing input.")
                    const a=[...doc.allocations$].find(x=>sameRef$(x.section$,rest_stock_section.inputs$)&&x.line_key$===r.line_key$&&sameRef$(x.series$,c.input_series$))
                    const ref=a?.source_document$
                    let next:Source|undefined
                    if(ref&&(ref instanceof rest_preparation||ref instanceof rest_receipt)){
                        if(!records.has(ref.ref_guid_$))records.set(ref.ref_guid_$,reader.load(ref instanceof rest_receipt?rest_receipt.getRef$(ref.ref_guid_$):rest_preparation.getRef$(ref.ref_guid_$)))
                        next=await records.get(ref.ref_guid_$)
                    }
                    const child=await visit(r.part$.sku$,c.input_uom$,c.input_quantity$*k,path+"."+(n.children.length+1),[...parents,sku],next,a?.source_line$,a?.source_series$)
                    if(isEmptyRef$(ref)&&!next&&child.amount===undefined&&child.factor&&r.part$.quantity$>0){
                        child.source="Document cost · "+describe(doc)
                        child.amount=child.known=r.cost$*scale(child.quantity,child.factor,r.part$.quantity$,compatible(child.sku,await reader.unit(r.part$.uom$)))
                        child.error=undefined
                    }
                    n.children.push(child)
                    if(child.currency&&n.currency&&n.currency!==child.currency)throw Error("Incompatible currencies.")
                    if(child.currency)n.currency=child.currency
                }
            }else{
                const matches:{unit:Unit,price:number,index:number}[]=[]
                if(doc instanceof rest_receipt){
                    n.currency=doc.currency$.ref_guid_$
                    for(const [i,r] of [...doc.goods$].entries()){
                        if(!sameRef$(r.stock_sku$,sku)||(sourceLine&&sourceLine!==r.line_key$))continue
                        if(series&&![...doc.allocations$].some(a=>a.line_key$===r.line_key$&&sameRef$(series,a.series$)))continue
                        matches.push({unit:r.uom$,price:where.gross?r.gross_price$:r.net_price$,index:i+1})
                    }
                }else{
                    for(const [i,r] of [...doc.goods$].entries()){
                        const candidate=r.partner_sku$
                        if(!candidate)continue
                        const mapped=candidate instanceof rest_partner_sku?await rest_partner_sku.getRef$(candidate.ref_guid_$).get_object_$().then(available):undefined
                        if(doc.partner_input$!==!!mapped||!sameRef$(mapped?.sku$??candidate,sku))continue
                        if(mapped&&!sameRef$(mapped.owner$,(await doc.partner$.get_object_$().then(available)).default_catalog$))continue
                        matches.push({unit:r.partner_unit$,price:where.gross?r.gross_price$:r.net_price$,index:i+1})
                    }
                }
                const rows=matches.filter(x=>!rowIndex||x.index===rowIndex)
                if(rows.length!==1)throw Error("Choose one compatible price line.")
                const r=rows[0]
                n.source+=" · Line "+r.index+(where.gross?" · Gross":" · Net")
                n.known=n.amount=r.price*quantity*n.factor/compatible(sku,await reader.unit(r.unit))
            }
        }catch(e){n.error=errorMessage$(e);n.amount=undefined}
        return n
    }
    const tree=await visit(recipe.sku$,recipe.uom$,volume,"1",[],recipe)
    tree.basis=where.gross
    tree.asOf=where.date
    return tree
}
export function summary(tree:Node){
    const result=new Map<string,{name:Product,quantity:number,amount?:number,paths:string[]}>()
    for(const n of leaves(tree)){
        const id=n.sku.ref_guid_$
        const row=result.get(id)??{name:n.sku,quantity:0,amount:0,paths:[] as string[]}
        row.quantity+=n.quantity*(n.factor??0)
        row.amount=row.amount===undefined||n.amount===undefined?undefined:row.amount+n.amount
        row.paths.push(n.path+" "+n.source)
        result.set(id,row)
    }
    return result
}
export function difference(a:Node,b:Node){
    if(!sameRef$(a.sku,b.sku)||!a.factor||!b.factor||a.currency&&b.currency&&a.currency!==b.currency)throw Error("Incompatible output or currency.")
    if(a.basis!==b.basis)throw Error("Choose the same tax basis.")
    const A=summary(a),B=summary(b)
    return [...new Set([...A.keys(),...B.keys()])].map(k=>{
        const left=A.get(k),right=B.get(k)
        const per=(n:Node,row:typeof left)=>row&&{quantity:row.quantity/(n.quantity*n.factor!),price:row.quantity&&row.amount!==undefined?row.amount/row.quantity:undefined,amount:row.amount===undefined?undefined:row.amount/(n.quantity*n.factor!),paths:row.paths}
        const x=per(a,left),y=per(b,right)
        return {sku:(left??right)!.name,x,y,delta:x&&x.amount===undefined||y&&y.amount===undefined?undefined:(y?.amount??0)-(x?.amount??0)}
    })
}
