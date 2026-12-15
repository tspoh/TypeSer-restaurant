import {entitySelector} from "../shared-ui/entities";
import * as application from "../md";
import {withObjectCommandErrors$} from "src/platform/ui/form/standard-object-actions";
import {postingTools} from "../shared-ui/posting";
import {md_form, sys_include_in_interface, attr_ref} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields} from "typeser/types";
import type {FForm} from "typeser/ui";
import {type Ref, sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_table_view, sys_ui_f_button, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_child_form_items_group, ui_enum_column_edit_mode} from "typeser/ui-enums";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {persistentEditorParameters$} from "src/platform/ui/form/standard-object-actions";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records, preview, profileDefaults} from "../shared-ui/records";
import {available, money} from "../shared-ui/cost";
import {originalLot, type StockLine, assigned, stockEditor, renew} from "../shared-ui/stock";
import {preserveKey, sum} from "../shared-ui/lines";
import {rest_transfer, app_site, rest_warehouse, rest_stock_section, rest_series_mode, rest_series, rest_sku, rest_uom, rest_attachment, rest_attachment_owner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_transfer$form_object
export class rest_transfer$form_object extends md_form {
    declare static readonly owner$: typeof rest_transfer
    declare static readonly render_form_$: typeof FormJSX
    declare lot_sku$: Ref<rest_sku>
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_transfer, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 450, description$: "Transfer"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            lot_sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Stock item"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_transfer$form_object extends rest_transfer {
    parameters$: Sys_ui_form_parameters & {main$: rest_transfer}
}

function FormJSX(f: FForm<Form>) {
    const posting=postingTools(application)
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {PostingDetails$}=items(sys_ui_f_button)
    const {Commands$, GoodsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Organization$, SourceWarehouse$, DestinationWarehouse$, LotSeries$}=items(sys_ui_f_field_input)
    const {OriginReceipt$}=items(sys_ui_f_field_input)
    const {LotQuantity$, LotUom$, LotWarehouse$, LotSourceDocument$, LotSourceSection$, LotSourceSeries$, LotSku$}=items(sys_ui_f_field_input)
    const {GoodsSku$, GoodsUom$, GoodsQuantity$, GoodsCost$, Author$, ExternalCode$, ExternalSystem$}=items(sys_ui_f_field_input)
    const {Editor$, Comment$}=items(sys_ui_f_field_input)
    const {SpecifyCost$, Posted$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, LotActions$, LotFields$, LotRow1$, LotRow2$}=items(sys_ui_f_group_usual)
    const {LotRow3$, LotRow4$, Extra1$, Extra2$, Extra3$}=items(sys_ui_f_group_usual)
    const {Value$, StockStatus$}=items(Decoration)
    const {Allocations$}=items(sys_ui_f_table_view<typeof f.allocations$>)
    const {PrevLot$, NextLot$, AddLot$, RemoveLot$, NewLot$, BackLot$, GoodsSerial$}=items(sys_ui_f_button)
    const {AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {LotsPage$, GoodsPage$, AdditionalPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {Goods$}=items(sys_ui_f_table_view<typeof f.goods$>)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    function value(){
        GoodsCost$.visible$=f.specify_cost$
        Value$.title$=f.specify_cost$?"Line costs "+money(sum(f.goods$.iterate(),r=>r.children.length?0:r.cost$)):"Document costs are off."

    }
    value()
    f.use$(p.goods$.ver,p.specify_cost$)(value)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_transfer.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_transfer.getRef$(f.parameters$.main$.ref$.ref_guid_$))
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
        for(const r of [...f.goods$.iterate()])lines.push({row:r,unitOwner:r,section:rest_stock_section.goods$,sku:r.sku$,unit:r.uom$,amount:r.quantity$,warehouse:f.source_warehouse$,cost:f.specify_cost$?r.cost$:undefined})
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
    const {BookStock$,PickStock$}=items(sys_ui_f_button)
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
    const {Profile$}=items(sys_ui_f_button)
    Profile$.visible$=isEmptyRef$(f.parameters$.main$.ref$)
    f.use$(p.ref$)(()=>{Profile$.visible$=isEmptyRef$(f.parameters$.main$.ref$)})
    const {EntityNotice$}=items(Decoration)
    const entities=entitySelector(application,f,Organization$,EntityNotice$,()=>isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.enterprise$,p.organization$,p.ref$,p.receipt$)(entities.refresh)
    return <Form$ auto_fill_check$ on_fill_check_processing$={async event=>{
        const problem=await entities.check()
        if(problem)event.report_error_$(isEmptyRef$(f.receipt$)?p.enterprise$:p.receipt$,problem)
        if(sameRef$(f.source_warehouse$,f.destination_warehouse$)&&!isEmptyRef$(f.source_warehouse$))event.report_error_$(p.destination_warehouse$,"Select different warehouses.")
        if(!isEmptyRef$(f.source_warehouse$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.source_warehouse$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.source_warehouse$,"Different enterprise.")
        if(!isEmptyRef$(f.destination_warehouse$)&&!isEmptyRef$(f.enterprise$)&&!sameRef$((await f.destination_warehouse$.get_object_$().then(available)).owner$,f.enterprise$))event.report_error_$(p.destination_warehouse$,"Different enterprise.")
        await stock.validate((line,message)=>{
            for(const row of [...f.goods$.iterate()])if(row===line?.row){event.report_table_error_$(Goods$,row,GoodsSku$,message);return}
            event.report_error_$(p.code$,message)
        })
    }}>
        <Commands$>
            <PostingDetails$ command$={formCommand$("Posted cost",async()=>{await withObjectCommandErrors$(f,()=>posting.actual(f),"Posted cost")})}/>
            <Profile$ command$={formCommand$("Author defaults",()=>profileDefaults(f,{department:false,organization:true,warehouse:false,source:true},application))}/>
            </Commands$>
        <Header1$ horizontal_stretch$ >
        <Code$ data_path$={p.code$}/>
        <Date$ data_path$={p.date$}/>
        <Enterprise$ data_path$={p.enterprise$}/>
        </Header1$>
        <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
        <Organization$ list_choice_mode$ data_path$={p.organization$}/>
        <EntityNotice$/>
        <SourceWarehouse$ data_path$={p.source_warehouse$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_warehouse,path$:path<typeof rest_warehouse>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]}/>
        <DestinationWarehouse$ data_path$={p.destination_warehouse$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_warehouse,path$:path<typeof rest_warehouse>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]}/>
        </Header2$>
        <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
        <SpecifyCost$ data_path$={p.specify_cost$}/>
        <Posted$ data_path$={p.posted$} read_only$/>
        <OriginReceipt$ data_path$={p.receipt$}/>
        </Header3$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <GoodsPage$ title$="Goods" vertical_stretch$ horizontal_stretch$ >
            <Goods$ data_path$={p.goods$} use_alternation_row_color$ height_in_table_rows$={8}  on_row_editor_open$={preserveKey} on_start_edit$={e=>startGoods(e.new_row$,e.clone$)} on_before_delete_row$={e=>{if(stock.dependencies(familyGoods())){e.cancel$=true;StockStatus$.title$="Remove linked series, conversions or components first."}}}>
            <GoodsBar$ command_source$={Goods$}><GoodsSerial$ command$={formCommand$("Series", ()=>showGoods())}/></GoodsBar$>
            <GoodsSku$ data_path$={Goods$.rowPath_$.sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17} title$="SKU"/>
            <GoodsUom$ data_path$={Goods$.rowPath_$.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:Goods$.rowPath_$.sku$,change_mode$:"DontChange"}]} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17} title$="Unit"/>
            <GoodsQuantity$ data_path$={Goods$.rowPath_$.quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsCost$ data_path$={Goods$.rowPath_$.cost$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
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
            <PickStock$ command$={formCommand$("Available lots",async()=>{await withObjectCommandErrors$(f,()=>posting.pickLot(f,stock.current,()=>Allocations$.current_data$),"Fill")})}/>
            <LinkLot$ command$={formCommand$("Link source line",linkLot)}/>
            <BackLot$ command$={formCommand$("Back to line", ()=>{if(origin)Pages$.current_page$=origin})}/>
            </LotActions$>
            <LotFields$ horizontal_stretch$>
            <LotRow1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
            <LotSeries$ data_path$={Allocations$.path$.current_data$!.series$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_series,path$:path<typeof rest_series>().owner$}},source$:p.lot_sku$,change_mode$:"DontChange"}]}/>
            <LotQuantity$ data_path$={Allocations$.path$.current_data$!.quantity$}/>
            </LotRow1$>
            <LotRow2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} horizontal_stretch$ >
            <LotUom$ data_path$={Allocations$.path$.current_data$!.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:p.lot_sku$,change_mode$:"DontChange"}]} title$="Unit"/>
            <LotWarehouse$ data_path$={Allocations$.path$.current_data$!.warehouse$}/>
            </LotRow2$>
            <LotRow3$ horizontal_stretch$ >
            <LotSourceDocument$ data_path$={Allocations$.path$.current_data$!.source_document$}/>
            <LotSourceSection$ data_path$={Allocations$.path$.current_data$!.source_section$}/>
            </LotRow3$>
            <LotRow4$ horizontal_stretch$ >
            <LotSourceSeries$ data_path$={Allocations$.path$.current_data$!.source_series$}/>
            </LotRow4$>
            </LotFields$>
            </LotsPage$>
            <AdditionalPage$ title$="Additional" vertical_stretch$ horizontal_stretch$ >
            <Extra1$ horizontal_stretch$ >
            <Author$ data_path$={p.author$}/>
            <ExternalCode$ data_path$={p.external_code$}/>
            </Extra1$>
            <Extra2$ horizontal_stretch$ >
            <ExternalSystem$ data_path$={p.external_system$}/>
            <Editor$ data_path$={p.editor$}/>
            </Extra2$>
            <Extra3$ horizontal_stretch$ >
            <Comment$ data_path$={p.comment$}/>
            </Extra3$>
            </AdditionalPage$>
            <AttachmentRelatedPage$ title$="Attachments" vertical_stretch$ horizontal_stretch$ >
            <AttachmentRelatedNew$ command$={formCommand$("New attachments", async()=>{const draft=rest_attachment.create_new_$(); draft.owner$=rest_attachment_owner.adjust_value$(f.parameters$.main$.ref$); await rest_attachment.main_object_form$.open_$(persistentEditorParameters$(draft,f));await AttachmentRelated$.refresh_$()})}/>
            <AttachmentRelated$ automatic_object_commands$={false} read_only$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$>
            <AttachmentRelatedBar$ command_source$={AttachmentRelated$} auto_fill$={false}><AttachmentRelatedOpen$ command$={formCommand$("Open", ()=>AttachmentRelated$.open_current_row_$())}/></AttachmentRelatedBar$>
            </AttachmentRelated$>
            </AttachmentRelatedPage$>
        </Pages$>
        <Value$/>
        <StockStatus$/>
    </Form$>
}
