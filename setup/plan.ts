export const seed = 20250101
type Fields = Record<string, any>
export type Entry = {key: string, type: string, data: Fields, files?:string[]}
type Model = Record<string, any>

function uuid(key: string, tag = 0) {
    const hex = [1, 2, 3, 4].map(i => {
        let h = seed ^ Math.imul(i, 0x9e3779b9)
        for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
        return (h >>> 0).toString(16).padStart(8, "0")
    }).join("")
    return [hex.slice(0,8), hex.slice(8,12), "5"+hex.slice(13,16), "8"+hex.slice(17,20),
        hex.slice(20,28)+tag.toString(16).padStart(4,"0")].join("-")
}

// The pack is generated at build time. The client can only request status, fill or clear.
export function demoPlan(m:Model): Entry[] {
    const rows: Entry[] = []
    const pre = (type:string,key:string) => m["rest_"+type][key+"$"].ref_guid_$
    const ref = (type:string,key:string) => uuid("quay/"+type+"/"+key,m["rest_"+type].code$)
    const counts = new Map<string,number>()
    const date = (day:number,time="00:00") => "2026-12-"+String(day).padStart(2,"0")+"T"+time+":00.000Z"
    const cents = (value:number) => Math.round(value*100)/100
    function add(type:string,key:string,data:Fields,independent=false) {
        const id=ref(type,key), fields=m["rest_"+type].fields_$
        for (const k of Object.keys(data)) if (!fields[k+"$"]) throw Error(type+"/"+key+": unknown field "+k)
        if (fields.code$ && data.code===undefined) {
            const n=(counts.get(type)??0)+1
            counts.set(type,n)
            const size=fields.code$.value_type$.length$
            data.code="Q"+String(n).padStart(size-1,"0")
        }
        rows.push({key:type+"/"+key,type:"rest_"+type,data:independent?data:{ref:id,...data}})
        return id
    }
    const card=(type:string,key:string,description:string,fields:Fields={})=>add(type,key,{description,...fields})
    const reg=(type:string,key:string,fields:Fields)=>add(type,key,fields,true)
    const start=date(1)
    const currency=card("currency","usd","US dollar",{code:"USD",full_name:"United States dollar"})
    const euro=card("currency","eur","Euro",{code:"EUR",full_name:"Euro"})
    for (const [i,unit] of [currency,euro].entries())
        reg("exchange_rate",String(i),{currency:unit,period:start,exchange_rate:i?1.08:1,multiplier:1})
    const bank=card("bank","harbor","Harbor Community Bank",{code:32810})
    const email=card("contact_kind","office","Office email")
    const contacts=[{kind:email,category:pre("contact_type","email_address"),representation:"orders@quaykitchen.example"}]
    const organization=card("organization","quay","Quay Kitchen & Roastery LLC",{prefix:"QK",contacts})
    const division=card("organization_department","quay","Waterfront branch",{owner:organization})
    const enterprise=card("enterprise","quay","The Quay • Coffee & Kitchen",{prefix:"QY",organizations:[{organization,division}]})
    const scope={enterprise,organization}
    const department=card("department","kitchen","Hot kitchen",{owner:enterprise})
    const bar=card("department","bar","Espresso bar",{owner:enterprise})
    const staff={enterprise,department}
    const person=card("person","robin","Robin Ellis",{gender:pre("gender","female"),birth_date:"1992-07-16T00:00:00.000Z"})
    const chef=card("person","mateo","Mateo Silva",{gender:pre("gender","male"),birth_date:"1989-03-09T00:00:00.000Z"})
    const porter=card("person","leah","Leah Hart")
    const warehouse=card("warehouse","kitchen","Kitchen pantry",{owner:enterprise,department,keeper:chef})
    const other=card("warehouse","bar","Bar & espresso counter",{owner:enterprise,department:bar,keeper:person})
    const store={...scope,warehouse}
    const author=card("user","manager","Claire Morgan",{contacts,default_enterprise:enterprise,
        default_organization:organization,default_department:department,default_warehouse:warehouse})
    const till=card("till","front","Front counter",{owner:enterprise,organization,currency,point_of_sale:true})
    const venue=card("venue","loft","Upstairs loft · 24 seats")
    const external_system=card("external_system","pos","Quay counter POS",{enterprise})
    card("legal_profile","quay","Authorized signatories",{owner:organization,director:"Claire Morgan",
        director_position:"Managing partner",chief_accountant:"James Foster",cashier:"Robin Ellis"})
    const bank_account=card("bank_account","operating","Operating account · 0842",{code:32811,bank,owner:organization,currency,account_number:"4829500842"})
    const income_item=card("income_item","food","Food & beverage sales")
    const expense_item=card("expense_item","service","Kitchen supplies and maintenance")
    const loss=card("expense_item","loss","Spoilage and kitchen waste")
    const cash_item=card("cash_flow_item","sales","Catering receipts",{direction:pre("flow_direction","inflow"),activity:pre("activity","operating")})
    const payments=card("cash_flow_item","supply","Supplier payments",{direction:pre("flow_direction","outflow"),activity:pre("activity","operating")})
    const cash=card("payment_type","cash","Cash",{payment_method:pre("settlement_method","cash_payment")})
    const cardPay=card("payment_type","card","Contactless card",{payment_method:pre("settlement_method","card_payment")})
    card("cash_receipt_type","table","Table service receipt")
    const account={enterprise,department,expense_item}
    const numbers={account_number:"4829500842",bank_identifier:"328100842"}
    reg("customer_account","pos",{...account,...numbers,commission_rate:1.75})
    reg("expense_account","supply",{...account,...numbers,cash_item:payments})
    reg("customer_bank","pos",{...account,bank_account,commission_rate:1.75})
    reg("expense_bank","supply",{department,bank_account,expense_item,cash_item:payments})
    reg("advance_bank","travel",{enterprise,person,bank_account})
    reg("enterprise_policy","branch",{period:start,enterprise})
    reg("organization_policy","branch",{period:start,organization,vat_payer:false})
    reg("import_log","opening",{period:date(1,"06:00"),import_date:start,external_system,message:"Winter menu synchronized with the front counter."})
    const vendor=(key:string,name:string,address:string)=>card("partner",key,name,
        {currency,enterprise,supplier:true,by_document:true,payment_days:14,address,legal_status:true})
    const partner=vendor("market","Cedar Valley Produce","18 Cooper Lane, Portland")
    const beans=vendor("coffee","Andes Green Coffee Co.","35 Dock Street, Portland")
    const dairy=vendor("milk","Meadow Creek Dairy","450 Hill Road, Freeport")
    const brewery=vendor("beer","Breakwater Brewing","75 Wharf Lane, Portland")
    const service=vendor("crew","North Coast Equipment Care","42 Alder Avenue, Portland")
    const customer=card("partner","studio","Alder Street Architects",{enterprise,currency,buyer:true,by_document:true,payment_days:7})
    const hotel=card("partner","inn","Pearl Wharf Inn",{enterprise,currency,buyer:true,by_document:true,payment_days:14})
    const owner=card("partner","claire","Claire Morgan",{enterprise,currency,founder_role:true})
    card("transaction_template","daily","Settle fresh produce invoice",{...scope,operation:pre("expense_operation","pay_supplier"),
        cash_item:payments,cash_location:bank_account,partner,amount:350,comment:"Weekly produce delivery"})
    reg("payment_calendar","supply",{period:date(16),enterprise,partner,item:expense_item,recurring:true,
        direction:pre("flow_direction","outflow"),amount:350})
    const exam=card("staff_check","food","Food handler certificate",{validity:365})
    const position=card("position","barista","Lead barista",{expense_item,rate:22,checks:[{inspection:exam}]})
    const cook=card("position","chef","Sous chef",{expense_item,rate:29,checks:[{inspection:exam}]})
    const helper=card("position","relief","Relief kitchen assistant",{expense_item,rate:18})
    const shift_type=card("shift_type","early","Opening shift",{full_name:"Breakfast and lunch",hours:8,
        start_time:"0001-01-01T06:00:00.000Z",end_time:"0001-01-01T14:00:00.000Z"})
    card("work_schedule","early","Weekday opening team",{days:Array.from({length:5},()=>({shift_type}))})
    const team=[{person,position,hourly_rate:22},{person:chef,position:cook,hourly_rate:29},{person:porter,position:helper,hourly_rate:18}]
    for (const [i,member] of team.entries()) {
        const employee=member.person, position=member.position
        reg("staffing",String(i),{...staff,period:start,employee,position,shift_type})
        reg("employee_card",String(i),{enterprise,employee,position,name:["Robin Ellis","Mateo Silva","Leah Hart"][i],external_code:"QY-10"+i})
    }
    const prep=card("preparation_type","stove","Stovetop & oven")
    const espresso=card("preparation_type","coffee","Espresso machine")
    reg("production_map","line",{...staff,warehouse,preparation_type:prep,output_method:pre("output_operation","standard")})
    card("discount","club","Neighbourhood card",{size:10,category:pre("discount_type","percent"),
        applicability:pre("discount_scope","receipt"),rounding:pre("rounding","step_001"),rounding_method:pre("rounding_method","standard")})
    card("bonus_scale","quay","Quay regulars",{tiers:[{minimum:0,maximum:149.99,rate:2},{minimum:150,maximum:9999,rate:5}]})
    const beer=card("alcohol_type","lager","Pale lager · 4.5% ABV",{license_kind:pre("license_type","beer"),product_code:"500"})
    reg("alcohol_license","brewery",{period:start,end_date:"2027-11-30T00:00:00.000Z",supplier:brewery,license_type:pre("license_type","beer"),
        issuer:"Municipal licensing office",license_series:"ME",license_number:"BR-260184"})
    const content=card("report_content","sales","Daily sales by station · December 2")
    rows[rows.length-1].files=["Station,Item,Quantity,Net sales (USD)\nKitchen,Syrniki with sour cream,7,45.50\nBar,Flat white,6,28.50\n"]
    reg("mobile_report","sales",{content,kind:pre("report_type","sales_analysis"),recipient:"manager@quaykitchen.example",settings:"{}",drilldown:"Department"})
    card("discount_content","club","Neighbourhood coffee club")
    rows[rows.length-1].files=["Item,Discount (%)\nFlat white,10\nDouble espresso,10\n","Card,Valid through\nQY-4028,2027-12-31\n"]

    const units:Record<string,string>={}
    for (const [code,full_name,category] of [["kg","Kilogram","Weight"],["g","Gram","Weight"],["pc","Piece","Count"],["srv","Serving","Count"]])
        units[code]=card("unit",code,code,{code,full_name,category})
    const categories:Record<string,string>={}
    for (const [key,name] of Object.entries({bar:"Coffee & chocolate",bakery:"Breakfast & pastry",hot:"Lunch specials",
        larder:"Dry goods",chilled:"Dairy & eggs",produce:"Fresh produce",cellar:"Craft beer",packing:"Takeaway supplies",equipment:"Bar equipment"}))
        categories[key]=card("sku_category",key,name,{alcohol:key==="cellar",item:expense_item})
    type Item={sku:string,uom:string}
    type Part=Item & {quantity:number,net_weight:number,processing_one:number,processing_two:number,yield_quantity:number,yield_weight:number}
    const stock:Record<string,Item>={}
    const exemption=pre("vat_rate","exempt")
    function product(key:string,description:string,kind:string,type:string,group:string,symbol="kg",mode="none",fields:Fields={}) {
        const sku=card("sku",key,description,{kind:pre("sku_kind",kind),sku_type:pre("sku_type",type),sku_category:categories[group],
            series_mode:pre("series_mode",mode),uom:ref("uom",key),income_item,inventory_enabled:type!=="service",vat_rate:exemption,...fields})
        const uom=card("uom",key,({kg:"Kilogram",pc:"Piece",srv:"Serving"} as Record<string,string>)[symbol],
            {code:"Q0001",owner:sku,standard_unit:units[symbol],symbol,factor:1})
        const saved={sku,uom}
        stock[key]=saved
        return saved
    }
    const property=(key:string,name:string,value:unknown)=>reg("sku_value",key+"/"+name,{sku:stock[key].sku,property:pre("sku_property",name),value})
    const quotes:Fields[]=[]
    const supplies:Record<string,{item:Item,qty:number,price:number}[]>={market:[],milk:[]}
    function ingredient(key:string,name:string,price:number,qty=5,group="larder",days=180,ready=false) {
        const item=product(key,name,ready?"product":"ingredient",ready?"intermediate":"ingredient",group)
        const sku=item.sku
        // The quantity type keeps thousandths. Use grams for fractional doses and the bar,
        // and the purchasing unit for pantry ingredients measured in whole grams.
        const inGrams=group==="bar" || key==="oil" || key==="milk"
        const uom=inGrams?card("uom",key+"-g","Gram",{owner:sku,code:"Q0002",standard_unit:units.g,symbol:"g",factor:0.001}):item.uom
        if (!ready) {
            property(key,"shelf_life",days)
            quotes.push({partner_sku:sku,partner_unit:item.uom,gross_price:price,net_price:price})
            supplies[group==="chilled"?"milk":"market"].push({item,qty,price})
        }
        return (quantity:number,processing_two=0):Part=>{
            const output=quantity*(1-processing_two/100)
            if (!inGrams && !Number.isInteger(quantity)) throw Error("Gram unit required for "+key)
            const units=inGrams?quantity:quantity/1000
            return {sku,uom,quantity:units,net_weight:units,processing_one:0,processing_two,
                yield_quantity:Number((inGrams?output:output/1000).toFixed(3)),yield_weight:Number((output/1000).toFixed(3))}
        }
    }
    const curd=ingredient("curd","Farmer cheese 9%",6.8,9,"chilled",7),flour=ingredient("flour","All-purpose flour",1.15)
    const egg=ingredient("egg","Liquid whole egg",4.1,12,"chilled",10),sugar=ingredient("sugar","Granulated sugar",1.25)
    const oil=ingredient("oil","Sunflower oil",2.85),sour=ingredient("sour","Sour cream 20%",4.6,5,"chilled",14)
    const water=ingredient("water","Filtered drinking water",0.03,30),cocoa=ingredient("cocoa","Cocoa powder 22%",14.5,2,"bar")
    const peas=ingredient("peas","Green peas, drained",3.2,4,"produce",5)
    const milk=ingredient("milk","Whole milk 3.5%",1.2,60,"chilled",7),rice=ingredient("rice","Arborio rice",3.95,10)
    const yeast=ingredient("yeast","Baker’s yeast",8.9,1),butter=ingredient("butter","Unsalted butter 82%",9.5,5,"chilled",45)
    const jam=ingredient("jam","Apricot preserve",5.2),pumpkin=ingredient("squash","Butternut squash, peeled",2.85,12,"produce",4)
    const garlic=ingredient("garlic","Garlic cloves",6.2,1,"produce",14),onion=ingredient("onion","Yellow onion",1.45,6,"produce",21)
    const cream=ingredient("cream","Heavy cream 35%",5.6,5,"chilled",14),parmesan=ingredient("cheese","Parmesan, aged 18 months",22,3,"chilled",60)
    const mushroom=ingredient("cap","Cremini mushrooms",6.5,8,"produce",5),lemon=ingredient("lemon","Fresh lemon juice",5,2,"produce",4)
    const chicken=ingredient("chicken","Chicken breast, boneless",9.6,12,"produce",3),parsley=ingredient("parsley","Flat-leaf parsley",12,1,"produce",4)
    const salt=ingredient("salt","Fine sea salt",1.25,1),syrup=ingredient("syrup","Vanilla syrup",8.2,2,"bar")
    const coffee=ingredient("roast","Huila • medium espresso roast",14,0,"bar",0,true)
    property("roast","origin","Huila, Colombia")
    property("roast","organic",true)
    const green=product("green","Colombia Huila · washed arabica","ingredient","ingredient","bar","kg","quantity_cost")
    property("green","shelf_life",365)
    const lager=product("lager","Breakwater pale lager · 330 ml","good","ingredient","cellar","pc","quantity",{alcohol_type:beer,unit_volume:0.33})
    const cup=product("cup","Kraft cup · 8 oz","material","supplies","packing","pc")
    const lid=product("lid","Compostable lid · 80 mm","material","supplies","packing","pc")
    const kit=product("kit","Travel cup with lid","product","bundle","packing","pc")
    product("tamper","Calibrated tamper · 58 mm","material","tools","equipment","pc")
    product("catering","Off-site coffee service","good","service","bar","srv")
    const catalog=card("partner_catalog","andes","Andes · winter green coffee list")
    card("partner_sku","huila","Huila Excelso EP, crop 2026",{owner:catalog,sku:green.sku,base_unit:green.uom})
    for (const [i,item] of [green,lager,cup,lid,stock.milk,stock.roast].entries()) {
        const base="21000428"+String(i+1).padStart(4,"0")
        const check=(10-[...base].reduce((s,n,j)=>s+Number(n)*(j%2?3:1),0)%10)%10
        reg("barcode",String(i),{sku:item.sku,barcode:base+check})
    }
    function doc(type:string,key:string,day:number,time:string,fields:Fields,posted=true) {
        return add(type,key,{date:date(day,time),posted,author,...fields})
    }
    const menu:Fields[]=[]
    const specials=new Set(["101","108","112","107","109","111","106","104","113"])
    const cards:Record<string,{item:Item,recipe:string,ingredients:Part[],price:number}>={}
    function dish(key:string,name:string,grams:number,price:number,ingredients:Part[],basis:string,method:string,station=department) {
        // Bar drinks consume recipe ingredients on demand. The kitchen issues prepared portions from stock.
        const item=product(key,name,"product",station===bar?"bundle":"dishes",station===bar?"bar":Number(key)<107?"bakery":"hot","srv","none",
            {unit_weight:grams/1000,preparation_type:station===bar?espresso:prep})
        const recipe=doc("recipe",key,1,"05:15",{...item,input_norm:1,input_weight:grams/1000,print_enterprise:enterprise,
            print_organization:organization,department:station,print_warehouse:warehouse,estimator:chef,ingredients,method,
            comment:basis+" · "+grams+" g"},specials.has(key))
        cards[key]={item,recipe,ingredients,price}
        if (specials.has(key)) menu.push({sku:item.sku,price,departments:[{department:station,price}]})
    }
    const roastCard=doc("recipe","roast",1,"05:00",{...stock.roast,input_norm:8.5,input_weight:8.5,print_enterprise:enterprise,
        print_organization:organization,department:bar,print_warehouse:warehouse,estimator:person,
        ingredients:[{...green,quantity:10,net_weight:10,processing_two:15,yield_quantity:8.5,yield_weight:8.5}],
        method:"Roast in small batches to a medium profile. Cool rapidly and rest before grinding.",comment:"Huila · 15% roasting loss"})
    // OP-1 for syrniki: https://itogovo.ru/kalkulyatsionnaya-karta (per 100 portions).
    // Other card numbers refer to the published Armavir collection:
    // https://madou50armavir.ru/wp-content/uploads/2023/05/Технологические-карты.pdf
    // We use the stated portion yields. Ingredient-level evaporation, retention and USD prices
    // are demo assumptions. The original cards specify only the finished mass.
    dish("101","Syrniki with sour cream",200,6.5,
        [curd(140,30),flour(20),egg(10),sugar(15),oil(9.2,23.91),sour(50)],
        "OP-1 · 150 g cakes + 50 g sour cream",
        "Mix cheese, egg, sugar and most of the flour. Shape two cakes, dust with the rest and pan-fry until cooked through. Serve the sour cream separately. Allow 50 g per shelled egg and 0.92 g per ml of oil.")
    dish("102","Oven pancakes with apricot jam",120,4.5,
        [milk(50,40),flour(60),oil(8,50),sugar(10),yeast(2),jam(14)],
        "Armavir 432 × 2 · 106 g pancakes + 14 g jam",
        "Dissolve yeast and sugar in warm milk. Stir in flour and leave the batter to rise. Portion onto an oiled tray, bake until golden and serve with apricot jam.")
    dish("103","Creamy rice porridge",180,3.5,[rice(20),milk(130),water(25,16),sugar(6),butter(3)],
        "Armavir 178/2","Start the rice in water. Stir in hot milk and simmer gently until tender. Sweeten and finish with butter.")
    dish("104","Baked butter omelet",170,4.75,[egg(120,5),milk(60,10),butter(4,50)],
        "Armavir 229 × 2 · net egg and milk weights",
        "Blend liquid egg and milk without whipping. Butter the dish and bake until set throughout. Cut into portions while warm.")
    dish("105","Green pea omelet",170,5.25,[egg(120,10),milk(30,20),peas(36),butter(4,50)],
        "Armavir 233 × 2","Drain the peas and warm in butter. Spread in a shallow dish, cover with the egg and milk mixture and bake until set.")
    dish("106","Hot cocoa with milk",180,2.75,[cocoa(1.8),sugar(9),milk(140),water(40,27)],
        "Armavir 416","Mix cocoa and sugar to break up lumps. Whisk in hot water, then add hot milk. Bring to a simmer and serve in a warmed cup.",bar)

    dish("107","Roasted squash soup with cream",320,8.5,
        [pumpkin(210,20),onion(30,20),garlic(3),cream(30),water(100,15),butter(8),salt(2)],
        "Lunch • soup bowl","Roast the squash until caramelized. Soften onion and garlic in butter. Add water, simmer with the squash, blend smooth and finish with cream.")
    dish("108","Wild mushroom risotto",340,16,
        [rice(80),mushroom(100,32),onion(25,20),water(180,30),butter(15),parmesan(22),garlic(3),parsley(4),salt(2)],
        "Lunch • batch preparation","Sauté the mushrooms separately. Toast the rice with onion and garlic, adding hot water a ladle at a time. Fold in the mushrooms, butter and Parmesan. Garnish with parsley.")
    dish("109","Lemon chicken with squash purée",385,18.5,
        [chicken(200,25),pumpkin(185,20),cream(30),butter(12),lemon(22,25),garlic(4),oil(10,25),parsley(5),salt(2),onion(12,16.67)],
        "Lunch • roast chicken","Roast the squash and onion and purée with cream. Sear the chicken, finish it in the oven and rest. Reduce lemon and garlic in the pan and whisk in butter. Spoon the sauce over the sliced chicken.")
    dish("110","Parmesan and herb omelet",195,7.5,[egg(135,10),cream(40),parmesan(20),parsley(5),butter(8,6.25),salt(1)],
        "Breakfast • folded omelet","Whisk eggs with cream. Fold over shaved Parmesan and finish with chopped herbs.")
    dish("111","Double espresso",36,3.25,[coffee(18,100),water(54,33.33)],
        "Espresso • 1:2","Grind to order. Extract a 36 g double shot from an 18 g dose in about 28 seconds.",bar)
    dish("112","Flat white",180,4.75,[coffee(18,100),water(54,33.33),milk(150,4)],
        "Espresso • 6 oz","Pull a double espresso. Steam the milk to a glossy texture and pour a thin layer of microfoam.",bar)
    dish("113","Vanilla latte",280,5.5,[coffee(18,100),water(54,33.33),milk(240,5),syrup(16)],
        "Espresso • 10 oz","Stir vanilla syrup into the espresso and top with steamed milk.",bar)
    dish("114","Dark chocolate mocha",250,5.75,[coffee(18,100),water(54,33.33),milk(200,5),cocoa(12),sugar(12)],
        "Espresso • 9 oz","Mix cocoa and sugar with the espresso until smooth, then pour in textured milk.",bar)
    property("111","origin","Huila, Colombia")
    property("112","organic",false)
    card("attachment","coffee","Espresso dial-in sheet · Huila",{owner:stock.roast.sku,file_name:"huila-espresso.txt",
        created_by:author,updated_by:author,created_at:date(1,"05:20"),updated_at:date(1,"05:20")})
    rows[rows.length-1].files=["Huila espresso · 18 g in, 36 g out, 27–30 s. Adjust the grind before opening and after every hopper refill.\n"]
    doc("supplier_prices","winter",1,"05:30",{partner,goods:quotes.filter(x=>supplies.market.some(s=>s.item.sku===x.partner_sku))})
    doc("supplier_prices","milk",1,"05:35",{partner:dairy,goods:quotes.filter(x=>supplies.milk.some(s=>s.item.sku===x.partner_sku))})
    doc("menu","winter",1,"05:45",{...staff,till,partner:customer,list:menu,comment:"Winter brunch and lunch"})
    const month={enterprise,interval:pre("planning_interval","month"),plan_start:start}
    doc("cash_plan","dec",1,"05:50",{...month,total:42500,income:[{amount:42500,cash_flow_item:cash_item}]})
    doc("profit_plan","dec",1,"05:55",{...month,department,total:39000,income:[{amount:39000,income_item}]})
    doc("hiring","team",1,"06:00",{...staff,hire_date:start,employees:team})
    doc("inspection","food",1,"06:05",{enterprise,employees:team.map(m=>({employee:m.person,inspection:exam,inspection_date:start,
        expiration:"2027-12-01T00:00:00.000Z"}))})
    doc("opening","float",1,"06:10",{...scope,operation:pre("opening_operation","cash_balances"),total:600,
        cash_balances:[{cash_location:till,currency,amount:600,currency_amount:600}]})
    const line=(key:string)=>uuid("quay/line/"+key)
    function goods(item:Item,quantity:number,price:number,key:string) {
        const amount=cents(quantity*price)
        return {stock_sku:item.sku,uom:item.uom,quantity,net_price:price,gross_price:price,
            net_total:amount,gross_total:amount,line_key:line(key)}
    }
    const eventItem=(item:Item,quantity:number,price:number)=>{
        const total=cents(quantity*price)
        return {stock_sku:item.sku,uom:item.uom,quantity,factor:1,net_price:price,gross_price:price,net_total:total,gross_total:total}
    }
    function receipt(key:string,day:number,time:string,supplier:string,entries:{item:Item,qty:number,price:number,lot?:string}[]) {
        const lines=entries.map(({item,qty,price},i)=>({...goods(item,qty,price,key+"/"+i),book_quantity:qty,book_cost:cents(qty*price)}))
        const total=cents(lines.reduce((s,l)=>s+l.gross_total,0))
        const allocations=entries.flatMap(({item,qty,lot},i)=>lot?[{warehouse,line_key:lines[i].line_key,series:lot,
            section:pre("stock_section","goods"),quantity:qty,uom:item.uom}]:[])
        const basis=doc("receipt",key,day,time,{...store,partner:supplier,currency,incoming_number:key,source_number:key,goods:lines,total,allocations})
        return {basis,total,lines}
    }
    const lot=(key:string,code:number,owner:string,name:string,supplier_number:string,expires_at:string)=>
        card("series",key,name,{owner,code,produced_at:"2026-11-24T00:00:00.000Z",expires_at,supplier_number})
    const first=lot("huila1",1,green.sku,"Huila · San Agustín · Nov 2026","HSA-1124","2027-11-24T00:00:00.000Z")
    const second=lot("huila2",2,green.sku,"Huila · Pitalito · Nov 2026","HPT-1124","2027-11-24T00:00:00.000Z")
    const batch=lot("lager",3,lager.sku,"Pale lager · bottled Nov 24","BW-2411","2027-05-24T00:00:00.000Z")
    const delivery=receipt("AC-6012",1,"06:20",beans,[{item:green,qty:10,price:10.2,lot:first},{item:green,qty:10,price:11.9,lot:second}])
    receipt("BW-3821",1,"06:30",brewery,[{item:lager,qty:48,price:1.7,lot:batch}])
    receipt("MC-8820",1,"06:40",dairy,supplies.milk)
    const fresh=supplies.market.filter(x=>[stock.cap,stock.chicken,stock.parsley,stock.squash].includes(x.item))
    const dry=supplies.market.filter(x=>!fresh.includes(x))
    const market=receipt("CV-8101",1,"06:45",partner,[...dry,{item:cup,qty:400,price:0.12},{item:lid,qty:400,price:0.05},{item:kit,qty:50,price:0.17}])
    doc("supplier_return","oil",1,"06:55",{...store,partner,currency,total:2.85,comment:"Leaking bottle returned to driver",
        goods:[{...goods(stock.oil,1,2.85,"oil-return"),book_quantity:1,receipt:market.basis,cost:2.85}]})
    doc("preparation","roast",1,"07:00",{...scope,source_warehouse:warehouse,destination_warehouse:warehouse,specify_cost:true,total:102,
        outputs:[{...stock.roast,quantity:8.5,cost:102,recipe:roastCard,line_key:line("coffee"),
            inputs:[{part:{...green,quantity:10},line_key:line("raw"),cost:102}]}],
        allocations:[{warehouse,line_key:line("raw"),quantity:10,uom:green.uom,series:first,section:pre("stock_section","inputs"),
            source_document:delivery.basis,source_section:pre("stock_section","goods"),source_line:delivery.lines[0].line_key,source_series:first}]})
    doc("disassembly","kits",1,"07:15",{...scope,source_warehouse:warehouse,destination_warehouse:warehouse,
        inputs:[{...kit,line_key:line("kit"),quantity:10,outputs:[{part:{...cup,quantity:10},cost_percent:70,line_key:line("cup")},
            {part:{...lid,quantity:10},cost_percent:30,line_key:line("lid")}]}],comment:"Separate spare cups and lids for counter service"})
    doc("transfer","cups",1,"07:30",{...scope,source_warehouse:warehouse,destination_warehouse:other,receipt:market.basis,
        goods:[{...cup,quantity:200,cost:24,line_key:line("cups")},{...lid,quantity:200,cost:10,line_key:line("lids")}],specify_cost:true})
    const pay=(key:string,day:number,time:string,incoming:boolean,basis:string,partner:string,total:number)=>
        doc(incoming?"cash_in":"cash_out",key,day,time,{...scope,basis,currency,cash_location:till,cash:true,exchange_rate:1,
            operation:incoming?pre("income_operation","customer_receipt"):pre("expense_operation","pay_supplier"),
            partner,cash_item:incoming?cash_item:payments,total,payment_details:[{settlement_document:basis,exchange_rate:1,multiplier:1,payment_amount:total}]})
    pay("coffee",1,"08:00",false,delivery.basis,beans,delivery.total)

    const parts=(key:string,n:number,ingredients:Part[])=>ingredients.map((p,j)=>({
        line_key:line(key+"/"+j),part:{sku:p.sku,uom:p.uom,quantity:p.quantity*n}}))
    // Each day has a wholesale order and a counter shift, each with its own output.
    for (let i=0;i<2;i++) {
        const day=i+2
        if (i===0) receipt("CV-8112",day,"06:10",partner,fresh)
        const dish=cards[i?"108":"101"]
        const qty=i?7:8, returned=i?0:1, sold=qty-returned
        doc("preparation","lunch"+day,day,"07:10",{...scope,source_warehouse:warehouse,destination_warehouse:warehouse,
            outputs:[{...dish.item,quantity:qty+1,line_key:line("lunch"+day),recipe:dish.recipe,
                inputs:parts("kitchen"+day,qty+1,dish.ingredients)}]})
        const buyer=i?customer:hotel
        const total=cents(qty*dish.price)
        const sale=doc("sale","catering"+day,day,"10:30",{...store,department,currency,partner:buyer,seller:person,income_item,
            operation:pre("sale_operation","customer_sale"),total,payable:total,goods:[goods(dish.item,qty,dish.price,"order"+day)]})
        if (returned) doc("customer_return","short",day,"10:45",{...store,department,currency,partner:buyer,sale,total:cents(returned*dish.price),
            goods:[goods(dish.item,returned,dish.price,"cancel")],comment:"One unopened breakfast box returned by the inn"})
        pay("order"+day,day,"11:00",true,sale,buyer,cents(sold*dish.price))
        const drink=cards[i?"106":"112"]
        const count=6+i, amount=cents(count*drink.price)
        const orders=Array.from({length:count},(_,j)=>({
            operation_number:"R"+day+"-"+(100+j),operation_start:date(day,"11:"+String(j*3).padStart(2,"0")),
            operation_end:date(day,"11:"+String(j*3+2).padStart(2,"0")),cashier:person,department:bar,
            lines:[{...drink.item,quantity:1,department:bar,line_key:line("bar"+day+"/"+j),gross_price:drink.price,gross_total:drink.price}],
            payment_types:[{payment_type:j%3?cardPay:cash,amount:drink.price}]}))
        const bills=cents(Math.ceil(count/3)*drink.price),cardsTotal=cents(amount-bills)
        const shift=doc("shift","bar"+day,day,"13:00",{...store,till,head_cashier:person,responsible:person,income_item,revenue:amount,
            total:amount,payable:amount,cash_received:bills,cash_total:bills,card_received:cardsTotal,card_total:cardsTotal,operations:orders})
        doc("output","bar"+day,day,"13:05",{...store,department:bar,shift,pooled:true,
            outputs:[{...drink.item,line_key:line("drinks"+day),quantity:count,recipe:drink.recipe}],
            inputs:parts("drinks"+day,count,drink.ingredients).map(p=>({...p,warehouse}))})
        // Returns before the issue reduce demand. Preparation has already consumed the ingredients.
        doc("output","kitchen"+day,day,"13:10",{...store,department,sale,
            outputs:[{...dish.item,line_key:line("sold"+day),quantity:sold,
                inputs:[{warehouse,line_key:line("portions"+day),part:{...dish.item,quantity:sold}}]}]})
        doc("write_off","waste"+day,day,"13:45",{...store,department,expense_item:loss,comment:"End of service · unsold portion",
            goods:[{...dish.item,quantity:1,line_key:line("waste"+day)}]})
    }
    doc("inventory","pack",11,"15:00",{...store,loss_item:pre("expense_item","shortage"),
        stock:[{...cup,line_key:line("count"),reconciled:true,quantity:208,book_quantity:210,actual_quantity:208}]})
    doc("surplus","lids",11,"15:10",{...store,total:0.5,specify_cost:true,expense_item:pre("expense_item","surplus"),
        goods:[{...lid,quantity:10,cost:0.5,line_key:line("over")}]})
    const cleaning=doc("service_receipt","cleaning",11,"15:30",{...scope,partner:service,total:160,incoming_number:"NC-1051",
        services:[{expense_item,amount:160}]})
    doc("offset","rebate",11,"15:40",{...scope,partner:service,partner_type:pre("partner_type","supplier"),
        basis:cleaning,total:20,costs:[{amount:20,expense_item,department}]})
    doc("banquet","winter",12,"09:30",{...scope,department,partner:customer,venue,event_date:date(19,"13:00"),
        status:pre("banquet_status","approved"),guests:18,currency,total:510,banquet_total:510,
        goods:[eventItem(cards["107"].item,18,8.5),eventItem(cards["109"].item,18,18.5),eventItem(cards["111"].item,8,3)],
        comment:"Alder Street · holiday lunch, upstairs loft"},false)
    doc("timesheet","week",12,"13:00",{...staff,days:team.map(({person,position},i)=>({employee:person,position,norm:160,
        hours:[1,2,3,4,7,8,9,10,11].map(day=>({date:date(day),hours:i===2?5:8}))}))})
    const wages=team.map(({person,position,hourly_rate},i)=>({person,position,accrual_type:pre("accrual_type","hourly_rate"),
        quantity:i===2?45:72,rate:hourly_rate,amount:hourly_rate*(i===2?45:72)}))
    doc("payroll","week",12,"13:15",{...staff,accrual_period:start,total:wages.reduce((s,l)=>s+l.amount,0),employees:wages})
    doc("expense_report","petty",12,"13:25",{...scope,department,employee:person,total:26,
        operations:[{amount:26,item:expense_item,operation:pre("advance_operation","expense")}]})
    doc("dividends","owner",12,"14:00",{...scope,total:120,accruals:[{founder:owner,amount:120}]},false)
    doc("dismissal","relief",13,"15:30",{...staff,dismissal_date:date(13),employees:[{person:porter,position:helper}],comment:"End of relief assignment"},false)
    // The kitchen has a draft production order for each course of the upcoming event.
    for (const key of ["107","109"]) {
        const {item,recipe,ingredients}=cards[key], quantity=18
        doc("preparation","event"+key,19,key==="107"?"08:00":"09:00",{...scope,source_warehouse:warehouse,destination_warehouse:warehouse,
            outputs:[{...item,quantity,line_key:line("event"+key),recipe,inputs:parts("event"+key,quantity,ingredients)}],
            comment:"Alder Street lunch"},false)
    }

    // The two sites share a legal entity. The kiosk draft gives the second writer scope a visible document.
    const kioskDivision=card("organization_department","market","Market branch",{owner:organization})
    const kiosk=card("enterprise","market","The Quay • Market kiosk",{prefix:"E2",organizations:[{organization,division:kioskDivision}]})
    const counter=card("department","market","Market counter",{owner:kiosk})
    const pantry=card("warehouse","market","Kiosk supplies",{owner:kiosk,department:counter})
    const supplier=card("partner","packaging","Harbor Paper Supply",{currency,enterprise:kiosk,supplier:true,by_document:true,
        payment_days:14,legal_status:true})
    doc("receipt","market",12,"08:30",{enterprise:kiosk,organization,warehouse:pantry,partner:supplier,currency,
        incoming_number:"HP-1212",source_number:"HP-1212",total:12,
        goods:[{...goods(cup,100,0.12,"market-cups"),book_quantity:100,book_cost:12}],
        comment:"Market kiosk · check cup delivery before posting"},false)

    const readers=card("access_group","reader","Coffee & Kitchen readers",{active:true})
    const writers=card("access_group","mixed","Market kiosk writers",{active:true})
    card("access_group","editor","Reference editors",{active:true,edit_reference:true})
    reg("access_grant","reader",{access_group:readers,enterprise,permission:pre("access_permission","enterprise_read")})
    reg("access_grant","mixed",{access_group:writers,enterprise:kiosk,permission:pre("access_permission","enterprise_write")})
    return rows
}

export function namesJSON(value:any):any {
    if (Array.isArray(value)) return value.map(namesJSON)
    if (!value || typeof value!=="object") return value
    return Object.fromEntries(Object.entries(value).filter(([,v])=>v!==undefined)
        .map(([k,v])=>[k==="_r"?k:k+"$",namesJSON(v)]))
}

export function wire(m:Model,entry:Entry) {
    const obj=m[entry.type].adjust_value$(namesJSON(entry.data))
    return [entry.key,entry.type,obj.toJSON("0"),...(entry.files?[entry.files]:[])]
}
