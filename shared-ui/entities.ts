import type {Decoration} from "typeser/ui/decoration"
import {callCustomTrigger$} from "src/platform/runtime/custom-trigger-runtime"
import {operationResponseError$} from "src/platform/runtime/operation-messages"
import {confirmObjectAction$} from "src/platform/ui/form/standard-object-actions"
import {isEmptyRef$,sameRef$,type Ref} from "typeser/ref"
import type {sys_ui_f_field_input} from "typeser/ui-items"
import type * as md from "../md"

type Reader={trigger:Pick<typeof md.trigger,"rest_lookup$">,rest_lookup:typeof md.rest_lookup}
type Model=Reader & Pick<typeof md,"rest_organization"|"rest_department"|"rest_warehouse"|"rest_till">
type Enterprise=Ref<md.rest_enterprise>
type Entity=Ref<md.rest_organization>
type Option={id:string,title:string}
type Field=Pick<sys_ui_f_field_input,"visible$"|"choice_list$"|"read_only$">
type Sources=Partial<Pick<md.rest_transfer,"receipt$">&Pick<md.rest_output,"sale$"|"shift$">&
    Pick<md.rest_write_off,"inventory$"|"banquet$">&Pick<md.rest_service_receipt,"payment$">&
    Pick<md.rest_shift,"cash_receipt$">>&{transfer_from$?:md.rest_cash_out["transfer_from$"]|md.rest_cash_in["transfer_from$"]}
type Header=Sources & {
    readonly modified_revision_$:number
    subscribe_modified_$:(listener:()=>void)=>()=>void
    enterprise$:Enterprise,organization$:Entity,offset_organization$?:Entity
    warehouse$?:Ref<md.rest_warehouse>,department$?:Ref<md.rest_department>
    source_warehouse$?:Ref<md.rest_warehouse>,destination_warehouse$?:Ref<md.rest_warehouse>
    till$?:Ref<md.rest_till>,modified$:boolean,lifetime_signal_$:AbortSignal
}
export async function activeEntities(m:Reader,enterprise:Enterprise):Promise<Option[]>{
    if(isEmptyRef$(enterprise))return []
    const request$=JSON.stringify({action:"entities",enterprise:enterprise.ref_guid_$})
    const reply=await callCustomTrigger$(m.trigger.rest_lookup$,m.rest_lookup.adjust_value$({request$}))
    if(!reply.ok)throw operationResponseError$(reply,"Cannot read legal entities.")
    const rows:unknown=JSON.parse(reply.data.answer$)
    if(!Array.isArray(rows)||rows.some(r=>typeof r?.id!=="string"||typeof r.title!=="string"))throw Error("Invalid legal entity list.")
    return rows
}
export function entityProblem(rows:Option[],value:Entity|undefined,offset=false){
    if(!rows.length)return "Add an active legal entity in Enterprise → Legal entities."
    if(value&&!isEmptyRef$(value)&&!rows.some(r=>r.id===value.ref_guid_$))
        return (offset?"Offset legal entity":"Legal entity")+" · "+value+" is outside this enterprise. Check the source or select another value."
    return ""
}

async function sourceProblem(f:Header){
    for(const ref of [f.receipt$,f.sale$,f.shift$,f.inventory$,f.banquet$,f.payment$,f.cash_receipt$,f.transfer_from$]){
        if(!ref||isEmptyRef$(ref))continue
        const source=await ref.get_object_$()
        if(!source||source.is_deleted$)return "Source document unavailable."
        if(!sameRef$(source.enterprise$,f.enterprise$))return "The source document belongs to another enterprise."
        if(ref===f.receipt$&&f.destination_warehouse$){
            if(!sameRef$(source.organization$,f.organization$))return "The legal entity differs from receipt "+source.code$+"."
            if(!source.posted$)return "Post receipt "+source.code$+" before the transfer."
        }
        const reversed=ref===f.transfer_from$&&"offset_organization$" in source
        const primary=reversed?source.offset_organization$:source.organization$
        if(!isEmptyRef$(primary)&&!isEmptyRef$(f.organization$)&&!sameRef$(primary,f.organization$))
            return "The legal entity differs from the source document. Check "+ref+"."
        if(reversed&&f.offset_organization$&&!isEmptyRef$(f.offset_organization$)&&!sameRef$(source.organization$,f.offset_organization$))
            return "The offset legal entity differs from the original payment."
    }
    return ""
}

export function entitySelector(m:Model,f:Header,field:Field,notice:Pick<Decoration,"visible$"|"title$">,
    fresh:()=>boolean,offset?:{field:Field,applies:()=>boolean},
    dependencies?:(enterprise:boolean,primary:boolean,second:boolean,clear:(label:string,apply:()=>void)=>void)=>void,
    load=activeEntities,confirm=confirmObjectAction$){
    const empty=()=>m.rest_organization.getRef$()
    const snapshot=()=>({enterprise:f.enterprise$,primary:f.organization$,second:f.offset_organization$,applies:!!offset?.applies()})
    let previous=snapshot(),generation=0
    let cleanRevision=f.modified$?undefined:f.modified_revision_$
    const unsubscribe=f.subscribe_modified_$(()=>{
        if(!f.modified$)cleanRevision=f.modified_revision_$
    })
    f.lifetime_signal_$.addEventListener("abort",unsubscribe,{once:true})
    const describe=(message:string)=>{
        notice.title$=message
        notice.visible$=!!message
    }
    function display(input:Field,value:Entity,rows:Option[],applicable:boolean){
        input.choice_list$.clear()
        input.choice_list$.addLast({value$:empty(),presentation$:""})
        for(const row of rows)input.choice_list$.addLast({value$:m.rest_organization.getRef$(row.id),presentation$:row.title})
        const selected=rows.find(row=>row.id===value.ref_guid_$)
        if(!selected&&!isEmptyRef$(value))input.choice_list$.addLast({value$:value,presentation$:"Outside enterprise · "+value})
        input.visible$=applicable&&!(rows.length===1&&selected)
        input.read_only$=!rows.length
        return applicable&&rows.length===1&&selected?selected.title:""
    }
    async function update(initial=false,check=false):Promise<string>{
        const ticket=++generation,now=snapshot(),old=previous
        const current=()=>!f.lifetime_signal_$.aborted&&ticket===generation&&sameRef$(now.enterprise,f.enterprise$)
            &&sameRef$(now.primary,f.organization$)&&now.second?.ref_guid_$===f.offset_organization$?.ref_guid_$&&now.applies===!!offset?.applies()
        const changed=!initial&&!check&&!sameRef$(now.enterprise,old.enterprise)
        field.read_only$=true
        if(initial)field.visible$=false
        if(offset){offset.field.visible$=!initial&&now.applies;offset.field.read_only$=true}
        describe(isEmptyRef$(now.enterprise)?"Choose Enterprise.":"Loading legal entities…")
        const stale="The document changed. Check the legal entity again."
        try{
            const rows=await load(m,now.enterprise)
            if(!current())return stale
            const invalid=(value:Entity|undefined)=>!!value&&!isEmptyRef$(value)&&!rows.some(r=>r.id===value.ref_guid_$)
            const changes:string[]=[],apply:(()=>void)[]=[]
            function clear(label:string,action:()=>void){changes.push(label);apply.push(action)}
            const edit=!initial&&!check&&(fresh()||f.modified$)&&(rows.length>0||isEmptyRef$(now.enterprise))
            const primary=edit&&(changed?invalid(now.primary):!sameRef$(old.primary,now.primary))
            const second=edit&&(changed?invalid(now.second):old.second?.ref_guid_$!==now.second?.ref_guid_$)
            if(edit&&changed&&!isEmptyRef$(old.enterprise)){
                if(primary)clear("Legal entity · "+now.primary,()=>{f.organization$=empty()})
                if(second)clear("Offset legal entity · "+now.second,()=>{f.offset_organization$=empty()})
                if(!isEmptyRef$(f.department$))clear("Department · "+f.department$,()=>{f.department$=m.rest_department.getRef$()})
                if(!isEmptyRef$(f.warehouse$))clear("Warehouse · "+f.warehouse$,()=>{f.warehouse$=m.rest_warehouse.getRef$()})
                if(!isEmptyRef$(f.source_warehouse$))clear("Source warehouse · "+f.source_warehouse$,()=>{f.source_warehouse$=m.rest_warehouse.getRef$()})
                if(!isEmptyRef$(f.destination_warehouse$))clear("Destination warehouse · "+f.destination_warehouse$,()=>{f.destination_warehouse$=m.rest_warehouse.getRef$()})
            }
            if(edit&&(changed||primary||second)){
                if((changed||primary)&&!isEmptyRef$(f.till$))clear("Till · "+f.till$,()=>{f.till$=m.rest_till.getRef$()})
                dependencies?.(changed,primary,second,clear)
            }
            if(changes.length){
                const text=changes.concat("Keep other lines. Review source documents, allocations and tax policy.")
                if(rows.length===1&&primary&&changed)text.push("Use "+rows[0].title)
                const accepted=await confirm(f,text.join("\n"),"Clear incompatible details?")
                if(!current())return stale
                if(!accepted){
                    // Only undo the dirty flag when this was the sole edit since open, save or reread.
                    const soleEdit=cleanRevision!==undefined&&f.modified_revision_$===cleanRevision+1
                    f.enterprise$=old.enterprise
                    f.organization$=old.primary
                    if(old.second)f.offset_organization$=old.second
                    if(soleEdit)f.modified$=false
                    return update(true)
                }
                const latest=await load(m,now.enterprise)
                if(!current())return stale
                if(JSON.stringify(latest)!==JSON.stringify(rows))return update()
                for(const action of apply)action()
            }
            if(!check&&rows.length===1&&(fresh()||edit&&(changed||now.applies&&!old.applies))){
                if(isEmptyRef$(f.organization$))f.organization$=m.rest_organization.getRef$(rows[0].id)
                if(now.applies&&isEmptyRef$(f.offset_organization$))f.offset_organization$=m.rest_organization.getRef$(rows[0].id)
            }
            previous=snapshot()
            const main=display(field,f.organization$,rows,true)
            const other=offset&&f.offset_organization$?display(offset.field,f.offset_organization$,rows,now.applies):""
            let problem=isEmptyRef$(now.enterprise)?"Choose Enterprise.":entityProblem(rows,f.organization$)||entityProblem(rows,f.offset_organization$,true)
            if(!problem){
                problem=await sourceProblem(f)
                if(f.lifetime_signal_$.aborted||ticket!==generation)return stale
            }
            describe(problem||[main&&"Legal entity · "+main,other&&"Offset legal entity · "+other].filter(Boolean).join("   "))
            return problem
        }catch(error){
            const message=error instanceof Error?error.message:String(error)
            if(current())describe(message)
            return message
        }
    }
    void update(true)
    return {refresh:()=>update().then(()=>{}),check:()=>update(false,true)}
}
