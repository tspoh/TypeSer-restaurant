// One calendar for both sizes. Monetary calculations use cents, recipe weights use grams.
export const version = "restaurant-2025-v2"
export const seed = 20250101
export const batchSize = 48
type Fields = Record<string, any>
export type Entry = {key: string, type: string, data: Fields}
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
const pad = (n:number) => String(n).padStart(4,"0")
const range = (length:number) => Array.from({length}, (_,i)=>i)
// Indices are persistent product identities. Append new products only in a new plan revision.
const names = [
    "Green coffee", "Roasted coffee", "Coffee 250 g", "Coffee bag", "Paper label", "Bread flour", "Salt",
    "Pastry dough", "Croissant", "Morning breakfast", "Milk", "Cocoa beans", "Cocoa blend", "Mineral water",
    "Lemon slice", "Mint", "Whipped cream", "Cream", "Honey", "Breakfast tray", "Picnic tray", "Cinnamon",
    "Oats", "Rice", "Brown sugar", "Vanilla", "Cardamom", "Hazelnuts", "Almonds", "Walnuts",
    "Dried berries", "Orange peel", "Coconut", "Sesame", "Rye flour", "Yeast", "Tea leaves", "Butter",
    "Caramel", "Chocolate", "Apricot jam", "Apple juice", "Peach nectar", "Grape juice", "Lemonade",
    "Cranberry juice", "Soda", "Apple chips", "Chocolate bar", "Muesli", "Granola", "Coffee filter",
    "Tea bag", "Cookie box", "Paper cup", "Lid", "Napkin", "Straw", "Gift card", "Paper wrap"
]
const products = [1,2,7,8,9,12,16]
const modes = [
    [3,4,6,9,13,14,15,16,17,19,20,51,52,53,54,55,56,57,58,59],
    [5,10,18,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37]
]
const mode = (i:number) => modes[0].includes(i) ? "none" : modes[1].includes(i) ? "quantity" : "quantity_cost"
const weight = (i:number) => [0,1,5,6,7,10,11,12,17,18].includes(i) || (i>=21 && i<41)
const kind = (i:number) => products.includes(i) ? "product" : i===3 || i===4 || i>=51 ? "material" :
    i===13 || i===19 || i===20 || i>=41 ? "good" : "ingredient"

export function* restaurantPlan(m:Model, large:boolean): Generator<Entry> {
    // Fictional brands and trading names. Technical indices never enter a display name.
    const places = ["Willow","Elm","Aspen","Oak","Maple","Pine","Birch","Cedar","Ash","Alder","Beech","Linden"]
    const brands = places.flatMap(tree=>["Meadow","Vale","Point","Brook","Ridge"].map(place=>tree+" "+place))
    const productName = (family:number,i:number) => family ? names[i]+" · "+brands[family] : names[i]
    const pre = (t:string, k:string):string => m["rest_"+t][k+"$"].ref_guid_$
    const ref = (type:string,k:string) => uuid(type+"/"+k,m["rest_"+type].code$)
    const rows:Entry[] = []
    function add(type:string,k:string,fields:Fields,register=false) {
        const id = ref(type,k)
        rows.push({key:type+"/"+k,type:"rest_"+type,data:register?fields:{ref:id,...fields}})
        return id
    }
    const counters = new Map<string,number>()
    const prefixes = new Map<string,string>()
    function next(type:string,scope:string,prefix:string) {
        const key=type+"/"+scope
        const n=(counters.get(key)??0)+1
        counters.set(key,n)
        const width=m["rest_"+type].fields_$.code$.value_type$.length$-prefix.length
        if (!(width>=String(n).length)) throw Error(key+" code overflow")
        return prefix+String(n).padStart(width,"0")
    }
    function card(type:string,n:number,description:string,fields:Fields={},code?:string|number) {
        if (m["rest_"+type].auto_numbering$ && code===undefined) {
            const owner=fields.owner
            code=next(type,owner??"",owner ? prefixes.get(owner)??"" : "D")
        }
        const id=add(type,String(n),{description,code,...fields})
        if (fields.prefix) prefixes.set(id,fields.prefix)
        return id
    }
    const usd = card("currency",0,"Demo dollar",{full_name:"US dollar"},"USD")
    const eur = card("currency",1,"Demo euro",{full_name:"Euro"},"EUR")
    const bank = card("bank",0,"Fable Bank",{},93001)
    const income = card("income_item",0,"Cafe sales")
    const expense = card("expense_item",0,"Kitchen costs")
    const cashItems = ["inflow","outflow"].map((side,i)=>card("cash_flow_item",i,i?"Purchases":"Sales",
        {direction:pre("flow_direction",side),activity:pre("activity","operating")}))
    const payments = ["cash_payment","card_payment"].map((method,i)=>card("payment_type",i,i?"Card":"Cash",
        {payment_method:pre("settlement_method",method)}))
    const contacts = (n:number) => [{category:pre("contact_type","email_address"),
        representation:"team"+n+"@example.invalid",fields:[{name:"Team",value:"Kitchen "+n}]}]
    const profile = (n:number,owner:string) => card("legal_profile",n,["Company officers","Operations team","Authorized suppliers"][n%3],
        {owner,director:"Robin Sample",director_position:"Director",chief_accountant:"Morgan Example",cashier:"Sam Demo"})
    for (let c=0;c<(large?250:1);c++) {
        const day = Math.floor(c*365/250)
        const date = (minute:number,offset=0) => new Date(Date.UTC(2025,0,day+1+offset,6,minute)).toISOString()
        const site = c%5, group = c%25, family = c<60?c:1+(c-1)%59
        const location = ["Harbor","Grove","Hill","River","Market"][site]
        if (c<5) {
            const organization = card("organization",site,"Fable Foods "+location,{contacts:contacts(site),prefix:"F"+site})
            const division = card("organization_department",site,"Food service",{owner:organization})
            const owner = card("enterprise",site,location+" Coffee",
                {prefix:"C"+site,organizations:[{organization,division}]})
            const department = card("department",site*2,"Kitchen",{owner})
            card("department",site*2+1,"Coffee bar",{owner})
            const keeper = card("person",site,["Alex Baker","Casey Reed","Dana Lewis","Elliot Moss","Jo Avery"][site])
            const stores = ["Raw materials","Roasting and packing","Bakery","Cafe"].map((name,i)=>
                card("warehouse",site*4+i,name,{owner,department:i===3?ref("department",String(site*2+1)):department,keeper}))
            card("user",site,["Kim Stone","Ari Ford","Lee Hayes","Jules Hart","Rae Wells"][site],{contacts:contacts(10+site),default_enterprise:owner,
                default_organization:organization,default_department:department,default_warehouse:stores[0]})
            card("till",site,"Cafe till",{owner,organization,currency:usd,point_of_sale:true})
            for (const i of [0,1]) {
                card("external_system",site*2+i,location+(i?" Dispatch":" Checkout"),{enterprise:owner})
                card("bank_account",site*2+i,i?"Payroll":"Operating account",{bank,owner:organization,currency:usd,
                    account_number:"DEMO-"+site+"-"+i},94001+site*2+i)
            }
            profile(site*3,organization)
            profile(site*3+1,owner)
        }
        const at = (type:string,n=site) => ref(type,String(n))
        const enterprise=at("enterprise"), organization=at("organization"), author=at("user"), till=at("till")
        const department=at("department",site*2), bar=at("department",site*2+1), person=at("person")
        const [raw,roast,bakery,cafe] = range(4).map(i=>at("warehouse",site*4+i))
        const partner = (i:number) => at("partner",group*12+i)
        if (c<25) {
            for (const i of range(12)) {
                const n=group*12+i
                const supplier=i<6
                const business=brands[group]+" "+["Farms","Mills","Orchards","Packaging","Dairy","Foods",
                    "Bistro","Bakery","Hotel","Deli","Kitchen","Cafe"][i]
                const catalog=card("partner_catalog",n,business+" prices")
                card("partner",n,group===0&&(i===6||i===7)?(i===6?"Customer A":"Customer B"):business,
                    {currency:usd,supplier,buyer:!supplier,enterprise,by_document:true,default_catalog:catalog})
            }
            if (c<5) profile(site*3+2,partner(0))
        }
        for (const [i,currency] of [usd,eur].entries())
            add("exchange_rate",c+"/"+i,{period:date(-360),currency,exchange_rate:i?(10800+c%300)/10000:1,multiplier:1},true)
        const index = (i:number) => family*60+i
        const sku = (i:number) => at("sku",index(i))
        const unit = (i:number,alternate=false) => at("uom",index(i)*2+Number(alternate))
        const item = (i:number,q:number,alternate=false) => ({sku:sku(i),uom:unit(i,alternate),quantity:q})
        if (c<60) for (const i of names.keys()) {
            const n=index(i), description=productName(family,i)
            card("sku",n,description,{kind:pre("sku_kind",kind(i)),series_mode:pre("series_mode",mode(i)),
                sku_type:pre("sku_type",i===9?"bundle":kind(i)==="material"?"supplies":products.includes(i)?"intermediate":"ingredient"),
                inventory_enabled:true,uom:unit(i),income_item:income,vat_rate:pre("vat_rate","exempt")})
            for (const a of [0,1]) {
                const symbol=weight(i)?a?"g":"kg":a?"pack":"pc"
                card("uom",n*2+a,weight(i)?a?"Gram":"Kilogram":a?"Pack":"Piece",{owner:sku(i),symbol,factor:a?weight(i)?0.001:6:1})
            }
            add("barcode",String(n),{sku:sku(i),barcode:"DEMO-"+pad(n)},true)
            function property(name:string,value:unknown) {
                add("sku_value",n+"/"+name,{sku:sku(i),property:pre("sku_property",name),value},true)
            }
            if (kind(i)==="ingredient") property("shelf_life",30+n%90)
            if (kind(i)==="product") {
                property("origin",["Colombia","Brazil","Ethiopia","Peru","Kenya"][family%5])
                property("organic",n%2===0)
            }
        }
        const trade = (p:number,i:number) => card("partner_sku",c*12+p,productName(family,i),
            {owner:at("partner_catalog",group*12+p),sku:sku(i),base_unit:unit(i)})
        const imported = trade(0,0), other = trade(2,5)
        const customers = [6,7,8+Math.floor(c/25)%4]
        const buyers = customers.map(p=>trade(p,p>=8?13:2))
        let step=0
        function doc(type:string,k:string,fields:Fields) {
            const id=c+"/"+k
            const time=++step*10
            const common={code:next(type,date(time).slice(0,4),"D"),date:date(time),posted:false,author}
            const data:Fields={...common,...(type==="supplier_prices"||type==="recipe"?{}:
                type==="menu"?{enterprise}:{enterprise,organization}),...fields}
            add(type,id,data)
            return data
        }
        const docRef=(type:string,k:string)=>ref(type,c+"/"+k)
        const line=(k:string)=>uuid("line/"+c+"/"+k)
        const section=(k:string)=>pre("stock_section",k)
        const alloc = (key:string,i:number,series:string,q:number,warehouse:string,source?:Fields,alternate=false) =>
            ({line_key:line(key),series,quantity:q,uom:unit(i,alternate),warehouse,...source})
        const from = (type:string,k:string,key:string,series:string,part="goods") =>
            ({source_document:docRef(type,k),source_section:section(part),source_line:line(key),source_series:series})
        const seriesCount = new Map<number,number>()
        function lot(i:number,label:string) {
            const j=(seriesCount.get(i)??0)+1
            seriesCount.set(i,j)
            return add("series",c+"/"+label,{description:/^[LS]\d+$/.test(label)?(label[0]==="L"?"Primary delivery":"Second delivery"):label,owner:sku(i),code:10*c+j,
                produced_at:date(step*10+10),expires_at:date(0,14+j),supplier_number:products.includes(i)?"":"LOT-"+pad(c)+"-"+j})
        }
        const bagPrice=1200+(c%13)*25, breakfastPrice=800+(c%7)*20
        const roastYield=8500-(c%4)*100
        // Keep the roast cost per kg exact as the yield varies.
        const perKg=[1000+c%11*100,1200+c%11*100]
        const beanPrices=perKg.map(p=>p*roastYield/10000)
        // Recipe parts are [item, quantity, optional alternate unit flag].
        const recipes = [
            [1,roastYield/1000,[[0,10]]], [2,1,[[1,250,1],[3,1],[4,1]]],
            [7,20,[[5,20],[6,1]]], [8,120,[[7,20]]], [9,1,[[1,20,1],[8,1],[10,1]]],
            [12,10,[[11,10]]]
        ] as const
        for (const [j,[i,q,parts]] of recipes.entries()) doc("recipe","recipe"+j,{
            ...withoutQuantity(item(i,q)),input_norm:q,print_enterprise:enterprise,print_organization:organization,
            print_warehouse:raw,department,estimator:person,method:"Prepare "+names[i],
            ingredients:parts.map(p=>item(p[0],p[1],p.length===3))})
        for (const j of [0,1]) {
            doc("supplier_prices","price"+j,{partner:partner(j),partner_input:!j,
                goods:[{partner_sku:j?sku(0):imported,partner_unit:unit(0),gross_price:beanPrices[j]/100,net_price:beanPrices[j]/100}]})
            doc("menu","menu"+j,{till,partner:partner(9+j),department:j?bar:department,list:[{sku:sku(j?9:2),
                price:(j?breakfastPrice:bagPrice)/100,departments:[department,bar].map((d,n)=>
                    ({department:d,price:((j?breakfastPrice:bagPrice)+n*50)/100}))}]})
        }
        const money=(cents:number,total:number)=>({net_price:cents/100,gross_price:cents/100,net_total:total/100,gross_total:total/100})
        const deliveries:Fields[][]=[
            [{i:0,q:10,price:beanPrices[0],label:"G1",alias:imported}],
            [{i:0,q:10,price:beanPrices[1],label:"G2"}],
            [{i:5,q:25,price:1195,label:"F",alias:other}],
            [{i:3,q:44,price:35},{i:4,q:44,price:15}],
            [{i:6,q:1,price:100},
                {i:10,q:100,price:80,label:"M"},{i:11,q:4,price:600,label:"C1"},{i:11,q:6,price:600,label:"C2"},
                {i:13,q:10,price:498,alt:true},{i:14,q:40,price:20},{i:15,q:40,price:10},
                {i:17,q:10,price:50},{i:18,q:5000.001,price:0,label:"H",alt:true}],
            []
        ]
        for (const i of range(60).slice(19)) deliveries[4+i%2].push({i,q:10+c%9,price:50+i+c%19,label:"L"+i})
        for (const i of range(6).map(n=>21+n)) deliveries[5-i%2].push({i,q:5,price:65+i+c%19,label:"S"+i})
        const lots:Record<string,string>={}
        for (const [j,entries] of deliveries.entries()) {
            const allocations:Fields[]=[]
            let total=0
            const goods=entries.map(({i,q,price,label,alias,alt})=>{
                const key="buy"+j+"/"+(label??i)
                if (mode(i)!=="none") {
                    lots[label]=lot(i,label)
                    allocations.push({...alloc(key,i,lots[label],q,raw,undefined,alt),section:section("goods")})
                }
                const amount=price*q
                total+=amount
                return {stock_sku:sku(i),uom:unit(i,alt),quantity:q,book_quantity:q,partner_sku:alias??sku(i),
                    ...money(price,amount),book_cost:amount/100,line_key:line(key)}
            })
            doc("receipt","buy"+j,{partner:partner(j),warehouse:j===3?roast:raw,currency:usd,partner_input:!!entries[0].alias,
                source_number:"SOURCE-"+pad(c)+j,incoming_number:"IN-"+pad(c)+j,
                ...(j<2?{external_system:at("external_system",site*2+j),external_code:"E"+pad(c)}:{}),
                goods,total:total/100,allocations})
        }
        const bought=(j:number,label:string)=>from("receipt","buy"+j,"buy"+j+"/"+label,lots[label])
        const made=(k:string)=>from("preparation",k,k,lots[k],"outputs")
        type Part = [number,number,number,string?,Fields?,boolean?]
        function produce(k:string,i:number,q:number,recipe:number,source:string,dest:string,parts:Part[],pooled:boolean) {
            const outputs=lot(i,k)
            lots[k]=outputs
            const allocations:Fields[]=[{...alloc(k,i,outputs,q,dest),section:section("outputs")}]
            const conversions:Fields[]=[]
            let total=0
            const inputs=parts.map(([n,qty,cost,label,origin,alt])=>{
                total+=cost
                const key=k+"/use/"+(label??n)
                const part=item(n,qty,alt)
                if (label) allocations.push({...alloc(key,n,lots[label],qty,source,origin,alt),section:section("inputs")})
                conversions.push({input_line:line(key),input_series:label?lots[label]:undefined,output_line:line(k),
                    output_series:outputs,input_quantity:qty,input_uom:part.uom})
                return {part,line_key:line(key),cost:cost/100}
            })
            doc("preparation",k,{source_warehouse:source,destination_warehouse:dest,pooled,specify_cost:true,
                total:total/100,inputs:pooled?inputs:[],outputs:[{...item(i,q),cost:total/100,line_key:line(k),
                    recipe:docRef("recipe","recipe"+recipe),inputs:pooled?[]:inputs}],allocations,conversions})
        }
        for (const j of [0,1]) produce("R"+(j+1),1,roastYield/1000,0,raw,roast,
            [[0,10,beanPrices[j]*10,"G"+(j+1),bought(j,"G"+(j+1))]],!!j)
        for (const j of [0,1]) {
            const n=j?20:24, label="R"+(j+1)
            produce("P"+(j+1),2,n,1,roast,roast,[[1,n*250,perKg[j]*n/4,label,made(label),true],
                [3,n,n*35],[4,n,n*15]],!!j)
        }
        produce("Dough",7,20,2,raw,bakery,[[5,20,23900,"F",bought(2,"F")],[6,1,100]],false)
        produce("Bread",8,120,3,bakery,bakery,[[7,20,24000,"Dough",made("Dough")]],true)
        produce("Blend",12,10,5,raw,roast,[[11,4,2400,"C1",bought(4,"C1")],[11,6,3600,"C2",bought(4,"C2")]],false)
        const moves:Part[]=[[8,100,20000,"Bread",made("Bread")],[1,2,perKg[0]*2,"R1",made("R1")],[10,100,8000,"M",bought(4,"M")]]
        for (const [j,[i,q,cost,label,origin]] of moves.entries()) {
            const k="move"+j
            const goods=[{...item(i,q),cost:cost/100,line_key:line(k)}]
            if (j===2) goods.push({...item(17,4),cost:2,line_key:line("cream")})
            doc("transfer",k,{source_warehouse:[bakery,roast,raw][j],destination_warehouse:cafe,goods,specify_cost:true,
                allocations:[{...alloc(k,i,lots[label!],q,[bakery,roast,raw][j],origin),section:section("goods")}]})
        }
        const packCosts=perKg.map(p=>p/4+50)
        for (const j of [0,1,2]) {
            const k="sale"+j, extra=j===2
            const q=extra?2:10, price=extra?200:bagPrice
            const cost=extra?166:j?packCosts[0]*6+packCosts[1]*4:packCosts[0]*10
            const total=q*price+(extra?50:0)
            const child={stock_sku:sku(14),quantity:1,uom:unit(14),...money(50,50),cost:0.2,line_key:line("lemon")}
            doc("sale",k,{warehouse:extra?raw:roast,currency:usd,partner:partner(customers[j]),department,
                operation:pre("sale_operation","customer_sale"),seller:person,total:total/100,payable:total/100,specify_cost:true,
                goods:[{stock_sku:sku(extra?13:2),partner_sku:buyers[j],uom:unit(extra?13:2),quantity:q,...money(price,q*price),
                    cost:cost/100,line_key:line(k),_r:extra?[child]:[]}],
                allocations:extra?[]:(j?["P1","P2"]:["P1"]).map(label=>({
                    ...alloc(k,2,lots[label],!j?10:label==="P1"?6:4,roast,made(label)),section:section("goods")}))})
        }
        doc("customer_return","back",{sale:docRef("sale","sale1"),warehouse:roast,currency:usd,partner:partner(7),
            write_off:false,total:bagPrice*2/100,goods:[{stock_sku:sku(2),partner_sku:buyers[1],quantity:2,uom:unit(2),
                line_key:line("back"),...money(bagPrice,bagPrice*2)}],
            allocations:[{...alloc("back",2,lots.P2,2,roast,from("sale","sale1","sale1",lots.P2)),section:section("goods")}]})
        doc("supplier_return","flour",{partner:partner(2),currency:usd,partner_input:true,warehouse:raw,total:11.95,
            goods:[{partner_sku:other,stock_sku:sku(5),receipt:docRef("receipt","buy2"),line_key:line("flour"),
                uom:unit(5),quantity:1,book_quantity:1,...money(1195,1195),cost:11.95}],
            allocations:[{...alloc("flour",5,lots.F,1,raw,bought(2,"F")),section:section("goods")}]})
        const paid=(i:number,cents:number)=>({payment_type:payments[i],amount:cents/100})
        const saleLine=(k:string,i:number,q:number,price:number,parent?:string,alternate=false)=>({
            ...item(i,q,alternate),department:bar,line_key:line(k),gross_price:price/100,gross_total:q*price/100,
            component_of:parent?line(parent):undefined})
        const shift={warehouse:cafe,till,responsible:person,head_cashier:person,income_item:income}
        const checks=[40,60].map((q,j)=>{
            const k="check"+j, cost=q*breakfastPrice
            return {operation_number:"C"+pad(c)+j,operation_start:date(step*10+2+j),operation_end:date(step*10+6+j),
                cashier:person,line_key:line("operation"+j),department:bar,
                lines:[saleLine(k,9,q,breakfastPrice),saleLine(k+"coffee",1,q*20,0,k,true),
                    saleLine(k+"bread",8,q,0,k),saleLine(k+"milk",10,q,0,k)],
                payment_types:j?[paid(1,cost)]:[paid(0,cost/2),paid(1,cost/2)]}
        })
        doc("shift","morning",{...shift,operations:checks,revenue:breakfastPrice,total:breakfastPrice,payable:breakfastPrice,
            cash_received:breakfastPrice/5,cash_total:breakfastPrice/5,card_received:4*breakfastPrice/5,card_total:4*breakfastPrice/5})
        doc("shift","evening",{...shift,customer:partner(11),lines:[{...saleLine("cup",16,4,300),_r:[saleLine("extra",17,1,50)]}],
            payment_types:[paid(0,1250)],total:12.5,revenue:12.5,payable:12.5,cash_received:12.5,cash_total:12.5})
        const outputs:Fields[]=[],inputs:Fields[]=[],allocations:Fields[]=[],conversions:Fields[]=[]
        const total=perKg[0]*2+28000
        for (const [j,[i,q,cost,label]] of moves.entries()) {
            const key="breakfast/"+i, qty=j===1?2000:q, part=item(i,qty,j===1)
            inputs.push({line_key:line(key),part,warehouse:cafe,cost:cost/100})
            allocations.push({...alloc(key,i,lots[label!],qty,cafe,from("transfer","move"+j,"move"+j,lots[label!]),j===1),
                section:section("inputs")})
            for (const n of [40,60]) conversions.push({input_line:line(key),input_series:lots[label!],output_line:line("out"+n),
                input_quantity:qty*n/100,input_uom:part.uom})
        }
        for (const [j,n] of [40,60].entries()) outputs.push({...item(9,n),line_key:line("out"+n),sale_line:line("check"+j),
            cost:total*n/10000,recipe:docRef("recipe","recipe4")})
        doc("output","breakfast",{shift:docRef("shift","morning"),warehouse:cafe,department:bar,pooled:true,total:total/100,
            specify_cost:true,outputs,inputs,allocations,conversions})
        doc("output","cup",{shift:docRef("shift","evening"),warehouse:cafe,department:bar,pooled:false,total:1.5,
            specify_cost:true,outputs:[{...item(16,4),sale_line:line("cup"),line_key:line("outCup"),cost:1.5,
                inputs:[{part:item(17,3),warehouse:cafe,cost:1.5,line_key:line("useCream")}]}],
            conversions:[{input_line:line("useCream"),output_line:line("outCup"),input_quantity:3,input_uom:unit(17)}]})
        doc("write_off","loss",{warehouse:bakery,expense_item:expense,specify_cost:true,total:10,
            goods:[{...item(8,5),line_key:line("loss"),cost:10}],
            allocations:[{...alloc("loss",8,lots.Bread,5,bakery,made("Bread")),section:section("goods")}]})
        const counted=(key:string,book:number,actual:number)=>({...withoutQuantity(item(18,0)),line_key:line(key),
            book_quantity:book,actual_quantity:actual})
        const counts=[counted("left",2,2),counted("right",3.000001,3)]
        const summary=counted("sum",5.000001,5)
        doc("inventory","count",{warehouse:raw,loss_item:expense,stock:counts.map((row,i)=>({
            ...item(19+i,10+c%9),line_key:line("tray"+i),book_quantity:10+c%9,actual_quantity:10+c%9,_r:[row]})),
            components:[summary],allocations:[...counts,summary].map(({line_key,book_quantity,actual_quantity},i)=>({
                line_key,book_quantity,actual_quantity,uom:unit(18),series:lots.H,warehouse:raw,
                section:section(i===2?"components":"stock"),...bought(4,"H")}))})
        for (const j of [0,1,2]) {
            const out=j===2, amount=out?beanPrices[0]*10:bagPrice*(j?8:10)
            const basis=out?docRef("receipt","buy0"):docRef("sale","sale"+j)
            doc(out?"cash_out":"cash_in","cash"+j,{basis,currency:usd,cash_location:till,cash:true,exchange_rate:1,
                operation:out?pre("expense_operation","pay_supplier"):pre("income_operation","customer_receipt"),
                partner:partner(out?0:j+6),cash_item:cashItems[Number(out)],total:amount/100,
                payment_details:[{settlement_document:basis,item:out?expense:income,exchange_rate:1,multiplier:1,payment_amount:amount/100}]})
        }
        yield* rows
        rows.length=0
    }
}

function withoutQuantity({sku,uom}:{sku:string,uom:string}) { return {sku,uom} }

export function namesJSON(value:any):any {
    if (Array.isArray(value)) return value.map(namesJSON)
    if (!value || typeof value!=="object") return value
    return Object.fromEntries(Object.entries(value).filter(([,v])=>v!==undefined)
        .map(([k,v])=>[k==="_r"?k:k+"$",namesJSON(v)]))
}

export function wire(m:Model,entry:Entry) {
    const obj=m[entry.type].adjust_value$(namesJSON(entry.data))
    return [entry.key,entry.type,obj.toJSON("0")]
}

export function* batches(m:Model,large:boolean) {
    let batch:unknown[]=[]
    for (const row of restaurantPlan(m,large)) {
        if (row.type==="rest_sku" && batch.length>batchSize-3) {
            yield JSON.stringify(batch)
            batch=[]
        }
        batch.push(wire(m,row))
        if (batch.length===batchSize || row.key==="cash_out/0/cash2") {
            yield JSON.stringify(batch)
            batch=[]
        }
    }
    if (batch.length) yield JSON.stringify(batch)
}
