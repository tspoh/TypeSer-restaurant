import {entitySelector} from "../shared-ui/entities";
import * as application from "../md";
import {rest_dividends,app_site} from "../md";
import {md_form,sys_include_in_interface} from "typeser";
import type {MdModelClassSpec,SpecStatic,SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {sys_ui_f_group_command_bar,sys_ui_f_field_input,sys_ui_f_field_check_box,sys_ui_f_group_usual,sys_ui_f_button,sys_ui_f_table_view} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import {profileDefaults} from "../shared-ui/records";

// auto code here:
/*<<MD*/
export type Form = typeof rest_dividends$form_object
export class rest_dividends$form_object extends md_form {
    declare static readonly owner$: typeof rest_dividends
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_dividends, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 544, description$: "Dividends"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_dividends$form_object extends rest_dividends {
    parameters$: Sys_ui_form_parameters & {main$: rest_dividends}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Commands$,AccrualsBar$}=items(sys_ui_f_group_command_bar)
    const {Profile$}=items(sys_ui_f_button)
    const {Header$,Payment$,Additional$}=items(sys_ui_f_group_usual)
    const {Code$,Date$,Enterprise$,Organization$,PaymentDate$,Total$,Founder$,Amount$,Author$,Editor$,Comment$}=items(sys_ui_f_field_input)
    const {Posted$,Management$}=items(sys_ui_f_field_check_box)
    const {Accruals$}=items(sys_ui_f_table_view<typeof f.accruals$>)
    Profile$.visible$=isEmptyRef$(f.parameters$.main$.ref$)
    f.use$(p.ref$)(()=>{Profile$.visible$=isEmptyRef$(f.parameters$.main$.ref$)})
    const {EntityNotice$}=items(Decoration)
    const entities=entitySelector(application,f,Organization$,EntityNotice$,()=>isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.enterprise$,p.organization$,p.ref$)(entities.refresh)
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        const problem=await entities.check()
        if(problem)event.report_error_$(p.enterprise$,problem)
    }}>
        <Commands$>
            <Profile$ command$={formCommand$("Author defaults",()=>profileDefaults(f,{department:false,organization:true,warehouse:false,source:false},application))}/>
        </Commands$>
        <Header$ horizontal_stretch$>
            <Code$ data_path$={p.code$}/>
            <Date$ data_path$={p.date$}/>
            <Enterprise$ data_path$={p.enterprise$}/>
            <Organization$ list_choice_mode$ data_path$={p.organization$}/>
        <EntityNotice$/>
        </Header$>
        <Payment$ horizontal_stretch$>
            <PaymentDate$ data_path$={p.payment_date$}/>
            <Management$ data_path$={p.management_enabled$}/>
            <Posted$ data_path$={p.posted$} read_only$/>
            <Total$ data_path$={p.total$}/>
        </Payment$>
        <Accruals$ data_path$={p.accruals$} vertical_stretch$ horizontal_stretch$>
            <AccrualsBar$ command_source$={Accruals$}/>
            <Founder$ data_path$={Accruals$.rowPath_$.founder$}/>
            <Amount$ data_path$={Accruals$.rowPath_$.amount$}/>
        </Accruals$>
        <Additional$ horizontal_stretch$>
            <Author$ data_path$={p.author$}/>
            <Editor$ data_path$={p.editor$} read_only$/>
            <Comment$ data_path$={p.comment$}/>
        </Additional$>
    </Form$>
}
