import {activeEntities,entityProblem} from "./entities"
import {metadataFieldId$,sys_any_scalar_ref_union,type attr_field,type Md_object,type md_persistent} from "typeser"
import {autoDynamicViewGuid$,md_dynamic_view} from "src/platform/query/dynamic-view"
import {q_comparison,q_settings_item_view_mode} from "src/platform/query/query-metadata"
import {persistentEditorParameters$,confirmObjectAction$,withObjectCommandErrors$} from "src/platform/ui/form/standard-object-actions"
import {isEmptyRef$,sameRef$,type Ref} from "typeser/ref"
import type {rest_recipe,rest_sku,rest_user,rest_enterprise,rest_department,rest_organization,rest_warehouse} from "../md"
import {money,measures,available} from "./cost"

export function records(type:Md_object,field?:attr_field,ref?:Ref<md_persistent>){
    return md_dynamic_view.adjust_value$({
        ref$:autoDynamicViewGuid$(type),main_table$:type,
        settings$:field&&ref?[{filter$:{items$:[{filter_item$:{
            use$:true,view_mode$:q_settings_item_view_mode.inaccessible$,
            left_value$:{path$:[metadataFieldId$(field)]},comparison_type$:q_comparison.equal$,
            right_value$:{value$:sys_any_scalar_ref_union.adjust_value$(ref)}
        }}]}}]:[]
    })
}
export interface EstimateRequest {
    price?:number
    comparison?:Ref<rest_recipe>
    report?:(cost:number|undefined)=>void
}
export async function openRecipe(owner:unknown,ref:Ref<rest_recipe>,sku?:Ref<rest_sku>,request:EstimateRequest={}){
    if(isEmptyRef$(ref))throw Error("Select a recipe version.")
    const recipe=await ref.get_object_$().then(available)
    if(sku&&sku.ref_guid_$!==recipe.sku$.ref_guid_$)throw Error("Select a recipe for this item.")
    const options={...persistentEditorParameters$(recipe,owner),estimate:request}
    await (recipe.metadata_$ as typeof rest_recipe).main_object_form$.open_$(options)
}
export function metrics(cost:number|undefined,price:number){
    const {markup,margin}=measures(cost,price)
    return "Unit cost "+money(cost)+"  ·  Sale price "+money(price)+"  ·  Markup "+money(markup)+"%  ·  Margin "+money(margin)+"%"
}
export async function preview(owner:unknown,title:string,changes:string[],apply:()=>void){
    if(changes.length&&await confirmObjectAction$(owner,changes.join("\n"),title))apply()
}

export function datedView(type:Md_object,period:attr_field,start:Date,end:Date,field?:attr_field,ref?:Ref<md_persistent>){
    const items=[{date:start,comparison:q_comparison.greater_or_equal$},{date:end,comparison:q_comparison.less$}].map(({date,comparison})=>({filter_item$:{
        use$:true,view_mode$:q_settings_item_view_mode.inaccessible$,
        left_value$:{path$:[metadataFieldId$(period)]},comparison_type$:comparison,
        right_value$:{value$:sys_any_scalar_ref_union.adjust_value$(date)}
    }}))
    if(field&&ref&&!isEmptyRef$(ref))items.push({filter_item$:{
        use$:true,view_mode$:q_settings_item_view_mode.inaccessible$,
        left_value$:{path$:[metadataFieldId$(field)]},comparison_type$:q_comparison.equal$,
        right_value$:{value$:sys_any_scalar_ref_union.adjust_value$(ref)}
    }})
    return md_dynamic_view.adjust_value$({ref$:autoDynamicViewGuid$(type),main_table$:type,settings$:[{filter$:{items$:items}}]})
}

type ProfileTarget={
    lifetime_signal_$:AbortSignal
    author$:Ref<rest_user>
    enterprise$:Ref<rest_enterprise>
    department$?:Ref<rest_department>
    organization$?:Ref<rest_organization>
    warehouse$?:Ref<rest_warehouse>
    source_warehouse$?:Ref<rest_warehouse>
    modified$:boolean
}
type ProfileFields={department:boolean,organization:boolean,warehouse:boolean,source:boolean}
export async function profileDefaults(owner:ProfileTarget,fields:ProfileFields,model?:Parameters<typeof activeEntities>[0]){
    await withObjectCommandErrors$(owner,()=>applyDefaults(owner,fields,model),"Author defaults")
}
async function applyDefaults(owner:ProfileTarget,fields:ProfileFields,model?:Parameters<typeof activeEntities>[0]){
    if(isEmptyRef$(owner.author$))throw Error("Choose the author in Additional first.")
    const fingerprint=()=>JSON.stringify([owner.author$,owner.enterprise$,owner.organization$,owner.warehouse$,owner.source_warehouse$,owner.department$].map(r=>r?.ref_guid_$))
    const initial=fingerprint()
    const current=()=>!owner.lifetime_signal_$.aborted&&initial===fingerprint()
    const profile=await owner.author$.get_object_$().then(available)
    if(profile.invalid$)throw Error("This user is inactive.")
    if(!isEmptyRef$(owner.enterprise$)&&!sameRef$(owner.enterprise$,profile.default_enterprise$))throw Error("Different enterprise.")
    const labels:string[]=[]
    const apply:(()=>void)[]=[]
    function offer<T extends md_persistent>(name:string,current:Ref<T>|undefined,value:Ref<T>,set:(v:Ref<T>)=>void){
        if(isEmptyRef$(current)&&!isEmptyRef$(value)){
            labels.push(name+" · "+value)
            apply.push(()=>set(value))
        }
    }
    offer("Enterprise",owner.enterprise$,profile.default_enterprise$,v=>{owner.enterprise$=v})
    if(fields.department)offer("Department",owner.department$,profile.default_department$,v=>{owner.department$=v})
    const offerEntity=fields.organization&&isEmptyRef$(owner.organization$)&&!isEmptyRef$(profile.default_organization$)
    async function checkEntity(){
        if(!fields.organization||isEmptyRef$(profile.default_enterprise$))return
        if(!model)throw Error("Legal entity lookup is unavailable.")
        const rows=await activeEntities(model,profile.default_enterprise$)
        const problem=entityProblem(rows,offerEntity?profile.default_organization$:owner.organization$)
        if(problem)throw Error("Author defaults. "+problem)
    }
    if(offerEntity&&isEmptyRef$(profile.default_enterprise$))throw Error("Select an enterprise in the author profile.")
    await checkEntity()
    if(!current())return
    if(offerEntity)offer("Legal entity",owner.organization$,profile.default_organization$,v=>{owner.organization$=v})
    if(fields.warehouse)offer("Warehouse",owner.warehouse$,profile.default_warehouse$,v=>{owner.warehouse$=v})
    if(fields.source)offer("Source warehouse",owner.source_warehouse$,profile.default_warehouse$,v=>{owner.source_warehouse$=v})
    if(!apply.length)throw Error("No missing fields with defaults.")
    if(!await confirmObjectAction$(owner,labels.join("\n"),"Use "+profile.description$+" defaults?")||!current())return
    await checkEntity()
    if(!current())return
    for(const set of apply)set()
    owner.modified$=true
}
