import {md_form} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {app_site, rest_setup, trigger} from "../md";
import * as model from "../md";
import {batches, version} from "../setup/plan";
import {sys_ui_f_button, sys_ui_f_field_label, sys_ui_f_group_command_bar} from "src/platform/ui/model/ui-items";
import {formCommand$} from "typeser/commands";
import {callCustomTrigger$} from "src/platform/runtime/custom-trigger-runtime";
import {operationResponseError$} from "src/platform/runtime/operation-messages";
import {formApplicationContext$} from "src/platform/runtime/application-context";
import {gAllOpenForms} from "src/platform/runtime/globals";
import type {RuntimeForm} from "src/platform/ui/form/runtime-form";
import type {app_manager} from "typeser/app-manager";
import {Decoration} from "typeser/ui/decoration";

// auto code here:
/*<<MD*/
export type Form = typeof rest_home;
export class rest_home extends md_form {
    declare static readonly render_form_$: typeof FormJSX;
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({code$: 115, description$: "Home", route_path$: "home", sites$: [app_site.app$], main_home_form$: true} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>;
}
/*MD>>*/

// custom code here:
function FormJSX(form: FForm<Form>) {
    const {Form$, createMaterializedItems_$} = form
    const {Heading$, Status$} = createMaterializedItems_$(sys_ui_f_field_label)
    const {Feedback$} = createMaterializedItems_$(Decoration)
    const {Actions$} = createMaterializedItems_$(sys_ui_f_group_command_bar)
    const {Small$, Large$, Resume$, Pause$, Refresh$} = createMaterializedItems_$(sys_ui_f_button)
    const manager = form.layout_states_$?.manager$ as FForm<typeof app_manager> | undefined
    const init = manager && formApplicationContext$(form)?.init$
    if (manager && init?.application_sites.some(site => site.site_id === 2 && site.request_mode === "www" && new URL(site.url).origin === window.location.origin)) {
        if (init.real_email !== "<undefined>") return <Form$><Heading$ title$="Restaurant demo"/></Form$>
        const {Guest$, Reader$, Writer$, Editor$} = createMaterializedItems_$(sys_ui_f_button)
        const role = init.email === "reader@example.invalid" ? "Reader E1" :
            init.email === "mixed@example.invalid" ? "Writer E2" :
            init.email === "editor@example.invalid" ? "Reference editor" : "Guest"
        const choose = (title: string, account?: string) => formCommand$(title, async () => {
            const pending = Array.from(gAllOpenForms as Set<RuntimeForm<any>>).some(open =>
                open.layout_states_$.manager$ === manager && (open.modified$ || open.layout_states_$.blocked$ ||
                    open.row_pending_$() || open.fill_check_state_$.check_request$ || open.fill_check_state_$.accept_request$))
            if (pending || manager.long_operation_active$) {
                Status$.title$ = "Finish pending work and discard unsaved edits before switching."
                return
            }
            if (!manager.navigate_$ || !await manager.navigate_$("/home")) return
            const url = new URL("/home",window.location.origin)
            if (account) url.searchParams.set("by_user",account+"@example.invalid")
            window.location.assign(url.href)
        })
        return <Form$>
            <Heading$ markdown$ title$={"# Restaurant\n\nActing as " + role}/>
            <Actions$ auto_fill$={false} hide_all_actions$>
                <Guest$ command$={choose("Guest")}/>
                <Reader$ command$={choose("Reader E1","reader")}/>
                <Writer$ command$={choose("Writer E2","mixed")}/>
                <Editor$ command$={choose("Reference editor","editor")}/>
            </Actions$>
            <Status$ markdown$/>
        </Form$>
    }
    let state: rest_setup | undefined
    let busy = false
    let paused = false
    function render() {
        const allowed = !busy && !!state?.allowed$
        const pending = !!state && state.loaded$ > 0 && state.loaded$ < state.planned$
        Small$.enabled$ = allowed && (!pending || !state?.large$)
        Large$.enabled$ = allowed && (!pending || !!state?.large$)
        Resume$.enabled$ = allowed && pending
        Pause$.enabled$ = busy && !paused
        Refresh$.enabled$ = !busy
        if (!state) return
        const name = state.large$ ? "Large" : "Small"
        Status$.title$ = state.allowed$
            ? [name, state.revision$, state.stage$, state.loaded$ + " of " + state.planned$ + " records",
                pending ? "Resume available" : ""].filter(Boolean).join(" · ")
            : state.stage$
    }
    async function request(large=false, batch=0, payload="") {
        const input = rest_setup.adjust_value$({large$:large, batch$:batch, payload$:payload,
            expected$:state?.loaded$ ?? 0, revision$:version})
        const reply = await callCustomTrigger$(trigger.rest_load$,input)
        if (!reply.ok) throw operationResponseError$({msg:reply.msg},"Initial setup failed.")
        state = reply.data
        if (!form.lifetime_signal_$.aborted) render()
        return state
    }
    async function run(large?:boolean) {
        if (busy) return
        busy = true
        paused = false
        Feedback$.title$ = "Reading server status…"
        render()
        try {
            const initial = await request()
            if (form.lifetime_signal_$.aborted) return
            Feedback$.title$ = ""
            if (large===undefined || !initial.allowed$) return
            let chunk = 0
            for (const payload of batches(model,large)) {
                if (paused || form.lifetime_signal_$.aborted) break
                Feedback$.title$ = (++chunk <= initial.batch$ ? "Verifying" : "Loading") + " batch " + chunk + "…"
                await request(large,chunk,payload)
            }
            if (!form.lifetime_signal_$.aborted) Feedback$.title$ = paused ? "Paused after a confirmed batch."
                : !large && initial.large$ ? "Small is already included in Large." : "All records confirmed."
        } catch (error) {
            if (form.lifetime_signal_$.aborted) return
            Feedback$.title$ = error instanceof Error ? error.message : String(error)
            try { await request() }
            catch { state=undefined; Status$.title$="Server status unavailable. Refresh before resuming." }
        } finally {
            busy = false
            if (!form.lifetime_signal_$.aborted) render()
        }
    }
    void run()
    return <Form$>
        <Heading$ markdown$ title$={"# Restaurant\n\n## Initial setup\n\nSmall covers January 2025 with 60 items and 40 unposted documents. Large includes Small and covers 2025 with 3,600 items and 10,000 unposted documents. Repeating a load verifies saved records."}/>
        <Status$ markdown$/>
        <Actions$ auto_fill$={false} hide_all_actions$>
            <Small$ command$={formCommand$("Load small data",()=>run(false))}/>
            <Large$ command$={formCommand$("Load large data",()=>run(true))}/>
            <Resume$ command$={formCommand$("Resume",()=>run(state?.large$))}/>
            <Pause$ command$={formCommand$("Pause",()=>{paused=true; render()})}/>
            <Refresh$ command$={formCommand$("Refresh status",()=>run())}/>
        </Actions$>
        <Feedback$/>
    </Form$>
}
