import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {app_site, rest_subsystems, rest_setup, trigger} from "../md";
import {sys_ui_f_button, sys_ui_f_field_label, sys_ui_f_group_command_bar} from "src/platform/ui/model/ui-items";
import {formCommand$} from "typeser/commands";
import {callCustomTrigger$} from "src/platform/runtime/custom-trigger-runtime";
import {operationResponseError$} from "src/platform/runtime/operation-messages";
import {confirmObjectAction$} from "src/platform/ui/form/standard-object-actions";
import {Decoration} from "typeser/ui/decoration";

// auto code here:
/*<<MD*/
export type Form = typeof rest_demo_data;
export class rest_demo_data extends md_form {
    declare static readonly render_form_$: typeof FormJSX;
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({code$: 598, description$: "Demo data", route_path$: "demo-data", sites$: [app_site.app$], sub_system$: rest_subsystems.administration_content$, include_in_interface$: sys_include_in_interface.yes$} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>;
}
/*MD>>*/

// custom code here:
function FormJSX(form: FForm<Form>) {
    const {Form$, createMaterializedItems_$} = form
    const {Heading$} = createMaterializedItems_$(sys_ui_f_field_label)
    const {Status$, Feedback$} = createMaterializedItems_$(Decoration)
    const {Actions$} = createMaterializedItems_$(sys_ui_f_group_command_bar)
    const {Fill$, Clear$} = createMaterializedItems_$(sys_ui_f_button)
    let state: rest_setup | undefined
    let busy = false
    function render() {
        const allowed = !busy && !!state?.allowed$
        Fill$.enabled$ = allowed && state?.loaded$ === 0
        Clear$.enabled$ = allowed && !!state?.loaded$
        if (state) Status$.title$ = state.stage$
    }
    async function run(action: "status" | "fill" | "clear") {
        if (busy) return
        busy = true
        render()
        try {
            if (action === "clear" && !await confirmObjectAction$(form,
                "Remove the restaurant demo documents, stock movements and reference data? This cannot be undone.", "Clear demo data")) return
            Feedback$.title$ = action === "clear" ? "Clearing demo data…" :
                action === "fill" ? "Filling demo data…" : "Checking demo data…"
            const reply = await callCustomTrigger$(trigger.rest_load$,rest_setup.adjust_value$({action$:action}))
            if (form.lifetime_signal_$.aborted) return
            if (!reply.ok) throw operationResponseError$({msg:reply.msg},"Demo data operation failed.")
            state = reply.data
            Feedback$.title$ = action === "status" ? "" : action === "fill" ?
                "Demo data added. Reopen any lists you already have open." : "Demo data cleared."
        } catch (error) {
            if (!form.lifetime_signal_$.aborted) Feedback$.title$ = error instanceof Error ? error.message : String(error)
        } finally {
            busy = false
            if (!form.lifetime_signal_$.aborted) render()
        }
    }
    void run("status")
    return <Form$>
        <Heading$ markdown$ title$={"# Demo data\n\nNew schemas include The Quay, a café and roastery with a December 2026 menu, shifts and payroll.\n\nFilling enables alcohol tracking by item. Clearing restores the previous settings and removes the demo only if its records are unchanged and no new records refer to them."}/>
        <Status$/>
        <Actions$ auto_fill$={false} hide_all_actions$>
            <Fill$ command$={formCommand$("Fill demo data",()=>run("fill"))}/>
            <Clear$ command$={formCommand$("Clear demo data",()=>run("clear"))}/>
        </Actions$>
        <Feedback$/>
    </Form$>
}
