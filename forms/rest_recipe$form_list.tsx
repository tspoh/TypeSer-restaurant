import type {FForm} from "typeser/ui";
import {md_form, sys_include_in_interface, attr_ref} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields} from "typeser/types";
import {type Ref} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_button} from "typeser/ui-items";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, openRecipe, type EstimateRequest} from "../shared-ui/records";
import {rest_recipe, app_site, rest_sku} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_recipe$form_list
export class rest_recipe$form_list extends md_form {
    declare static readonly owner$: typeof rest_recipe
    declare static readonly render_form_$: typeof FormJSX
    declare compare_version$: Ref<rest_recipe>
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_recipe, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_list_form$: true, code$: 442, description$: "Recipe versions"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            compare_version$: {role: attr_ref, type: rest_recipe, code$: 1, description$: "Compare with"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_recipe$form_list {
    parameters$: Sys_ui_form_parameters & {sku$?: Ref<rest_sku>; estimate?: EstimateRequest}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Commands$}=items(sys_ui_f_group_command_bar)
    const {Versions$}=items(sys_ui_f_dynamic_view)
    const {CompareVersion$}=items(sys_ui_f_field_input)
    const {CompareVersions$,Cafe$,All$}=items(sys_ui_f_button)
    f.set_main_item_$(Versions$)
    return <Form$>
        <Commands$ command_source$={Versions$}>
            <Cafe$ visible$={!f.parameters$.sku$} command$={formCommand$("Café recipes",()=>{
                Versions$.data_path$=records(rest_recipe,rest_recipe.fields_$.code$,"CAFE-")
                return Versions$.refresh_$()
            })}/>
            <All$ visible$={!f.parameters$.sku$} command$={formCommand$("All recipes",()=>{
                Versions$.data_path$=records(rest_recipe)
                return Versions$.refresh_$()
            })}/>
            <CompareVersions$ command$={formCommand$("Compare versions", async()=>{const id=Versions$.current_key_$();if(typeof id==="string")await openRecipe(f,rest_recipe.getRef$(id),undefined,{comparison:f.compare_version$})})}/>
        </Commands$>
        <CompareVersion$ data_path$={p.compare_version$}/>
        <Versions$ data_path$={records(rest_recipe,rest_recipe.fields_$.sku$,f.parameters$.sku$)} vertical_stretch$ horizontal_stretch$ use_alternation_row_color$/>
    </Form$>
}
