import * as application from "../md";
import {keyNames$} from "src/platform/core/key-names";
import {documentEdits, goodsEditor, selectGoods, paymentTerms} from "../shared-ui/document";
import {sys_ui_f_group_popup, sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_field_check_box, sys_ui_f_group_usual, sys_ui_f_button, sys_ui_f_table_view, sys_ui_f_group_page, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_row_actions_show_type, ui_enum_child_form_items_group, ui_enum_column_edit_mode, ui_enum_form_item_title_location, ui_enum_usual_group_representation, ui_enum_child_form_items_width} from "typeser/ui-enums";
import {entitySelector} from "../shared-ui/entities";
import {withObjectCommandErrors$, persistentEditorParameters$} from "src/platform/ui/form/standard-object-actions";
import {postingTools} from "../shared-ui/posting";
import {md_form, sys_include_in_interface, attr_ref} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues, SpecFields} from "typeser/types";
import type {FForm} from "typeser/ui";
import {type Ref, sameRef$, isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {path} from "typeser/metadata/path";
import {Decoration} from "typeser/ui/decoration";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {independentRegisterKeyFromDynamicView$} from "src/platform/runtime/independent-info-register-runtime";
import {records, preview} from "../shared-ui/records";
import {available, money} from "../shared-ui/cost";
import {originalLot, type StockLine, assigned, stockEditor, renew} from "../shared-ui/stock";
import {preserveKey, sum, chargeChanges, priceChanges, round} from "../shared-ui/lines";
import {rest_receipt, app_site, rest_barcode, rest_warehouse, rest_vat_rate, rest_sku, rest_stock_section, rest_series_mode, rest_series, rest_uom, rest_attachment, rest_attachment_owner} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_receipt$form_object
export class rest_receipt$form_object extends md_form {
    declare static readonly owner$: typeof rest_receipt
    declare static readonly render_form_$: typeof FormJSX
    declare lot_sku$: Ref<rest_sku>
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_receipt, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 448, description$: "Receipt"} as const satisfies SpecStaticValues<Form>),
        instanceFields$: () => ({
            lot_sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Stock item"},
        } as const satisfies SpecFields<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_receipt$form_object extends rest_receipt {
    parameters$: Sys_ui_form_parameters & {main$: rest_receipt}
}

function FormJSX(f: FForm<Form>) {
    const posting=postingTools(application)
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {Accept$, Save$, Post$}=items(sys_ui_f_button)
    const {FillMenu$}=items(sys_ui_f_group_popup)
    const {GoodsAdd$}=items(sys_ui_f_button)
    const edits=documentEdits(f,application)
    const terms=paymentTerms(f,application.rest_date.empty_value_$)
    const {HeadingFields$, CompanyFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {FillPrice$}=items(sys_ui_f_button)
    const {BarcodeBar$, Commands$, GoodsBar$, ExtraCostsBar$, AttachmentRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Code$, Date$, Enterprise$, Organization$, Partner$, Warehouse$, Currency$}=items(sys_ui_f_field_input)
    const {LotSeries$, LotQuantity$, LotUom$, LotWarehouse$, LotSourceDocument$, LotSourceSection$, LotSourceSeries$}=items(sys_ui_f_field_input)
    const {LotSku$, GoodsStockSku$, GoodsPartnerSku$, GoodsUom$, GoodsQuantity$, GoodsNetPrice$, GoodsGrossPrice$}=items(sys_ui_f_field_input)
    const {GoodsNetTotal$, GoodsGrossTotal$, GoodsExtraCosts$, GoodsBookQuantity$, GoodsCostDepartment$, GoodsBookCost$, GoodsVatRate$}=items(sys_ui_f_field_input)
    const {GoodsExpenseItem$, GoodsVat$, GoodsCustomsNumber$, GoodsImporter$, GoodsSupplier$, ExtraCostsNetTotal$, ExtraCostsGrossTotal$}=items(sys_ui_f_field_input)
    const {ExtraCostsDetails$, ExtraCostsVatRate$, ExtraCostsVat$, IncomingNumber$, SourceNumber$, DueDate$, DebtItem$}=items(sys_ui_f_field_input)
    const {Total$, Author$, ExternalCode$, ExternalSystem$, Editor$, Comment$}=items(sys_ui_f_field_input)
    const {PartnerInput$, Posted$, GoodsImmediateWriteOff$, GoodsManufacturer$, UseExpenseItems$, CapitalizeVat$, IncludesVat$}=items(sys_ui_f_field_check_box)
    const {ApplyVat$}=items(sys_ui_f_field_check_box)
    const {Header1$, Header2$, Header3$, LotActions$, LotFields$, LotRow1$, LotRow2$}=items(sys_ui_f_group_usual)
    const {LotRow3$, LotRow4$, Detail1$, Detail2$, Detail3$, Extra1$, Extra2$}=items(sys_ui_f_group_usual)
    const {Extra3$}=items(sys_ui_f_group_usual)
    const {Invoice$, StockStatus$}=items(Decoration)
    const {PrevLot$, NextLot$, AddLot$, RemoveLot$}=items(sys_ui_f_button)
    const {NewLot$, BackLot$, GoodsSerial$, AttachmentRelatedNew$, AttachmentRelatedOpen$}=items(sys_ui_f_button)
    const {Allocations$}=items(sys_ui_f_table_view<typeof f.allocations$>)
    const {LotsPage$, GoodsPage$, ExtraCostsPage$, DetailsPage$, AdditionalPage$, AttachmentRelatedPage$}=items(sys_ui_f_group_page)
    const {Goods$}=items(sys_ui_f_table_view<typeof f.goods$>)
    const {ExtraCosts$}=items(sys_ui_f_table_view<typeof f.extra_costs$>)
    const {AttachmentRelated$}=items(sys_ui_f_dynamic_view)
    const {Pages$}=items(sys_ui_f_group_pages)
    function expenseMode(){
        GoodsExpenseItem$.visible$=GoodsCostDepartment$.visible$=f.use_expense_items$
    }
    expenseMode()
    f.use$(p.use_expense_items$)(expenseMode)
    posting.preservePrices(f.goods$.iterate(),!isEmptyRef$(f.parameters$.main$.ref$))
    f.use$(p.goods$.ver)(()=>posting.preservePrices(f.goods$.iterate(),false))
    function editedPrice(){
        const row=Goods$.current_data$
        if(row)posting.preservePrices([row])
    }
    function chooseGoods(partnerItem:boolean,row:application.rest_receipt$goods|undefined=Goods$.current_data$,
                         live=()=>[...f.goods$.iterate()].some(r=>r===row),price=()=>true,
                         mapped=(sku:application.rest_receipt$goods["stock_sku$"])=>{}){
        if(!row)return Promise.resolve()
        const current=posting.beginSelection(row)
        return edits.run("Item",async()=>{
            if(!await selectGoods(application,f,row,partnerItem,live,mapped))return
            await posting.selectedPrice(f,row,false,()=>live()&&current()&&price())
        })
    }
    const prices=priceChanges(rest_vat_rate)
    const editor=goodsEditor<application.rest_receipt$goods>(application,f,()=>f.apply_vat$,prices,
        (row,partner,live,price,mapped)=>chooseGoods(partner,row,live,price,mapped),row=>posting.preservePrices([row]))
    const charges=chargeChanges(rest_vat_rate)
    function reconcile(){
        charges(f.extra_costs$,f.includes_vat$,f.apply_vat$)
        prices(f.goods$.iterate(),f.includes_vat$,f.apply_vat$,f.capitalize_vat$)
        const goods=sum(f.goods$.iterate(),r=>r.gross_total$)
        const tax=sum(f.goods$.iterate(),r=>r.vat$)+sum(f.extra_costs$,r=>r.vat$)
        const extra=sum(f.extra_costs$,r=>r.gross_total$)
        Invoice$.title$="Goods "+money(goods)+" · VAT "+money(tax)+" · Extra "+money(extra)+" · Document "+money(f.total$)+" · Difference "+money(goods+extra-f.total$)
        return goods+extra
    }
    let subtotal=round(reconcile())
    f.use$(p.goods$.ver,p.includes_vat$,p.apply_vat$,p.capitalize_vat$,p.extra_costs$.ver)(()=>{
        const next=round(reconcile())
        if(next===subtotal)return
        subtotal=next
        f.total$=next
    })
    f.use$(p.total$)(reconcile)
    const syncAttachmentRelated=()=>{
        AttachmentRelatedPage$.visible$=!isEmptyRef$(rest_receipt.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(AttachmentRelatedPage$.visible$) AttachmentRelated$.data_path$=records(rest_attachment,rest_attachment.fields_$.owner$,rest_receipt.getRef$(f.parameters$.main$.ref$.ref_guid_$))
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
        for(const r of [...f.goods$.iterate()])lines.push({row:r,unitOwner:r,section:rest_stock_section.goods$,sku:r.stock_sku$,unit:r.uom$,amount:r.quantity$,warehouse:f.warehouse$,cost:f.capitalize_vat$?r.gross_total$:r.net_total$,costLabel:f.capitalize_vat$?"Receipt line incl. VAT":"Receipt line excl. VAT"})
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
    const {BarcodesPage$}=items(sys_ui_f_group_page)
    const {Barcodes$}=items(sys_ui_f_dynamic_view)
    const {SelectBarcode$}=items(sys_ui_f_button)
    async function pickBarcode(){
        const key=Barcodes$.current_key_$()
        if(!Array.isArray(key))throw Error("Search by barcode and select a match.")
        const entry=await rest_barcode.load_record_$(independentRegisterKeyFromDynamicView$(rest_barcode,key))
        if(!entry)throw Error("Barcode unavailable.")
        const {sku$,barcode$}=entry.row$
        const item=await sku$.get_object_$().then(available)
        await preview(f,"Append item?",[barcode$+" · "+item.description$],()=>{
            const row=f.goods$.addLast()
            row.line_key$=crypto.randomUUID()
            row.stock_sku$=sku$
            row.uom$=item.uom$
            row.vat_rate$=item.vat_rate$
            row.quantity$=1
            chooseGoods(false,row)
            f.modified$=true
            Pages$.current_page$=GoodsPage$
            Goods$.current_row$=row
        })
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
            for(const row of [...f.goods$.iterate()])if(row===line?.row){event.report_table_error_$(Goods$,row,GoodsStockSku$,message);return}
            event.report_error_$(p.code$,message)
        })
    }}>
        <Commands$ all_actions_text$="More">
            <Accept$ command_source$={Form$} standard_command_key$={keyNames$.accept_object$} default_button$/>
            <Save$ command_source$={Form$} standard_command_key$={keyNames$.save_object$}/>
            <Post$ command_source$={Form$} standard_command_key$={keyNames$.post_object$}/>
            <FillMenu$ title$="Fill">
                <FillPrice$ command$={formCommand$("Supplier prices",async()=>{await withObjectCommandErrors$(f,()=>posting.supplierPrices(f),"Fill")})}/>
            </FillMenu$>
        </Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Code$ data_path$={p.code$} title$="Number"/>
                <Date$ on_change$={terms.date} data_path$={p.date$} width$={20}/>
            </Header1$>
            <CompanyFields$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
                <Organization$ list_choice_mode$ data_path$={p.organization$} horizontal_stretch$ auto_max_width$={false}/>
            </CompanyFields$>
            <EntityNotice$/>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Partner$ on_change$={()=>{void edits.run("Payment terms",terms.partner)}} data_path$={p.partner$} horizontal_stretch$ auto_max_width$={false}/>
                <PartnerInput$ data_path$={p.partner_input$}/>
            </Header2$>
            <Header3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Warehouse$ data_path$={p.warehouse$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_warehouse,path$:path<typeof rest_warehouse>().owner$}},source$:p.enterprise$,change_mode$:"DontChange"}]} horizontal_stretch$ auto_max_width$={false}/>
                <Currency$ data_path$={p.currency$} horizontal_stretch$ auto_max_width$={false}/>
                <Posted$ data_path$={p.posted$} read_only$/>
            </Header3$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <GoodsPage$ title$="Goods" vertical_stretch$ horizontal_stretch$ >
            <Goods$ data_path$={p.goods$} use_alternation_row_color$ height_in_table_rows$={8}  on_row_editor_open$={e=>{
                preserveKey(e)
                const row=Goods$.current_data$
                if(row)editor.open(e,row,()=>[...f.goods$.iterate()].includes(row))
            }} on_edit_end$={editor.end} on_start_edit$={e=>startGoods(e.new_row$,e.clone$)} on_before_delete_row$={e=>{if(stock.dependencies(familyGoods())){e.cancel$=true;StockStatus$.title$="Remove linked series, conversions or components first."}}}>
            <GoodsBar$ command_source$={Goods$}>
                <GoodsAdd$ command_source$={Goods$} standard_command_key$={keyNames$.add_row$}/>
                <GoodsSerial$ command$={formCommand$("Series", ()=>showGoods())}/>
            </GoodsBar$>
            <GoodsStockSku$ on_change$={()=>chooseGoods(false)} data_path$={Goods$.rowPath_$.stock_sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={28} title$="Stock SKU"/>
            <GoodsPartnerSku$ on_change$={()=>chooseGoods(true)} data_path$={Goods$.rowPath_$.partner_sku$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={23}/>
            <GoodsUom$ data_path$={Goods$.rowPath_$.uom$} choice_parameter_links$={[{parameter$:{field$:{root_type$:rest_uom,path$:path<typeof rest_uom>().owner$}},source$:Goods$.rowPath_$.stock_sku$,change_mode$:"DontChange"}]} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9} title$="Unit"/>
            <GoodsQuantity$ data_path$={Goods$.rowPath_$.quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsNetPrice$ on_change$={editedPrice} data_path$={Goods$.rowPath_$.net_price$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsGrossPrice$ on_change$={editedPrice} data_path$={Goods$.rowPath_$.gross_price$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsNetTotal$ data_path$={Goods$.rowPath_$.net_total$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsGrossTotal$ data_path$={Goods$.rowPath_$.gross_total$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsExtraCosts$ data_path$={Goods$.rowPath_$.extra_costs$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsBookQuantity$ data_path$={Goods$.rowPath_$.book_quantity$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsCostDepartment$ data_path$={Goods$.rowPath_$.cost_department$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <GoodsBookCost$ data_path$={Goods$.rowPath_$.book_cost$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsImmediateWriteOff$ data_path$={Goods$.rowPath_$.immediate_write_off$}/>
            <GoodsVatRate$ data_path$={Goods$.rowPath_$.vat_rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9}/>
            <GoodsExpenseItem$ data_path$={Goods$.rowPath_$.expense_item$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <GoodsVat$ data_path$={Goods$.rowPath_$.vat$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsCustomsNumber$ data_path$={Goods$.rowPath_$.customs_number$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <GoodsImporter$ data_path$={Goods$.rowPath_$.importer$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <GoodsSupplier$ data_path$={Goods$.rowPath_$.supplier$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={17}/>
            <GoodsManufacturer$ data_path$={Goods$.rowPath_$.manufacturer$}/>
            </Goods$>
            </GoodsPage$>
            <BarcodesPage$ title$="Barcodes" vertical_stretch$ horizontal_stretch$>
                <Barcodes$ data_path$={records(rest_barcode)} automatic_object_commands$={false} read_only$ vertical_stretch$ horizontal_stretch$>
                    <BarcodeBar$ command_source$={Barcodes$}><SelectBarcode$ command$={formCommand$("Add selected item",pickBarcode)}/></BarcodeBar$>
                </Barcodes$>
            </BarcodesPage$>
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
            <ExtraCostsPage$ title$="Extra costs" vertical_stretch$ horizontal_stretch$ >
            <ExtraCosts$ data_path$={p.extra_costs$} on_row_editor_open$={e=>{
                const calculate=chargeChanges(rest_vat_rate)
                const update=()=>calculate([e.row$],f.includes_vat$,f.apply_vat$)
                update()
                e.use$(e.path_$.net_total$,e.path_$.gross_total$,e.path_$.vat_rate$)(update)
            }} use_alternation_row_color$ height_in_table_rows$={8} >
            <ExtraCostsBar$ command_source$={ExtraCosts$}></ExtraCostsBar$>
            <ExtraCostsNetTotal$ data_path$={ExtraCosts$.rowPath_$.net_total$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ExtraCostsGrossTotal$ data_path$={ExtraCosts$.rowPath_$.gross_total$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ExtraCostsDetails$ data_path$={ExtraCosts$.rowPath_$.details$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            <ExtraCostsVatRate$ data_path$={ExtraCosts$.rowPath_$.vat_rate$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={9}/>
            <ExtraCostsVat$ data_path$={ExtraCosts$.rowPath_$.vat$} edit_mode$={ui_enum_column_edit_mode.enter_on_input$} width$={11}/>
            </ExtraCosts$>
            </ExtraCostsPage$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <IncomingNumber$ data_path$={p.incoming_number$} horizontal_stretch$ auto_max_width$={false}/>
                    <UseExpenseItems$ data_path$={p.use_expense_items$}/>
                    <CapitalizeVat$ data_path$={p.capitalize_vat$}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <SourceNumber$ data_path$={p.source_number$} horizontal_stretch$ auto_max_width$={false}/>
                    <DueDate$ data_path$={p.due_date$} horizontal_stretch$ auto_max_width$={false}/>
                    <DebtItem$ data_path$={p.debt_item$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail2$>
                <Detail3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <IncludesVat$ data_path$={p.includes_vat$}/>
                    <ApplyVat$ data_path$={p.apply_vat$}/>
                </Detail3$>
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
        <Invoice$/>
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
