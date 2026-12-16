import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {isEmptyRef$} from "typeser/ref";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_field_check_box, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {available} from "../shared-ui/cost";
import {sum} from "../shared-ui/lines";
import {rest_work_schedule, app_site} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_work_schedule$form_object
export class rest_work_schedule$form_object extends md_form {
    declare static readonly owner$: typeof rest_work_schedule
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_work_schedule, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 477, description$: "Work schedule"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_work_schedule$form_object extends rest_work_schedule {
    parameters$: Sys_ui_form_parameters & {main$: rest_work_schedule}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, DaysBar$}=items(sys_ui_f_group_command_bar)
    const {Description$, Code$, DaysShiftType$}=items(sys_ui_f_field_input)
    const {Header1$, Detail1$}=items(sys_ui_f_group_usual)
    const {Duration$}=items(Decoration)
    const {Days$}=items(sys_ui_f_table_view<typeof f.days$>)
    const {DaysPage$, DetailsPage$}=items(sys_ui_f_group_page)
    const {RollingSchedule$}=items(sys_ui_f_field_check_box)
    const {Pages$}=items(sys_ui_f_group_pages)
    let token=0
    async function duration(){
        const request=++token
        const rows=[...f.days$],current=Days$.current_data$
        Duration$.title$="Reading shift durations…"
        try{
            const types=[...new Set(rows.map(r=>r.shift_type$).filter(t=>!isEmptyRef$(t)))]
            const values=new Map(await Promise.all(types.map(async t=>[t,(await t.get_object_$().then(available)).hours$] as const)))
            if(request===token)Duration$.title$="Shift "+(current?values.get(current.shift_type$)??"—":"—")+" h · Cycle "+sum(rows,r=>values.get(r.shift_type$)??0)+" h"
        }catch{if(request===token)Duration$.title$="Shift duration unavailable."}
    }
    void duration()
    f.use$(p.days$.ver,Days$.path$.current_data$)(duration)
    return <Form$ auto_fill_check$>
        <Commands$></Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Description$ data_path$={p.description$} horizontal_stretch$ auto_max_width$={false}/>
                <Code$ data_path$={p.code$}/>
            </Header1$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <RollingSchedule$ data_path$={p.rolling_schedule$}/>
                </Detail1$>
            </DetailFields$>
            </DetailsPage$>
            <DaysPage$ title$="Days" vertical_stretch$ horizontal_stretch$ >
            <Days$ data_path$={p.days$} use_alternation_row_color$ height_in_table_rows$={8} >
            <DaysBar$ command_source$={Days$}></DaysBar$>
            <DaysShiftType$ data_path$={Days$.rowPath_$.shift_type$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Days$>
            </DaysPage$>
        </Pages$>
        <Duration$/>
    </Form$>
}
