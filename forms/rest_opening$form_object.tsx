import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../shared-ui/document";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {entitySelector} from "../shared-ui/entities";
import {withObjectCommandErrors$, persistentEditorParameters$, confirmObjectAction$} from "src/platform/ui/form/standard-object-actions";
import {postingTools} from "../shared-ui/posting";
import {preserveKey} from "../shared-ui/lines";
import {md_form, sys_include_in_interface, attr_ref} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields} from "typeser/types";
import type {FForm} from "typeser/ui";
import {type Ref, sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_button, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, preview} from "../shared-ui/records";
import {available} from "../shared-ui/cost";
import {originalLot, type StockLine, assigned, stockEditor, renew} from "../shared-ui/stock";
import {rest_opening, app_site, rest_warehouse, rest_opening_operation, rest_stock_section, rest_series_mode, rest_series, rest_sku, rest_uom, rest_attachment, rest_attachment_owner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_opening$form_object
export class rest_opening$form_object extends md_form {
    declare static readonly owner$: typeof rest_opening
    declare static readonly render_form_$: typeof FormJSX
    declare lot_sku$: Ref<rest_sku>
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_opening, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 451, description$: "Opening"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            lot_sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Stock item"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_opening$form_object extends rest_opening {
    parameters$: Sys_ui_form_parameters & {main$: rest_opening}
}

function FormJSX(f: FForm<Form>) {
    const posting=postingTools(application)
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {GoodsAdd$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const {HeadingFields$, CompanyFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, GoodsBar$, PartnerBalancesBar$, CashBalancesBar$, EmployeeBalancesBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Operation$, Enterprise$, Organization$, Warehouse$, Currency$}=items(sys_ui_f_field_input)
    const {LotSeries$, LotQuantity$, LotUom$, LotWarehouse$, LotSourceDocument$, LotSourceSection$, LotSourceSeries$}=items(sys_ui_f_field_input)
    const {LotSku$, GoodsSku$, GoodsUom$, GoodsQuantity$, GoodsAmount$, GoodsCustomsNumber$, GoodsImporter$}=items(sys_ui_f_field_input)
    const {GoodsSupplier$, PartnerBalancesPartner$, PartnerBalancesAmount$, PartnerBalancesItem$, CashBalancesCashLocation$, CashBalancesCurrency$, CashBalancesAmount$}=items(sys_ui_f_field_input)
    const {CashBalancesCurrencyAmount$, EmployeeBalancesEmployee$, EmployeeBalancesDepartment$, EmployeeBalancesAmount$, EmployeeBalancesAccrualPeriod$, Total$, PartnerType$}=items(sys_ui_f_field_input)
    const {Author$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {Posted$, GoodsManufacturer$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, LotActions$, LotFields$, LotRow1$, LotRow2$}=items(sys_ui_f_group_usual)
    const {LotRow3$, LotRow4$, Detail1$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Allocations$}=items(sys_ui_f_table_view<typeof f.allocations$>)
    const {PrevLot$, NextLot$, AddLot$, RemoveLot$, NewLot$, BackLot$, GoodsSerial$}=items(sys_ui_f_button)
    const {AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {LotsPage$, GoodsPage$, PartnerBalancesPage$, CashBalancesPage$, EmployeeBalancesPage$, DetailsPage$}=items(sys_ui_f_group_page)
    const {AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {StockStatus$}=items(Decoration)
    const {Goods$}=items(sys_ui_f_table_view<typeof f.goods$>)
    const {PartnerBalances$}=items(sys_ui_f_table_view<typeof f.partner_balances$>)
    const {CashBalances$}=items(sys_ui_f_table_view<typeof f.cash_balances$>)
    const {EmployeeBalances$}=items(sys_ui_f_table_view<typeof f.employee_balances$>)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    const kinds=rest_opening_operation
    let previous=f.operation$
    function showMode(){
        GoodsPage$.visible$=sameRef$(previous,kinds.goods$)
        PartnerBalancesPage$.visible$=sameRef$(previous,kinds.partner_balances$)
        CashBalancesPage$.visible$=sameRef$(previous,kinds.cash_balances$)
        EmployeeBalancesPage$.visible$=sameRef$(previous,kinds.employee_balances$)||sameRef$(previous,kinds.advance_balances$)
        EmployeeBalancesAccrualPeriod$.visible$=sameRef$(previous,kinds.employee_balances$)
    }
    showMode()
    async function opening(){
        const next=f.operation$
        if(sameRef$(next,previous))return
        const rows=[f.goods$,f.partner_balances$,f.cash_balances$,f.employee_balances$,f.allocations$]
        if(rows.some(r=>r.length)){
            f.operation$=previous
            if(!await confirmObjectAction$(f,["Goods","Partners","Cash","Employees","Series"].map((v,i)=>v+": "+rows[i].length).join("\n"),"Clear opening balances?"))return
            for(const r of rows)r.clear()
        }
        previous=next
        f.operation$=next
        showMode()
    }
    f.use$(p.operation$)(opening)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_opening.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_opening.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    function familyGoods(){
        const row=Goods$.current_data$
        if(!row)return []
        const rows=[row,...row.children.iterate()]
        return rows
    }
    function startGoods(fresh:boolean,copy:boolean){
        if(fresh||copy)renew(familyGoods())
        if(copy)StockStatus$.title$="Recheck external links and allocate series for the copy."
    }
    f.use$(Goods$.path$.current_data$)(()=>{
        if(selectedTable===Goods$&&stock.current()?.row!==Goods$.current_data$)void stock.select()
    })
    async function showGoods(){
        selectedTable=Goods$
        const line=stockLines().find(l=>l.row===Goods$.current_data$)
        if(!line)throw Error("Select a stock line.")
        origin=Pages$.current_page$
        f.lot_sku$=line.sku
        await stock.select(line)
        if(stock.current()?.row===line.row&&LotActions$.visible$)Pages$.current_page$=LotsPage$
    }
    function stockLines(){
        const lines:StockLine[]=[]
        for(const r of [...f.goods$.iterate()])lines.push({row:r,unitOwner:r,section:rest_stock_section.goods$,sku:r.sku$,unit:r.uom$,amount:r.quantity$,warehouse:f.warehouse$,cost:r.amount$})
        return lines
    }
    let origin:typeof Pages$.current_page$
    let selectedTable:object|undefined
    const stock=stockEditor({rest_series_mode,rest_stock_section},stockLines,f.allocations$,[],(message,visible,lot)=>{
        StockStatus$.title$=message
        LotsPage$.visible$=visible
        LotActions$.visible$=visible
        LotFields$.visible$=!!lot
        Allocations$.current_row$=[...f.allocations$].find(r=>r===lot)
    })
    void stock.select()
    if(isEmptyRef$(f.parameters$.main$.ref$))stock.initializeCopy()
    stock.observe()
    f.use$(p.goods$.ver)(stock.observe)
    f.use$(p.allocations$.ver)(()=>{void stock.refresh()})
    function addLot(){
        const l=stock.current()
        if(!l||!stockLines().some(r=>r.row===l.row))throw Error("Select a current stock line.")
        if(!assigned(l.row.line_key$))l.row.line_key$=crypto.randomUUID()
        const count=stock.lots(l).length
        const offset=count-Math.max(0,stock.lots(l).findIndex(a=>a===Allocations$.current_data$))
        const row=f.allocations$.addLast()
        row.line_key$=l.row.line_key$
        row.section$=rest_stock_section.getRef$(l.section.ref$.ref_guid_$)
        row.warehouse$=l.warehouse
        row.uom$=l.unit
        row.quantity$=count?0:l.amount
        f.modified$=true
        return stock.select({...l},offset)
    }
    async function removeLot(){
        const row=Allocations$.current_data$
        if(!row)return
        await preview(f,"Remove allocation?",["Recheck the quantity and any conversions."],()=>{row.delete();f.modified$=true})
    }
    const {LinkLot$}=items(sys_ui_f_button)
    const {BookStock$}=items(sys_ui_f_button)
    async function linkLot(){
        const selected=Allocations$.current_data$
        if(!selected)throw Error("Select an allocation first.")
        const {code,row}=await originalLot(selected)
        if(selected!==Allocations$.current_data$)return
        await preview(f,"Set source line?",[code+" · "+row.series$+" · "+row.warehouse$],()=>{
            selected.source_line$=row.line_key$
            selected.source_series$=row.series$
            selected.source_section$=row.section$
            f.modified$=true
        })
    }
    async function newSeries(){
        if(isEmptyRef$(f.lot_sku$))return
        const draft=rest_series.create_new_$()
        draft.owner$=f.lot_sku$
        await rest_series.main_object_form$.open_$(persistentEditorParameters$(draft,f))
    }
    const {EntityNotice$}=items(Decoration)
    const entities=entitySelector(application,f,Organization$,EntityNotice$,()=>isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.enterprise$,p.organization$,p.ref$)(entities.refresh)
    const applyAuthor=edits.author({target:f,fields:{department:false,organization:true,warehouse:true,source:false}})
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        if(!await edits.finish()){event.report_error_$(p.code$,"Check the changed fields before saving.");return}
        const problem=await entities.check()
        if(problem)event.report_error_$(p.enterprise$,problem)
        if(!isEmptyRef$(f.warehouse$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.warehouse$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.warehouse$,"Different enterprise.")
        await stock.validate((line,message)=>{
            for(const row of [...f.goods$.iterate()])if(row===line?.row){event.report_table_error_$(Goods$,row,GoodsSku$,message);return}
            event.report_error_$(p.code$,message)
        })
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
        </Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Code$ data_path$={p.code$} title$="Number"/>
                <Date$ data_path$={p.date$} width$={20}/>
                <Operation$ data_path$={p.operation$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
            <CompanyFields$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                <Organization$ list_choice_mode$ data_path$={p.organization$} horizontal_stretch$ auto_max_width$={false}/>
            </CompanyFields$>
            <EntityNotice$/>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Warehouse$ data_path$={p.warehouse$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_warehouse,path$:path<typeof rest_warehouse>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
            <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Currency$ data_path$={p.currency$} horizontal_stretch$ auto_max_width$={false}/>
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header3$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <GoodsPage$ title$="Goods" vertical_stretch$ horizontal_stretch$ >
            <Goods$ data_path$={p.goods$} use_alternation_row_color$ height_in_table_rows$={8}  on_row_editor_open$={preserveKey} on_start_edit$={e=>startGoods(e.new_row$,e.clone$)} on_before_delete_row$={e=>{if(stock.dependencies(familyGoods())){e.cancel$=true;StockStatus$.title$="Remove linked series, conversions or components first."}}}>
            <GoodsBar$ command_source$={Goods$}>
                <GoodsAdd$ command_source$={Goods$} standard_command_key$={keyNames$.add_row$}/>
                <GoodsSerial$ command$={formCommand$("Series", ()=>showGoods())}/>
            </GoodsBar$>
            <GoodsSku$ data_path$={Goods$.rowPath_$.sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="SKU"/>
            <GoodsUom$ data_path$={Goods$.rowPath_$.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:Goods$.rowPath_$.sku$,change_mode$:"DontChange"}]} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9} title$="Unit"/>
            <GoodsQuantity$ data_path$={Goods$.rowPath_$.quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsAmount$ data_path$={Goods$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsCustomsNumber$ data_path$={Goods$.rowPath_$.customs_number$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsImporter$ data_path$={Goods$.rowPath_$.importer$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <GoodsSupplier$ data_path$={Goods$.rowPath_$.supplier$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <GoodsManufacturer$ data_path$={Goods$.rowPath_$.manufacturer$}/>
            </Goods$>
            </GoodsPage$>
            <LotsPage$ title$="Series" vertical_stretch$ horizontal_stretch$ >
            <Allocations$ data_path$={p.allocations$} visible$={false}/>
            <LotSku$ data_path$={p.lot_sku$} read_only$/>
            <LotActions$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
            <PrevLot$ command$={formCommand$("Previous", ()=>stock.select(stock.current(),-1))}/>
            <NextLot$ command$={formCommand$("Next", ()=>stock.select(stock.current(),1))}/>
            <AddLot$ command$={formCommand$("Add allocation", addLot)}/>
            <RemoveLot$ command$={formCommand$("Remove allocation", removeLot)}/>
            <NewLot$ command$={formCommand$("New series", newSeries)}/>
            <BookStock$ command$={formCommand$("Book stock",async()=>{await withObjectCommandErrors$(f,()=>posting.stockValue(f,stockLines()),"Fill")})}/>
            <LinkLot$ command$={formCommand$("Link source line",linkLot)}/>
            <BackLot$ command$={formCommand$("Back to line", ()=>{if(origin)Pages$.current_page$=origin})}/>
            </LotActions$>
            <LotFields$ horizontal_stretch$>
            <LotRow1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotSeries$ data_path$={Allocations$.path$.current_data$!.series$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_series,path$:path<typeof rest_series>().owner$}},source$:p.lot_sku$,change_mode$:"DontChange"}]}/>
            <LotQuantity$ data_path$={Allocations$.path$.current_data$!.quantity$}/>
            </LotRow1$>
            <LotRow2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotUom$ data_path$={Allocations$.path$.current_data$!.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:p.lot_sku$,change_mode$:"DontChange"}]} title$="Unit"/>
            <LotWarehouse$ data_path$={Allocations$.path$.current_data$!.warehouse$}/>
            </LotRow2$>
            <LotRow3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotSourceDocument$ data_path$={Allocations$.path$.current_data$!.source_document$}/>
            <LotSourceSection$ data_path$={Allocations$.path$.current_data$!.source_section$}/>
            </LotRow3$>
            <LotRow4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotSourceSeries$ data_path$={Allocations$.path$.current_data$!.source_series$}/>
            </LotRow4$>
            </LotFields$>
            </LotsPage$>
            <PartnerBalancesPage$ title$="Partner balances" vertical_stretch$ horizontal_stretch$ >
            <PartnerBalances$ data_path$={p.partner_balances$} use_alternation_row_color$ height_in_table_rows$={8} >
            <PartnerBalancesBar$ command_source$={PartnerBalances$}></PartnerBalancesBar$>
            <PartnerBalancesPartner$ data_path$={PartnerBalances$.rowPath_$.partner$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <PartnerBalancesAmount$ data_path$={PartnerBalances$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <PartnerBalancesItem$ data_path$={PartnerBalances$.rowPath_$.item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            </PartnerBalances$>
            </PartnerBalancesPage$>
            <CashBalancesPage$ title$="Cash balances" vertical_stretch$ horizontal_stretch$ >
            <CashBalances$ data_path$={p.cash_balances$} use_alternation_row_color$ height_in_table_rows$={8} >
            <CashBalancesBar$ command_source$={CashBalances$}></CashBalancesBar$>
            <CashBalancesCashLocation$ data_path$={CashBalances$.rowPath_$.cash_location$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <CashBalancesCurrency$ data_path$={CashBalances$.rowPath_$.currency$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <CashBalancesAmount$ data_path$={CashBalances$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <CashBalancesCurrencyAmount$ data_path$={CashBalances$.rowPath_$.currency_amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </CashBalances$>
            </CashBalancesPage$>
            <EmployeeBalancesPage$ title$="Employee balances" vertical_stretch$ horizontal_stretch$ >
            <EmployeeBalances$ data_path$={p.employee_balances$} use_alternation_row_color$ height_in_table_rows$={8} >
            <EmployeeBalancesBar$ command_source$={EmployeeBalances$}></EmployeeBalancesBar$>
            <EmployeeBalancesEmployee$ data_path$={EmployeeBalances$.rowPath_$.employee$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={22}/>
            <EmployeeBalancesDepartment$ data_path$={EmployeeBalances$.rowPath_$.department$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <EmployeeBalancesAmount$ data_path$={EmployeeBalances$.rowPath_$.amount$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <EmployeeBalancesAccrualPeriod$ data_path$={EmployeeBalances$.rowPath_$.accrual_period$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </EmployeeBalances$>
            </EmployeeBalancesPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <PartnerType$ data_path$={p.partner_type$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
            </DetailFields$>
            </DetailsPage$>
            <AttachmentRelatedPage$ title$="Attachments" vertical_stretch$ horizontal_stretch$ >
            <AttachmentRelated$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$
                row_actions_show_type$={ui_enum_row_actions_show_type.dont_show$}
                on_create_object$={draft=>{
                    if(draft instanceof rest_attachment)draft.owner$=rest_attachment_owner.adjust_value$(f.parameters$.main$.ref$)
                }}>
                <AttachmentRelatedBar$ command_source$={AttachmentRelated$} auto_fill$={false}>
                    <AttachmentRelatedNew$ command_source$={AttachmentRelated$} standard_command_key$={keyNames$.add_catalog$} title$="Add"/>
                    <AttachmentRelatedOpen$ command$={formCommand$("Open", ()=>AttachmentRelated$.open_current_row_$())}/>
                </AttachmentRelatedBar$>
            </AttachmentRelated$>
            </AttachmentRelatedPage$>
        </Pages$>
        <StockStatus$/>
        <Extra1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} child_items_width$={ui_enum_child_form_items_width.equal$} representation$={ui_enum_usual_group_representation.normal_separation$} horizontal_stretch$>
            <Author$ on_change$={applyAuthor} data_path$={p.author$} horizontal_stretch$/>
            <Editor$ data_path$={p.editor$} horizontal_stretch$/>
            <Total$ data_path$={p.total$} width$={15}/>
        </Extra1$>
        <Extra2$ child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <Comment$ data_path$={p.comment$} horizontal_stretch$ auto_max_width$={false}/>
        </Extra2$>
    </Form$>
}
