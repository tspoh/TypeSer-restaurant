import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_column_edit_mode} from "typeser/ui-enums";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {rest_cash_flow_item, app_site} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_cash_flow_item$form_object
export class rest_cash_flow_item$form_object extends md_form {
    declare static readonly owner$: typeof rest_cash_flow_item
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_cash_flow_item, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 478, description$: "Cash flow item"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_cash_flow_item$form_object extends rest_cash_flow_item {
    parameters$: Sys_ui_form_parameters & {main$: rest_cash_flow_item}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Commands$, CashOperationsBar$, ExpensesBar$}=items(sys_ui_f_group_command_bar)
    const {Description$, Code$, CashOperationsCashOperation$, ExpensesExpenseItem$, Parent$, Direction$, Activity$}=items(sys_ui_f_field_input)
    const {Header1$, Detail1$, Detail2$}=items(sys_ui_f_group_usual)
    const {CashOperations$}=items(sys_ui_f_table_view<typeof f.cash_operations$>)
    const {CashOperationsPage$, ExpensesPage$, DetailsPage$}=items(sys_ui_f_group_page)
    const {Expenses$}=items(sys_ui_f_table_view<typeof f.expenses$>)
    const {Pages$}=items(sys_ui_f_group_pages)
    return <Form$ auto_fill_check$>
        <Commands$></Commands$>
        <Header1$ horizontal_stretch$ >
        <Description$ data_path$={p.description$}/>
        <Code$ data_path$={p.code$}/>
        </Header1$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <Detail1$ horizontal_stretch$ >
            <Parent$ data_path$={p.parent$}/>
            <Direction$ data_path$={p.direction$}/>
            </Detail1$>
            <Detail2$ horizontal_stretch$ >
            <Activity$ data_path$={p.activity$}/>
            </Detail2$>
            </DetailsPage$>
            <CashOperationsPage$ title$="Cash operations" vertical_stretch$ horizontal_stretch$ >
            <CashOperations$ data_path$={p.cash_operations$} use_alternation_row_color$ height_in_table_rows$={8} >
            <CashOperationsBar$ command_source$={CashOperations$}></CashOperationsBar$>
            <CashOperationsCashOperation$ data_path$={CashOperations$.rowPath_$.cash_operation$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </CashOperations$>
            </CashOperationsPage$>
            <ExpensesPage$ title$="Expenses" vertical_stretch$ horizontal_stretch$ >
            <Expenses$ data_path$={p.expenses$} use_alternation_row_color$ height_in_table_rows$={8} >
            <ExpensesBar$ command_source$={Expenses$}></ExpensesBar$>
            <ExpensesExpenseItem$ data_path$={Expenses$.rowPath_$.expense_item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </Expenses$>
            </ExpensesPage$>
        </Pages$>
    </Form$>
}
