import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_column_edit_mode, ui_enum_child_form_items_group, ui_enum_form_item_title_location, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {rest_position, app_site} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_position$form_object
export class rest_position$form_object extends md_form {
    declare static readonly owner$: typeof rest_position
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_position, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 476, description$: "Position"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_position$form_object extends rest_position {
    parameters$: Sys_ui_form_parameters & {main$: rest_position}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, ChecksBar$, ExpensesBar$}=items(sys_ui_f_group_command_bar)
    const {Description$, Code$, ChecksInspection$, ExpensesPartner$, ExpensesExpenseItem$, Parent$, Rate$}=items(sys_ui_f_field_input)
    const {Salary$, ExpenseItem$}=items(sys_ui_f_field_input)
    const {Header1$, Detail1$, Detail2$}=items(sys_ui_f_group_usual)
    const {Checks$}=items(sys_ui_f_table_view<typeof f.checks$>)
    const {ChecksPage$, ExpensesPage$, DetailsPage$}=items(sys_ui_f_group_page)
    const {Expenses$}=items(sys_ui_f_table_view<typeof f.expenses$>)
    const {Pages$}=items(sys_ui_f_group_pages)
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
                    <Parent$ data_path$={p.parent$} horizontal_stretch$ auto_max_width$={false}/>
                    <Rate$ data_path$={p.rate$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Salary$ data_path$={p.salary$} horizontal_stretch$ auto_max_width$={false}/>
                    <ExpenseItem$ data_path$={p.expense_item$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail2$>
            </DetailFields$>
            </DetailsPage$>
            <ChecksPage$ title$="Checks" vertical_stretch$ horizontal_stretch$ >
            <Checks$ data_path$={p.checks$} use_alternation_row_color$ height_in_table_rows$={8} >
            <ChecksBar$ command_source$={Checks$}></ChecksBar$>
            <ChecksInspection$ data_path$={Checks$.rowPath_$.inspection$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Checks$>
            </ChecksPage$>
            <ExpensesPage$ title$="Expenses" vertical_stretch$ horizontal_stretch$ >
            <Expenses$ data_path$={p.expenses$} use_alternation_row_color$ height_in_table_rows$={8} >
            <ExpensesBar$ command_source$={Expenses$}></ExpensesBar$>
            <ExpensesPartner$ data_path$={Expenses$.rowPath_$.partner$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <ExpensesExpenseItem$ data_path$={Expenses$.rowPath_$.expense_item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Expenses$>
            </ExpensesPage$>
        </Pages$>
    </Form$>
}
