import {md_form} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {app_site} from "../md";
import {sys_ui_f_button, sys_ui_f_field_label, sys_ui_f_group_command_bar} from "src/platform/ui/model/ui-items";
import {formCommand$} from "typeser/commands";
import {formApplicationContext$} from "src/platform/runtime/application-context";
import {gAllOpenForms} from "src/platform/runtime/globals";
import type {RuntimeForm} from "src/platform/ui/form/runtime-form";
import type {app_manager} from "typeser/app-manager";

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
    const {Actions$} = createMaterializedItems_$(sys_ui_f_group_command_bar)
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
    return <Form$>
        <Heading$ markdown$ title$={"# Restaurant\n\n## Kitchen & service\n\nStart with **Recipe** to see ingredients and yields. Follow a batch from a supplier receipt to preparation, then check its sales and remaining stock."}/>
    </Form$>
}
