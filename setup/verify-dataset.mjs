// Recalculate the Restaurant control figures from setup/plan.ts without a server.
// Stock is valued lot by lot with cumulative rounding to cents, as in the posting
// procedure: an issue of q units costs round(cost * (taken + q) / qty) - round(cost * taken / qty).
// Warehouses are ignored. The control items stay in the kitchen pantry.

const micro = n => Math.round(n * 1e6)
const cents = n => Math.round(n * 100)
const money = c => c / 100
const units = m => m / 1e6

export function recalculate(entries) {
    const byKey = new Map(entries.map(e => [e.key, e]))
    const byRef = new Map(entries.filter(e => e.data.ref).map(e => [e.data.ref, e]))
    const entry = key => {
        const found = byKey.get(key)
        if (!found) throw new Error("The sample has no entry " + key)
        return found
    }
    const sku = key => entry("sku/" + key).data.ref
    const label = item => byRef.get(item)?.data.description ?? item
    const factor = uom => {
        const unit = byRef.get(uom)
        if (unit?.type !== "rest_uom" || typeof unit.data.factor !== "number") throw new Error("Unknown unit " + uom)
        return unit.data.factor
    }
    const quantity = part => micro(part.quantity * factor(part.uom))

    const lots = []
    function issue(item, q, series) {
        let left = q, charged = 0
        for (const lot of lots.filter(l => l.sku === item && (series === undefined || l.series === series))) {
            const take = Math.min(left, lot.qty - lot.taken)
            if (take <= 0) continue
            charged += Math.round(lot.cost * (lot.taken + take) / lot.qty) - Math.round(lot.cost * lot.taken / lot.qty)
            lot.taken += take
            left -= take
            if (!left) break
        }
        if (left) throw new Error("Insufficient stock for " + label(item))
        return charged
    }
    const seriesFor = (d, lineKey) => d.allocations?.find(a => a.line_key === lineKey)?.series

    const documents = entries.filter(e => typeof e.data.posted === "boolean")
    const posted = documents.filter(e => e.data.posted)
        .map((e, order) => ({e, order}))
        .sort((a, b) => a.e.data.date.localeCompare(b.e.data.date) || a.order - b.order)
        .map(x => x.e)
    const outputs = new Map(), preparations = new Map(), writeOffs = new Map()
    for (const {type, key, data: d} of posted) {
        switch (type) {
            case "rest_receipt":
                for (const line of d.goods) lots.push({sku: line.stock_sku, series: seriesFor(d, line.line_key),
                    qty: quantity(line), cost: cents(line.book_cost ?? line.net_total), taken: 0})
                break
            case "rest_supplier_return":
                for (const line of d.goods) issue(line.stock_sku, quantity(line))
                break
            case "rest_preparation":
                preparations.set(key, d.outputs.map(out => {
                    const cost = out.inputs.reduce((s, i) => s + issue(i.part.sku, quantity(i.part), seriesFor(d, i.line_key)), 0)
                    if (d.specify_cost && cents(out.cost) !== cost) throw new Error(key + ": the stated cost differs from its inputs")
                    lots.push({sku: out.sku, qty: quantity(out), cost, taken: 0})
                    return {sku: out.sku, qty: quantity(out), cost}
                }))
                break
            case "rest_output": {
                // Pooled inputs belong to the only output line. Each input keeps its own charge.
                if (d.inputs?.length && d.outputs.length !== 1) throw new Error(key + ": pooled inputs need an explicit allocation")
                outputs.set(key, d.outputs.map((out, i) => {
                    const inputs = [...(i ? [] : d.inputs ?? []), ...(out.inputs ?? [])].map(input => ({sku: input.part.sku,
                        cost: issue(input.part.sku, quantity(input.part), seriesFor(d, input.line_key))}))
                    return {sku: out.sku, qty: quantity(out), cost: inputs.reduce((s, x) => s + x.cost, 0), inputs}
                }))
                break
            }
            case "rest_write_off":
                writeOffs.set(key, d.goods.map(line => ({sku: line.sku, qty: quantity(line), cost: issue(line.sku, quantity(line))})))
                break
        }
    }

    const sum = (rows, f) => rows.reduce((s, r) => s + f(r), 0)
    const docs = type => posted.filter(e => e.type === type)
    const shiftLines = d => d.operations.flatMap(o => o.lines)
    const line = (map, key, item) => {
        const found = map.get(key)?.find(l => l.sku === item)
        if (!found) throw new Error(key + " has no line for " + label(item))
        return found
    }

    const flatWhite = sku("112")
    const cups = shiftLines(entry("shift/bar2").data).filter(l => l.sku === flatWhite)
    const drinks = line(outputs, "output/bar2", flatWhite)
    const ingredient = key => sum(drinks.inputs.filter(i => i.sku === sku(key)), i => i.cost)
    const fwRevenue = sum(cups, l => cents(l.gross_total))

    const syrniki = sku("101")
    const sold = entry("sale/catering2").data.goods.filter(l => l.stock_sku === syrniki)
    const refunded = entry("customer_return/short").data.goods.filter(l => l.stock_sku === syrniki)
    const prepared = line(preparations, "preparation/lunch2", syrniki)
    const issued = line(outputs, "output/kitchen2", syrniki)
    const wasted = line(writeOffs, "write_off/waste2", syrniki)
    const batch = lots.find(l => l.sku === syrniki)

    const shifts = sum(docs("rest_shift"), e => sum(shiftLines(e.data), l => cents(l.gross_total)))
    const wholesale = sum(docs("rest_sale"), e => sum(e.data.goods, l => cents(l.gross_total)))
    const returns = sum(docs("rest_customer_return"), e => sum(e.data.goods, l => cents(l.gross_total)))
    const costOfSales = sum([...outputs.values()].flat(), l => l.cost)
    const waste = [...writeOffs.values()].flat()

    return {
        dataset: {documents: documents.length, types: new Set(documents.map(e => e.type)).size, posted: posted.length},
        flatWhite: {cups: sum(cups, l => l.quantity), revenue: money(fwRevenue), coffee: money(ingredient("roast")),
            milk: money(ingredient("milk")), water: money(ingredient("water")), cost: money(drinks.cost),
            profit: money(fwRevenue - drinks.cost)},
        syrniki: {prepared: units(prepared.qty), batchCost: money(prepared.cost),
            shipped: sum(sold, l => l.quantity), returned: sum(refunded, l => l.quantity),
            sold: sum(sold, l => l.quantity) - sum(refunded, l => l.quantity),
            revenue: money(sum(sold, l => cents(l.gross_total)) - sum(refunded, l => cents(l.gross_total))),
            cost: money(issued.cost), writtenOff: units(wasted.qty), writeOffCost: money(wasted.cost),
            left: units(batch.qty - batch.taken), leftCost: money(prepared.cost - issued.cost - wasted.cost)},
        december: {shifts: money(shifts), wholesale: money(wholesale), returns: money(returns),
            sales: money(shifts + wholesale - returns), outputs: outputs.size, cost: money(costOfSales),
            profit: money(shifts + wholesale - returns - costOfSales)},
        writeOffs: {count: waste.length, cost: money(sum(waste, l => l.cost))},
    }
}

/** Compare each figure with setup/expected.json. */
export function compare(expected, actual, prefix = "") {
    const checks = []
    for (const [key, value] of Object.entries(expected)) {
        const name = prefix ? prefix + "." + key : key
        if (value && typeof value === "object") checks.push(...compare(value, actual?.[key], name))
        else checks.push({name, expected: value, actual: actual?.[key] ?? null, ok: Object.is(value, actual?.[key])})
    }
    return checks
}
