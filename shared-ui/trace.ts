import {isEmptyRef$, refGuid$, sameRef$} from "typeser/ref"
import type {rest_report_node} from "../md"

export type TraceMode = "selected" | "all"

export interface TraceLine {
    caption: string
    cost: number
    document?: rest_report_node
}

export interface DepartmentAllocation {
    department$: rest_report_node["department$"]
    qty: number
    cost: number
    outputs: rest_report_node[]
}

export interface SaleTraceSummary {
    mode: TraceMode
    sold: number
    revenue: number
    cost: number
    profit: number
    required: number
    costed: number
    linkedRequired: number
    linkedCosted: number
    linkedRevenue: number
    linkedCost: number
    openQty: number
    crossPeriodCosted: number
    otherDeptCosted: number
    provisional: boolean
    crossPeriod: boolean
    departmentSplitAmbiguous: boolean
    lines: TraceLine[]
    sales: rest_report_node[]
    outputs: rest_report_node[]
    returns: rest_report_node[]
    uncosted: rest_report_node[]
    unallocatedOutputs: rest_report_node[]
    unallocatedCost: number
    allocatedByDept: DepartmentAllocation[]
    preparation?: rest_report_node
    waste?: rest_report_node
    balance?: rest_report_node
    reconcilesBatch: boolean
    relatedDocs: rest_report_node[]
}

export interface ReportCoverageInfo {
    visible: boolean
    provisional: boolean
    canOpenUncosted: boolean
    title: string
    linkedProfit: number
}

// Match PostgreSQL rest_decimal_6 (6 fractional digits) and rest_amount (2 fractional digits)
// using integer scaled arithmetic to avoid binary floating-point drift (e.g. 0.1 + 0.7 !== 0.8).
const QTY_SCALE = 1_000_000
const toMicro = (value: number | undefined | null) => Math.round((value ?? 0) * QTY_SCALE)
const fromMicro = (micro: number) => micro / QTY_SCALE
const roundQty = (value: number | undefined | null) => fromMicro(toMicro(value))
const qtyLt = (a: number, b: number) => toMicro(a) < toMicro(b)
const qtyGt = (a: number, b: number) => toMicro(a) > toMicro(b)
const qtyEq = (a: number, b: number) => toMicro(a) === toMicro(b)

const sumQty = (rows: rest_report_node[], pick: (row: rest_report_node) => number) =>
    fromMicro(rows.reduce((total, row) => total + toMicro(pick(row)), 0))

const toCents = (value: number | undefined | null) => Math.round((value ?? 0) * 100)
const round2 = (value: number | undefined | null) => toCents(value) / 100
const sumMoney = (rows: rest_report_node[], pick: (row: rest_report_node) => number) =>
    rows.reduce((total, row) => total + toCents(pick(row)), 0) / 100

const isSaleNode = (row: rest_report_node) => row.source$ === "Sale" || row.source$ === "Shift"
const isReturnNode = (row: rest_report_node) => row.source$ === "Return" || row.source$ === "Return loss"

function saleDocumentOf(row: rest_report_node) {
    if (!isEmptyRef$(row.sale_document$)) return row.sale_document$
    return isSaleNode(row) && !isEmptyRef$(row.document$) ? row.document$ : undefined
}

export function quantityText(n: number) {
    return roundQty(n).toLocaleString("en-US", {maximumFractionDigits: 6})
}

export function formatCoverage(costed: number, required: number, unitLabel?: string) {
    const label = unitLabel ? " " + unitLabel : ""
    return `${quantityText(costed)} of ${quantityText(required)}${label} costed`
}

export function formatCostedCell(node: {
    required$: number
    costed$: number
    linked_required$?: number
    linked_costed$?: number
    open_qty$?: number
    cross_period_costed$?: number
    other_dept_costed$?: number
    unallocated_cost$?: number
    shared_costed$?: number
    shared_open_qty$?: number
}) {
    const req = roundQty(node.required$ ?? 0)
    if (toMicro(req) <= 0) return "—"
    const cos = roundQty(node.costed$ ?? 0)
    const linkedReq = roundQty(node.linked_required$ ?? req)
    const linked = roundQty(node.linked_costed$ ?? cos)
    const sharedCosted = roundQty(node.shared_costed$ ?? 0)
    const sharedOpen = roundQty(node.shared_open_qty$ ?? 0)
    const hasShared = toMicro(sharedCosted) > 0 || toMicro(sharedOpen) > 0 || toCents(node.unallocated_cost$ ?? 0) > 0
    const open = roundQty(node.open_qty$ ?? (hasShared ? 0 : Math.max(0, fromMicro(toMicro(linkedReq) - toMicro(linked)))))
    const cross = roundQty(node.cross_period_costed$ ?? 0)
    const other = roundQty(node.other_dept_costed$ ?? 0)
    if (hasShared) return `${quantityText(cos)} of ${quantityText(req)} (shared)`
    if (qtyLt(cos, req) && toMicro(cross) > 0 && toMicro(other) > 0) return `${quantityText(cos)} of ${quantityText(req)} (other dept & date)`
    if (qtyLt(cos, req) && toMicro(cross) > 0) return `${quantityText(cos)} of ${quantityText(req)} (${quantityText(linked)} linked)`
    if (qtyLt(cos, req) && toMicro(other) > 0) return `${quantityText(cos)} of ${quantityText(req)} (other dept)`
    if (qtyLt(cos, req) && toMicro(open) > 0) return `${quantityText(cos)} of ${quantityText(req)} · open`
    if (qtyLt(cos, req) && toMicro(linkedReq) === 0) return `${quantityText(cos)} of ${quantityText(req)} (returned)`
    return `${quantityText(cos)} of ${quantityText(req)}`
}

export function describeReportCoverage(
    node: Pick<rest_report_node,
        "revenue$" | "cost$" | "required$" | "costed$" | "linked_costed$" | "linked_cost$" |
        "linked_required$" | "linked_revenue$" | "open_qty$" | "cross_period_costed$" |
        "other_dept_costed$" | "unallocated_cost$"> & Partial<Pick<rest_report_node, "shared_costed$" | "shared_open_qty$">> | undefined | null,
    formatMoney: (n: number) => string = n => n.toFixed(2),
): ReportCoverageInfo {
    if (!node) return {visible: false, provisional: false, canOpenUncosted: false, title: "", linkedProfit: 0}
    const req = roundQty(node.required$ ?? 0)
    const costed = roundQty(node.costed$ ?? 0)
    const linkedReq = roundQty(node.linked_required$ ?? req)
    const linkedCosted = roundQty(node.linked_costed$ ?? costed)
    const sharedCosted = roundQty(node.shared_costed$ ?? 0)
    const sharedOpen = roundQty(node.shared_open_qty$ ?? 0)
    const unallocCost = round2(node.unallocated_cost$ ?? 0)
    const hasShared = toMicro(sharedCosted) > 0 || toMicro(sharedOpen) > 0 || toCents(unallocCost) > 0
    const openQty = roundQty(node.open_qty$ ?? (hasShared ? 0 : Math.max(0, fromMicro(toMicro(linkedReq) - toMicro(linkedCosted)))))
    const crossPeriod = roundQty(node.cross_period_costed$ ?? 0)
    const otherDept = roundQty(node.other_dept_costed$ ?? 0)
    const linkedRev = round2(node.linked_revenue$ ?? node.revenue$ ?? 0)
    const linkedCost = round2(node.linked_cost$ ?? node.cost$ ?? 0)
    const linkedProfit = round2(linkedRev - linkedCost)

    if (toMicro(req) <= 0 && toMicro(linkedReq) <= 0) {
        return {visible: false, provisional: false, canOpenUncosted: false, title: "", linkedProfit}
    }

    const inPeriodOpen = qtyLt(costed, req)
    const provisional = inPeriodOpen || hasShared
    const canOpenUncosted = toMicro(openQty) > 0 || toMicro(sharedOpen) > 0
    const hasCrossPeriod = toMicro(crossPeriod) > 0
    const hasOtherDept = toMicro(otherDept) > 0
    const hasRevDiff = toCents(linkedRev) !== toCents(node.revenue$ ?? 0)
    const hasReqDiff = !qtyEq(linkedReq, req)
    const hasCostDiff = toCents(linkedCost) !== toCents(node.cost$ ?? 0)

    let title: string
    if (!provisional) {
        if (hasRevDiff || hasReqDiff || hasCostDiff) {
            title = `${formatCoverage(costed, req)} in period. Linked basis sales: ${formatMoney(linkedRev)}, cost ${formatMoney(linkedCost)}, profit ${formatMoney(linkedProfit)}.`
        } else {
            title = formatCoverage(costed, req)
        }
    } else if (hasShared) {
        const cleanCross = Math.min(crossPeriod, Math.max(0, fromMicro(toMicro(linkedCosted) - toMicro(costed))))
        const sharedCross = Math.max(0, fromMicro(toMicro(crossPeriod) - toMicro(cleanCross)))
        const parts = [
            `Provisional in this department: ${formatCoverage(costed, req)} allocated here.`,
            toMicro(sharedCosted) > 0
                ? `Shared output total across selected shifts: ${quantityText(sharedCosted)} shared output units (${formatMoney(unallocCost)}) not split by department.`
                : `Shared output total across selected shifts (${formatMoney(unallocCost)}) is not split by department.`,
        ]
        if (toMicro(cleanCross) > 0) parts.push(`${quantityText(cleanCross)} costed outside period in this department.`)
        if (toMicro(sharedCross) > 0) parts.push(`${quantityText(sharedCross)} costed outside period in shared outputs.`)
        if (toMicro(sharedOpen) > 0) parts.push(`${quantityText(sharedOpen)} still awaiting output across selected shifts.`)
        if (toMicro(openQty) > 0) parts.push(`${quantityText(openQty)} still awaiting output in this department.`)
        if (canOpenUncosted) {
            parts.push(toMicro(openQty) > 0
                ? "Open uncosted opens the first uncosted document."
                : "Open uncosted opens the first uncosted shift.")
        }
        parts.push("Gross profit includes all sales revenue and only posted cost of sales.")
        title = parts.join(" ")
    } else if (!hasCrossPeriod && !hasOtherDept && !hasRevDiff && !hasReqDiff && !hasCostDiff && qtyEq(linkedCosted, costed)) {
        title = `Provisional: ${formatCoverage(costed, req)}. Gross profit includes all sales revenue and only posted cost of sales.`
    } else {
        const scope = hasOtherDept && !hasCrossPeriod ? "in this department" : "in period"
        const parts = [`Provisional ${scope}: ${formatCoverage(costed, req)}.`]
        if (hasCrossPeriod) parts.push(`${quantityText(crossPeriod)} costed outside period.`)
        if (hasOtherDept) parts.push(`${quantityText(otherDept)} costed in another department.`)
        if (toMicro(linkedReq) === 0 && toMicro(req) > 0) parts.push("Fully returned after period end (0 remaining to cost).")
        else if (toMicro(openQty) > 0) parts.push(`${quantityText(openQty)} still awaiting output.`)
        parts.push(`Linked basis: ${formatCoverage(linkedCosted, linkedReq)} (net sales ${formatMoney(linkedRev)}, cost ${formatMoney(linkedCost)}, profit ${formatMoney(linkedProfit)}).`)
        if (toMicro(openQty) > 0) parts.push("Period gross profit includes all sales revenue and only posted cost of sales.")
        title = parts.join(" ")
    }

    return {visible: true, provisional, canOpenUncosted, title, linkedProfit}
}

export function findUncostedTarget(
    nodes: Iterable<rest_report_node>,
    selectedNode?: Pick<rest_report_node, "depth$" | "enterprise$" | "department$" | "sku$" | "source$"> | null,
) {
    const depth = selectedNode?.depth$ ?? 0
    for (const n of nodes) {
        if (!isSaleNode(n)) continue
        const linkedReq = roundQty(n.linked_required$ ?? n.required$)
        const linkedCosted = roundQty(n.linked_costed$ ?? n.costed$)
        const sharedOpen = roundQty(n.shared_open_qty$ ?? 0)
        const hasShared = toMicro(n.shared_costed$ ?? 0) > 0 || toMicro(sharedOpen) > 0
        const openQty = roundQty(n.open_qty$ ?? (hasShared ? 0 : Math.max(0, fromMicro(toMicro(linkedReq) - toMicro(linkedCosted)))))
        if (toMicro(openQty) <= 0 && toMicro(sharedOpen) <= 0) continue
        if (selectedNode) {
            if (depth >= 1 && !sameRef$(n.enterprise$, selectedNode.enterprise$)) continue
            if (depth >= 2 && !sameRef$(n.department$, selectedNode.department$)) continue
            if (depth >= 3 && !sameRef$(n.sku$, selectedNode.sku$)) continue
            if (depth >= 4 && selectedNode.source$ !== "Sales") continue
        }
        if (!isEmptyRef$(n.document$)) return n
    }
    return undefined
}

/**
 * Derive the trace summary, cost coverage and linked documents for a selected row on Home.
 *
 * - In "selected" mode, scope by basis document, enterprise and SKU (never by department alone),
 *   so selecting a shift, sale, return or output shows the same operation and links back to the basis.
 * - Department breakdown is analyzed separately per basis document using exact rest_decimal_6
 *   micro-unit arithmetic so fractional and $0.00 outputs never trigger false warnings.
 * - In "all" mode, summarize all sales, returns and outputs of this SKU in this enterprise.
 */
export function analyzeSaleTrace(
    allData: rest_report_node[],
    salesRows: rest_report_node[],
    current: rest_report_node,
    mode: TraceMode,
): SaleTraceSummary {
    const matchesItem = (row: rest_report_node) =>
        sameRef$(row.enterprise$, current.enterprise$) && sameRef$(row.sku$, current.sku$)
    const allItemSales = salesRows.filter(matchesItem)
    const batches = allData.filter(n => n.source$ === "Prep" || n.source$ === "Output")
    const inputsFor = (docRow: rest_report_node) =>
        allData.filter(n => n.source$ === "Input" && sameRef$(n.document$, docRow.document$))
            .sort((a, b) => b.cost$ - a.cost$)

    let rows: rest_report_node[]
    if (mode === "selected") {
        const anchor = saleDocumentOf(current)
        rows = anchor ? allItemSales.filter(r => sameRef$(saleDocumentOf(r), anchor)) : [current]
    } else {
        rows = allItemSales
    }

    const saleNodes = rows.filter(isSaleNode)
    const outputs = rows.filter(r => r.source$ === "Output")
    const returns = rows.filter(isReturnNode)
    const sold = sumQty(rows, r => r.sold$)
    const revenue = sumMoney(rows, r => r.revenue$)
    const cost = sumMoney(rows, r => r.cost$)
    const profit = sumMoney(rows, r => r.profit$)

    // Group rows by basis document so mixed-department shifts and cross-department outputs
    // aggregate once per basis without double-counting costs or quantities.
    const groups = new Map<string, rest_report_node[]>()
    for (const row of rows) {
        const basis = saleDocumentOf(row)
        const key = (basis && refGuid$(basis)) || refGuid$(row.document$) || row.path_key$ || String(groups.size)
        const list = groups.get(key)
        if (list) list.push(row)
        else groups.set(key, [row])
    }

    let requiredMicro = 0
    let costedMicro = 0
    let linkedRequiredMicro = 0
    let linkedCostedMicro = 0
    let linkedRevenueCents = 0
    let linkedCostCents = 0
    let openQtyMicro = 0
    let crossPeriodMicro = 0
    let otherDeptMicro = 0
    let departmentSplitAmbiguous = false
    const uncosted: rest_report_node[] = []
    const unallocatedOutputs: rest_report_node[] = []
    const allocatedByDept: DepartmentAllocation[] = []

    for (const group of groups.values()) {
        const gSales = group.filter(isSaleNode)
        const gOutputs = group.filter(r => r.source$ === "Output")
        const gReqMicro = gSales.reduce((t, r) => t + toMicro(r.required$), 0)
        const gLinkedReqMicro = gSales.reduce((t, r) => t + toMicro(r.linked_required$ ?? r.required$), 0)
        const gProducedMicro = gOutputs.reduce((t, o) => t + toMicro(o.produced$), 0)
        const gOutCostCents = gOutputs.reduce((t, o) => t + toCents(o.cost$), 0)
        const hasExplicitLinkedRev = gSales.some(r => r.linked_revenue$ !== undefined)
        const gLinkedRevCents = hasExplicitLinkedRev
            ? gSales.reduce((t, r) => t + toCents(r.linked_revenue$ ?? 0), 0)
            : group.reduce((t, r) => t + toCents(r.revenue$), 0)

        let gCostedMicro: number
        let gCrossMicro: number
        let gLinkedCostedMicro: number
        let gOpenMicro: number
        let gLinkedCostCents: number
        let gOtherDeptMicro = 0

        if (gSales.length <= 1) {
            const s = gSales[0]
            gCostedMicro = gOutputs.length > 0 ? Math.min(gReqMicro, gProducedMicro) : Math.min(gReqMicro, toMicro(s?.costed$ ?? 0))
            gCrossMicro = s?.cross_period_costed$ !== undefined
                ? toMicro(s.cross_period_costed$)
                : (gOutputs.length === 0 ? Math.max(0, toMicro(s?.linked_costed$ ?? fromMicro(gCostedMicro)) - gCostedMicro) : 0)
            gLinkedCostedMicro = s?.linked_costed$ !== undefined
                ? Math.min(gLinkedReqMicro, Math.max(gCostedMicro, toMicro(s.linked_costed$)))
                : Math.min(gLinkedReqMicro, gCostedMicro + gCrossMicro)
            gOpenMicro = s?.open_qty$ !== undefined ? toMicro(s.open_qty$) : Math.max(0, gLinkedReqMicro - gLinkedCostedMicro)
            gLinkedCostCents = gOutputs.length > 0 && gCrossMicro === 0
                ? gOutCostCents
                : (s?.linked_cost$ !== undefined ? toCents(s.linked_cost$) : gOutCostCents)
            gOtherDeptMicro = toMicro(s?.other_dept_costed$ ?? 0)
        } else {
            const hasShared = gSales.some(r =>
                toMicro(r.shared_costed$ ?? 0) > 0 || toMicro(r.shared_open_qty$ ?? 0) > 0 ||
                toCents(r.unallocated_cost$ ?? 0) > 0 || toMicro(r.other_dept_costed$ ?? 0) > 0)
            if (!hasShared) {
                gCostedMicro = gOutputs.length > 0
                    ? Math.min(gReqMicro, gProducedMicro)
                    : Math.min(gReqMicro, gSales.reduce((t, r) => t + toMicro(r.costed$), 0))
                gCrossMicro = gSales.reduce((t, r) => t + toMicro(r.cross_period_costed$ ?? 0), 0)
                gLinkedCostedMicro = Math.min(gLinkedReqMicro,
                    Math.max(gCostedMicro, gSales.reduce((t, r) => t + toMicro(r.linked_costed$ ?? r.costed$), 0)))
                gOpenMicro = gSales.reduce((t, r) => t + toMicro(r.open_qty$ ?? Math.max(0, fromMicro(toMicro(r.linked_required$ ?? r.required$) - toMicro(r.linked_costed$ ?? r.costed$)))), 0)
                gLinkedCostCents = gOutputs.length > 0 && gCrossMicro === 0
                    ? gOutCostCents
                    : gSales.reduce((t, r) => t + toCents(r.linked_cost$ ?? 0), 0)
            } else {
                // Combine cleanly allocated department quantities (additive) with the single
                // shift-level shared pool (document-wide on every affected department row).
                const cleanLinkedMicro = gSales.reduce((t, r) => t + toMicro(r.linked_costed$ ?? 0), 0)
                const cleanOpenMicro = gSales.reduce((t, r) => t + toMicro(r.open_qty$ ?? 0), 0)
                const cleanCostCents = gSales.reduce((t, r) => t + toCents(r.linked_cost$ ?? 0), 0)
                const sharedCostedMicro = Math.max(0, ...gSales.map(r => toMicro(r.shared_costed$ ?? 0)))
                const sharedOpenMicro = Math.max(0, ...gSales.map(r => toMicro(r.shared_open_qty$ ?? 0)))
                const sharedCostCents = Math.max(0, ...gSales.map(r => toCents(r.unallocated_cost$ ?? 0)))
                let cleanCrossMicro = 0
                let sharedCrossMicro = 0
                for (const r of gSales) {
                    const rowCross = toMicro(r.cross_period_costed$ ?? 0)
                    const rowHasShared = toMicro(r.shared_costed$ ?? 0) > 0 || toMicro(r.shared_open_qty$ ?? 0) > 0 || toCents(r.unallocated_cost$ ?? 0) > 0
                    if (!rowHasShared) {
                        cleanCrossMicro += rowCross
                    } else {
                        const rowCleanCross = Math.min(rowCross, Math.max(0, toMicro(r.linked_costed$ ?? 0) - toMicro(r.costed$ ?? 0)))
                        cleanCrossMicro += rowCleanCross
                        sharedCrossMicro = Math.max(sharedCrossMicro, Math.max(0, rowCross - rowCleanCross))
                    }
                }
                const hasExplicitSharedFields = gSales.some(r => r.shared_costed$ !== undefined || r.shared_open_qty$ !== undefined)

                gCostedMicro = gOutputs.length > 0
                    ? Math.min(gReqMicro, gProducedMicro)
                    : Math.min(gReqMicro, gSales.reduce((t, r) => t + toMicro(r.costed$), 0))
                if (hasExplicitSharedFields) {
                    gLinkedCostedMicro = Math.min(gLinkedReqMicro, Math.max(gCostedMicro, cleanLinkedMicro + sharedCostedMicro))
                    gCrossMicro = Math.min(Math.max(0, gLinkedCostedMicro - gCostedMicro), cleanCrossMicro + sharedCrossMicro)
                    gOpenMicro = cleanOpenMicro + sharedOpenMicro
                    gLinkedCostCents = gCrossMicro === 0 && gOutputs.length > 0
                        ? gOutCostCents
                        : cleanCostCents + sharedCostCents
                } else {
                    gCrossMicro = Math.min(Math.max(0, gLinkedReqMicro - gCostedMicro),
                        Math.max(0, ...gSales.map(r => toMicro(r.cross_period_costed$ ?? 0))))
                    gLinkedCostedMicro = Math.min(gLinkedReqMicro, gCostedMicro + gCrossMicro)
                    gOpenMicro = Math.max(0, gLinkedReqMicro - gLinkedCostedMicro)
                    gLinkedCostCents = gCrossMicro === 0 ? gOutCostCents : Math.max(gOutCostCents, sharedCostCents)
                }
                if (sharedCostedMicro > 0 || sharedCostCents > 0) departmentSplitAmbiguous = true
            }
        }

        // Analyze department allocation for this basis's in-period outputs using micro-unit comparisons.
        const deptReqMicro = new Map<string, number>()
        for (const s of gSales) {
            const key = refGuid$(s.department$) ?? ""
            deptReqMicro.set(key, (deptReqMicro.get(key) ?? 0) + toMicro(s.linked_required$ ?? s.required$))
        }
        const deptOuts = new Map<string, rest_report_node[]>()
        for (const o of gOutputs) {
            const key = refGuid$(o.department$) ?? ""
            const list = deptOuts.get(key)
            if (list) list.push(o)
            else deptOuts.set(key, [o])
        }
        const hasNonEmptyUncovered = [...deptReqMicro.entries()].some(([deptKey, reqMicro]) => {
            if (!deptKey || deptKey <= "00000000-0000-0000-0000-00000000ffff") return false
            const outs = deptOuts.get(deptKey) ?? []
            const outMicro = outs.reduce((t, o) => t + toMicro(o.produced$), 0)
            return outMicro !== reqMicro
        })
        for (const [deptKey, outs] of deptOuts.entries()) {
            const outMicro = outs.reduce((t, o) => t + toMicro(o.produced$), 0)
            const outCost = sumMoney(outs, o => o.cost$)
            const isEmptyDept = !deptKey || deptKey <= "00000000-0000-0000-0000-00000000ffff"
            const inSellingDepts = deptReqMicro.has(deptKey)
            const reqMicro = deptReqMicro.get(deptKey) ?? 0
            const exceedsDept = deptReqMicro.size > 1 && outMicro > reqMicro
            const ambiguousEmpty = deptReqMicro.size > 1 && isEmptyDept && hasNonEmptyUncovered
            if (!inSellingDepts || exceedsDept || ambiguousEmpty) {
                unallocatedOutputs.push(...outs)
                if (deptReqMicro.size > 1) departmentSplitAmbiguous = true
                if (deptReqMicro.size <= 1 && gOtherDeptMicro === 0) gOtherDeptMicro += Math.min(outMicro, gLinkedReqMicro)
            } else {
                allocatedByDept.push({department$: outs[0].department$, qty: fromMicro(outMicro), cost: outCost, outputs: outs})
            }
        }

        requiredMicro += gReqMicro
        costedMicro += gCostedMicro
        linkedRequiredMicro += gLinkedReqMicro
        linkedCostedMicro += gLinkedCostedMicro
        linkedRevenueCents += gLinkedRevCents
        linkedCostCents += gLinkedCostCents
        openQtyMicro += gOpenMicro
        crossPeriodMicro += gCrossMicro
        otherDeptMicro += gOtherDeptMicro
        if (gOpenMicro > 0 && gSales[0]) uncosted.push(gSales[0])
    }

    const required = fromMicro(requiredMicro)
    const costed = fromMicro(costedMicro)
    const linkedRequired = fromMicro(linkedRequiredMicro)
    const linkedCosted = fromMicro(linkedCostedMicro)
    const linkedRevenue = linkedRevenueCents / 100
    const linkedCost = linkedCostCents / 100
    const openQty = fromMicro(openQtyMicro)
    const crossPeriodCosted = fromMicro(crossPeriodMicro)
    const otherDeptCosted = fromMicro(otherDeptMicro)
    const unallocatedCost = sumMoney(unallocatedOutputs, r => r.cost$)
    const provisional = requiredMicro > 0 && costedMicro < requiredMicro
    const crossPeriod = crossPeriodMicro > 0

    // Unique sale/shift documents in scope (deduplicated for mixed-department shifts).
    const sales: rest_report_node[] = []
    const seenSales = new Set<string>()
    for (const s of saleNodes) {
        if (isEmptyRef$(s.document$)) continue
        const guid = refGuid$(s.document$)
        if (!guid || seenSales.has(guid)) continue
        seenSales.add(guid)
        sales.push(s)
    }

    const balance = allData.find(n => n.source$ === "Balance" && matchesItem(n))
    const prepRows = allData.filter(n => n.source$ === "Prep" && matchesItem(n))
    const wasteRows = allData.filter(n => n.source$ === "Write-off" && matchesItem(n))
    const preparation = prepRows.length === 1 ? prepRows[0] : undefined
    const waste = wasteRows.length === 1 ? wasteRows[0] : undefined
    const singleOutput = outputs.length === 1 ? outputs[0] : undefined
    const allItemOutputs = allItemSales.filter(r => r.source$ === "Output")
    const allItemSold = sumQty(allItemSales, r => r.sold$)

    // Only present a full prepared-batch reconciliation when one preparation, one output,
    // one write-off and the remaining balance account for all units and costs of this item.
    const reconcilesBatch = Boolean(
        singleOutput && preparation && waste && balance &&
        allItemOutputs.length === 1 &&
        qtyEq(singleOutput.produced$, sold) &&
        qtyEq(sold, allItemSold) &&
        toMicro(sold) + toMicro(waste.produced$) + toMicro(balance.produced$) === toMicro(preparation.produced$) &&
        toCents(cost) + toCents(waste.cost$) + toCents(balance.cost$) === toCents(preparation.cost$),
    )

    let lines: TraceLine[]
    if (reconcilesBatch && preparation && waste && balance) {
        lines = [
            {caption: quantityText(preparation.produced$) + " prepared", cost: preparation.cost$, document: preparation},
            {caption: quantityText(sold) + " sold", cost, document: singleOutput},
            {caption: quantityText(waste.produced$) + " written off", cost: waste.cost$, document: waste},
            {caption: quantityText(balance.produced$) + " left in stock", cost: balance.cost$},
        ]
    } else {
        const singleOutputParts = singleOutput && batches.filter(b => sameRef$(b.document$, singleOutput.document$)).length === 1
            ? inputsFor(singleOutput) : []
        if (outputs.length === 1 && singleOutput && singleOutputParts.length > 0 &&
            toCents(sumMoney(singleOutputParts, n => n.cost$)) === toCents(cost)) {
            lines = singleOutputParts.map(n => ({caption: n.caption$, cost: n.cost$, document: singleOutput}))
        } else {
            lines = outputs.map((o, idx) => ({
                caption: outputs.length > 1
                    ? `Output #${idx + 1} · ${quantityText(o.produced$)}`
                    : `Output · ${quantityText(o.produced$)}`,
                cost: o.cost$,
                document: o,
            }))
        }
    }

    const seen = new Set<string>()
    const relatedDocs: rest_report_node[] = []
    const pushDoc = (node: rest_report_node) => {
        if (isEmptyRef$(node.document$)) return
        const guid = refGuid$(node.document$)
        if (!guid || seen.has(guid)) return
        seen.add(guid)
        relatedDocs.push(node)
    }
    for (const node of [...sales, ...outputs, ...returns, ...unallocatedOutputs, ...uncosted]) pushDoc(node)

    return {
        mode, sold, revenue, cost, profit, required, costed, linkedRequired, linkedCosted,
        linkedRevenue, linkedCost, openQty, crossPeriodCosted, otherDeptCosted,
        provisional, crossPeriod, departmentSplitAmbiguous, lines, sales, outputs, returns,
        uncosted, unallocatedOutputs, unallocatedCost, allocatedByDept, preparation, waste,
        balance, reconcilesBatch, relatedDocs,
    }
}
