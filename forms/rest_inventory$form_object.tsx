import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits} from "../shared-ui/document";
import {sys_ui_f_group_popup, sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_button, sys_ui_f_group_page, sys_ui_f_tree_view, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {entitySelector} from "../shared-ui/entities";
import {withObjectCommandErrors$, persistentEditorParameters$} from "src/platform/ui/form/standard-object-actions";
import {postingTools} from "../shared-ui/posting";
import {preserveKey} from "../shared-ui/lines";
import {md_form, sys_include_in_interface, attr_ref} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields} from "typeser/types";
import type {FForm} from "typeser/ui";
import {type Ref, sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, preview} from "../shared-ui/records";
import {available, difference} from "../shared-ui/cost";
import {copyBranches, originalLot, type StockLine, assigned, stockEditor, renew} from "../shared-ui/stock";
import {rest_inventory, app_site, rest_warehouse, rest_stock_section, rest_series_mode, rest_series, rest_sku, rest_uom, rest_attachment, rest_attachment_owner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_inventory$form_object
export class rest_inventory$form_object extends md_form {
    declare static readonly owner$: typeof rest_inventory
    declare static readonly render_form_$: typeof FormJSX
    declare lot_sku$: Ref<rest_sku>
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_inventory, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 454, description$: "Inventory"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            lot_sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Stock item"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_inventory$form_object extends rest_inventory {
    parameters$: Sys_ui_form_parameters & {main$: rest_inventory}
}

function FormJSX(f: FForm<Form>) {
    const posting=postingTools(application)
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {FillMenu$}=items(sys_ui_f_group_popup)
    const {StockAdd$}=items(sys_ui_f_button)
    const {ComponentsAdd$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const {HeadingFields$, CompanyFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {RefreshBook$,MarkCount$,UnmarkCount$,ClearCount$,FillPeriod$}=items(sys_ui_f_button)
    const {FillBook$}=items(sys_ui_f_button)
    const {Commands$, StockBar$, ComponentsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Organization$, Warehouse$, LotSeries$, LotUom$}=items(sys_ui_f_field_input)
    const {OriginSeparateActs$}=items(sys_ui_f_field_check_box)
    const {LotWarehouse$, LotSourceDocument$, LotSourceSection$, LotSourceSeries$, LotBookQuantity$, LotActualQuantity$, LotSku$}=items(sys_ui_f_field_input)
    const {StockSku$, StockUom$, StockQuantity$, StockBookQuantity$, StockActualQuantity$, ComponentsSku$, ComponentsUom$}=items(sys_ui_f_field_input)
    const {ComponentsCost$, ComponentsActualQuantity$, ComponentsBookQuantity$, GainItem$, LossItem$, Total$, Author$}=items(sys_ui_f_field_input)
    const {ExternalCode$, ExternalSystem$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {SpecifyCost$, Posted$, StockWriteOff$, StockReconciled$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, LotActions$, LotFields$, LotRow1$, LotRow2$}=items(sys_ui_f_group_usual)
    const {LotRow3$, LotRow4$, Detail1$, Extra1$, Extra2$, Extra3$}=items(sys_ui_f_group_usual)
    const {Variance$, StockStatus$}=items(Decoration)
    const {Allocations$}=items(sys_ui_f_table_view<typeof f.allocations$>)
    const {PrevLot$, NextLot$, AddLot$, RemoveLot$, NewLot$, BackLot$, StockSerial$}=items(sys_ui_f_button)
    const {ComponentsSerial$, AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {LotsPage$, StockPage$, ComponentsPage$, DetailsPage$, AdditionalPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {Stock$}=items(sys_ui_f_tree_view<typeof f.stock$>)
    const {Components$}=items(sys_ui_f_table_view<typeof f.components$>)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    function variance(){
        const line=Stock$.current_data$
        const difference=line?line.actual_quantity$-line.book_quantity$:undefined
        Variance$.title$=difference===undefined?"Select an item.":"Selected variance "+difference.toFixed(6)+" · Components "+f.components$.length
    }
    variance()
    f.use$(p.stock$.ver,p.components$.ver,Stock$.path$.current_data$)(variance)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_inventory.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_inventory.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncAttachmentRelated()
    f.use$(p.ref$)(syncAttachmentRelated)
    function familyStock(){
        const row=Stock$.current_data$
        if(!row)return []
        const rows=[row,...row.children.iterate()]
        return rows
    }
    let sourceStock:typeof Stock$.current_data$
    function startStock(fresh:boolean,copy:boolean){
        if(copy)copyBranches(sourceStock,Stock$.current_data$)
        sourceStock=undefined
        if(fresh||copy)renew(familyStock())
        if(copy)StockStatus$.title$="Recheck external links and allocate series for the copy."
    }
    f.use$(Stock$.path$.current_data$)(()=>{
        if(selectedTable===Stock$&&stock.current()?.row!==Stock$.current_data$)void stock.select()
    })
    async function showStock(){
        selectedTable=Stock$
        const line=stockLines().find(l=>l.row===Stock$.current_data$)
        if(!line)throw Error("Select a stock line.")
        origin=Pages$.current_page$
        f.lot_sku$=line.sku
        await stock.select(line)
        if(stock.current()?.row===line.row&&LotActions$.visible$)Pages$.current_page$=LotsPage$
    }
    function familyComponents(){
        const row=Components$.current_data$
        if(!row)return []
        const rows=[row,...row.children.iterate()]
        return rows
    }
    function startComponents(fresh:boolean,copy:boolean){
        if(fresh||copy)renew(familyComponents())
        if(copy)StockStatus$.title$="Recheck external links and allocate series for the copy."
    }
    f.use$(Components$.path$.current_data$)(()=>{
        if(selectedTable===Components$&&stock.current()?.row!==Components$.current_data$)void stock.select()
    })
    async function showComponents(){
        selectedTable=Components$
        const line=stockLines().find(l=>l.row===Components$.current_data$)
        if(!line)throw Error("Select a stock line.")
        origin=Pages$.current_page$
        f.lot_sku$=line.sku
        await stock.select(line)
        if(stock.current()?.row===line.row&&LotActions$.visible$)Pages$.current_page$=LotsPage$
    }
    function stockLines(){
        const lines:StockLine[]=[]
        for(const r of [...f.stock$.iterate()])lines.push({row:r,unitOwner:r,section:rest_stock_section.stock$,sku:r.sku$,unit:r.uom$,amount:r.actual_quantity$,warehouse:f.warehouse$,cost:undefined,book:r.book_quantity$})
        for(const r of [...f.components$.iterate()])lines.push({row:r,unitOwner:r,section:rest_stock_section.components$,sku:r.sku$,unit:r.uom$,amount:r.actual_quantity$,warehouse:f.warehouse$,cost:f.specify_cost$?r.cost$:undefined,book:r.book_quantity$})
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
    f.use$(p.stock$.ver,p.components$.ver)(stock.observe)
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
        row.actual_quantity$=count?0:l.amount;row.book_quantity$=count?0:l.book??0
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
            for(const row of [...f.stock$.iterate()])if(row===line?.row){event.report_table_error_$(Stock$,row,StockSku$,message);return}
            for(const row of [...f.components$.iterate()])if(row===line?.row){event.report_table_error_$(Components$,row,ComponentsSku$,message);return}
            event.report_error_$(p.code$,message)
        })
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
            <FillMenu$ title$="Fill">
                <FillBook$ command$={formCommand$("Fill from stock",async()=>{await withObjectCommandErrors$(f,()=>posting.inventory(f,false),"Fill")})}/>
                <FillPeriod$ command$={formCommand$("Month activity",async()=>{await withObjectCommandErrors$(f,()=>posting.inventory(f,true),"Fill")})}/>
                <RefreshBook$ command$={formCommand$("Refresh book",async()=>{await withObjectCommandErrors$(f,()=>posting.countAction(f,"refresh"),"Inventory")})}/>
            </FillMenu$>
        </Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Code$ data_path$={p.code$} title$="Number"/>
                <Date$ data_path$={p.date$} width$={20}/>
            </Header1$>
            <CompanyFields$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                <Organization$ list_choice_mode$ data_path$={p.organization$} horizontal_stretch$ auto_max_width$={false}/>
            </CompanyFields$>
            <EntityNotice$/>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Warehouse$ data_path$={p.warehouse$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_warehouse,path$:path<typeof rest_warehouse>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
                <SpecifyCost$ data_path$={p.specify_cost$}/>
            </Header2$>
            <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Posted$ data_path$={p.posted$} read_only$/>
                <OriginSeparateActs$ data_path$={p.separate_acts$}/>
            </Header3$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <StockPage$ title$="Stock" vertical_stretch$ horizontal_stretch$ >
            <Stock$ data_path$={p.stock$} use_alternation_row_color$ height_in_table_rows$={8} initial_tree_view_level$={3}  on_row_editor_open$={preserveKey} on_before_add_row$={e=>{sourceStock=e.clone$?Stock$.current_data$:undefined}} on_start_edit$={e=>startStock(e.new_row$,e.clone$)} on_before_delete_row$={e=>{if(stock.dependencies(familyStock())){e.cancel$=true;StockStatus$.title$="Remove linked series, conversions or components first."}}}>
            <StockBar$ command_source$={Stock$}>
                <StockAdd$ command_source$={Stock$} standard_command_key$={keyNames$.add_row$}/>
                <MarkCount$ command$={formCommand$("Reconcile all",async()=>{await withObjectCommandErrors$(f,()=>posting.countAction(f,"check"),"Inventory")})}/>
                <UnmarkCount$ command$={formCommand$("Unmark all",async()=>{await withObjectCommandErrors$(f,()=>posting.countAction(f,"uncheck"),"Inventory")})}/>
                <ClearCount$ command$={formCommand$("Clear counts",async()=>{await withObjectCommandErrors$(f,()=>posting.countAction(f,"reset"),"Inventory")})}/>
                <StockSerial$ command$={formCommand$("Series", ()=>showStock())}/>
            </StockBar$>
            <StockSku$ data_path$={Stock$.rowPath_$.sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="SKU"/>
            <StockUom$ data_path$={Stock$.rowPath_$.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:Stock$.rowPath_$.sku$,change_mode$:"DontChange"}]} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9} title$="Unit"/>
            <StockQuantity$ data_path$={Stock$.rowPath_$.quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <StockWriteOff$ data_path$={Stock$.rowPath_$.write_off$}/>
            <StockReconciled$ data_path$={Stock$.rowPath_$.reconciled$}/>
            <StockBookQuantity$ data_path$={Stock$.rowPath_$.book_quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <StockActualQuantity$ data_path$={Stock$.rowPath_$.actual_quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Stock$>
            </StockPage$>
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
            <LotUom$ data_path$={Allocations$.path$.current_data$!.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:p.lot_sku$,change_mode$:"DontChange"}]} title$="Unit"/>
            </LotRow1$>
            <LotRow2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotWarehouse$ data_path$={Allocations$.path$.current_data$!.warehouse$}/>
            <LotSourceDocument$ data_path$={Allocations$.path$.current_data$!.source_document$}/>
            </LotRow2$>
            <LotRow3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotSourceSection$ data_path$={Allocations$.path$.current_data$!.source_section$}/>
            <LotSourceSeries$ data_path$={Allocations$.path$.current_data$!.source_series$}/>
            </LotRow3$>
            <LotRow4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <LotBookQuantity$ data_path$={Allocations$.path$.current_data$!.book_quantity$}/>
            <LotActualQuantity$ data_path$={Allocations$.path$.current_data$!.actual_quantity$}/>
            </LotRow4$>
            </LotFields$>
            </LotsPage$>
            <ComponentsPage$ title$="Components" vertical_stretch$ horizontal_stretch$ >
            <Components$ data_path$={p.components$} use_alternation_row_color$ height_in_table_rows$={8}  on_row_editor_open$={preserveKey} on_start_edit$={e=>startComponents(e.new_row$,e.clone$)} on_before_delete_row$={e=>{if(stock.dependencies(familyComponents())){e.cancel$=true;StockStatus$.title$="Remove linked series, conversions or components first."}}}>
            <ComponentsBar$ command_source$={Components$}>
                <ComponentsAdd$ command_source$={Components$} standard_command_key$={keyNames$.add_row$}/>
                <ComponentsSerial$ command$={formCommand$("Series", ()=>showComponents())}/>
            </ComponentsBar$>
            <ComponentsSku$ data_path$={Components$.rowPath_$.sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="SKU"/>
            <ComponentsUom$ data_path$={Components$.rowPath_$.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:Components$.rowPath_$.sku$,change_mode$:"DontChange"}]} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9} title$="Unit"/>
            <ComponentsCost$ data_path$={Components$.rowPath_$.cost$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ComponentsActualQuantity$ data_path$={Components$.rowPath_$.actual_quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ComponentsBookQuantity$ data_path$={Components$.rowPath_$.book_quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </Components$>
            </ComponentsPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <GainItem$ data_path$={p.gain_item$} horizontal_stretch$ auto_max_width$={false}/>
                    <LossItem$ data_path$={p.loss_item$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail1$>
            </DetailFields$>
            </DetailsPage$>
            <AdditionalPage$ title$="Exchange" vertical_stretch$ horizontal_stretch$>
                <Extra3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
                    <ExternalSystem$ data_path$={p.external_system$}/>
                    <ExternalCode$ data_path$={p.external_code$}/>
                </Extra3$>
            </AdditionalPage$>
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
        <Variance$/>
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
