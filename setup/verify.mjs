#!/usr/bin/env node
// Check the Restaurant control figures after a change.
//   dataset  recalculates the figures from setup/plan.ts without a server
//   server   publishes this configuration into a temporary PostgreSQL 18 cluster and checks the posted movements and reports
//   ui       lists the screen checks that remain manual
// Usage: npm run verify [-- --stage dataset,server] [--json]
import {existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync} from "node:fs"
import {createRequire} from "node:module"
import os from "node:os"
import path from "node:path"
import {fileURLToPath, pathToFileURL} from "node:url"
import vm from "node:vm"
import {parseArgs} from "node:util"
import {compare, recalculate} from "./verify-dataset.mjs"
import {postgresBinaries, resolveExecutableDir, runServerStage} from "./verify-server.mjs"

const ROOT = realpathSync(fileURLToPath(new URL("..", import.meta.url)))
const STAGES = ["dataset", "server", "ui"]

function resolveWorkspace() {
    let dir = ROOT
    while (dir !== path.dirname(dir)) {
        const pkg = path.join(dir, "node_modules/typeser/package.json")
        if (existsSync(pkg)) {
            const platform = realpathSync(path.dirname(pkg))
            const require = createRequire(path.join(dir, "package.json"))
            const vite = pathToFileURL(require.resolve("vite")).href
            let schema = "restaurant"
            const appsFile = path.join(dir, "typeser-apps.json")
            if (existsSync(appsFile)) {
                const apps = JSON.parse(readFileSync(appsFile, "utf8"))
                const rel = path.relative(dir, ROOT).split(path.sep).join("/")
                const found = Object.entries(apps.schemas ?? {}).find(([, s]) => s?.sourcePath === rel)
                if (found) schema = found[0]
            } else {
                const base = path.basename(ROOT)
                if (/^[a-z][a-z0-9_]{0,62}$/.test(base)) schema = base
            }
            return {projectRoot: dir, platform, vite, schema}
        }
        dir = path.dirname(dir)
    }
    throw new Error("Cannot locate the installed typeser package from " + ROOT)
}

/** Compile the model, sample plan and PostgreSQL payload once, without writing files. */
async function compileConfiguration({platform, vite, schema}) {
    const {build} = await import(vite)
    // The platform's own configuration compiler uses this plugin. It also keeps the name of every registered class.
    const {devClassSourcePlugin} = await import(pathToFileURL(path.join(platform, "dist/vite-class-source.mjs")).href)
    const classSources = devClassSourcePlugin({sourceRoot: ROOT, ideaProject: "restaurant-verify", platformRoot: platform})
    const slash = file => path.join(ROOT, file).split(path.sep).join("/")
    const dir = mkdtempSync(path.join(os.tmpdir(), "restaurant-verify-"))
    const entry = path.join(dir, "entry.ts")
    const hasTrace = existsSync(path.join(ROOT, "shared-ui/trace.ts"))
    const hasBasis = existsSync(path.join(ROOT, "shared-ui/basis.ts"))
    writeFileSync(entry, [
        `import {initMetadata} from "src/platform/metadata/metadata-init";`,
        `import {buildPostgresConfigurationPayload$} from "src/platform/configurator/save-to-pg";`,
        `import * as md$ from ${JSON.stringify(slash("md.tsx"))};`,
        `import {forms as forms$} from ${JSON.stringify(slash("md-forms.tsx"))};`,
        `import {demoPlan, wire} from ${JSON.stringify(slash("setup/plan.ts"))};`,
        ...(hasTrace ? [`import {analyzeSaleTrace, describeReportCoverage, findUncostedTarget, formatCostedCell} from ${JSON.stringify(slash("shared-ui/trace.ts"))};`] : []),
        ...(hasBasis ? [`import {shiftSingleDepartment} from ${JSON.stringify(slash("shared-ui/basis.ts"))};`] : []),
        `export function compile$(schema) {`,
        `    initMetadata(md$.configuration, true, forms$);`,
        `    const entries = demoPlan(md$);`,
        `    return {payload: buildPostgresConfigurationPayload$(md$.configuration, schema, []).payload$,`,
        `        entries, wire: entries.map(row => wire(md$, row))};`,
        `}`,
        ...(hasTrace ? [`export {analyzeSaleTrace, describeReportCoverage, findUncostedTarget, formatCostedCell};`] : []),
        ...(hasBasis ? [`export {shiftSingleDepartment};`] : []),
    ].join("\n"))
    let result
    try {
        result = await build({
            root: ROOT, configFile: false, envFile: false, publicDir: false, logLevel: "error",
            plugins: [classSources.plugin], css: {modules: {generateScopedName: classSources.generateScopedName}},
            resolve: {
                alias: {"src/platform": path.join(platform, "src/platform"), "src/auth": path.join(platform, "src/auth")},
                dedupe: ["react", "react-dom"],
            },
            define: {__IS_DEV__: "1", __DEV_TOKEN__: '""', "process.env.NODE_ENV": '"production"'},
            build: {write: false, minify: false, target: "esnext", modulePreload: false,
                lib: {entry, name: "RestaurantVerify", formats: ["iife"]}},
        })
    } finally {
        rmSync(dir, {recursive: true, force: true})
    }
    const code = [result].flat().flatMap(r => r.output).find(f => f.isEntry).code
    const context = browserContext()
    new vm.Script(code, {filename: "restaurant-verify.js"}).runInContext(context, {timeout: 60000})
    const data = JSON.parse(JSON.stringify(context.RestaurantVerify.compile$(schema)))
    return {
        ...data,
        analyzeSaleTrace: context.RestaurantVerify.analyzeSaleTrace,
        describeReportCoverage: context.RestaurantVerify.describeReportCoverage,
        findUncostedTarget: context.RestaurantVerify.findUncostedTarget,
        formatCostedCell: context.RestaurantVerify.formatCostedCell,
        shiftSingleDepartment: context.RestaurantVerify.shiftSingleDepartment,
    }
}

function browserContext() {
    const noop = () => {}
    const document = {nodeType: 9, addEventListener: noop, removeEventListener: noop}
    const element = tag => ({nodeType: 1, tagName: tag.toUpperCase(), ownerDocument: document, style: {},
        setAttribute: noop, removeAttribute: noop, addEventListener: noop, removeEventListener: noop,
        appendChild: noop, removeChild: noop, replaceChildren: noop,
        classList: {add: noop, remove: noop, contains: () => false, toggle: noop}})
    Object.assign(document, {body: element("body"), documentElement: element("html"), createElement: element, getElementById: () => element("div")})
    const window = {document, location: new URL("http://verify.invalid/"), navigator: {userAgent: "restaurant-verify"},
        addEventListener: noop, removeEventListener: noop, open: noop, close: noop,
        fetch() { throw new Error("The verification bundle has no network access") },
        getComputedStyle: () => ({}), matchMedia: () => ({matches: false, addEventListener: noop, removeEventListener: noop})}
    document.defaultView = window
    const storage = {getItem: () => null, setItem: noop, removeItem: noop}
    return vm.createContext({window, self: window, document, navigator: window.navigator, sessionStorage: storage, localStorage: storage,
        console, URL, URLSearchParams, TextEncoder, TextDecoder, AbortController, Blob, FormData, Response, Headers,
        performance, Event, EventTarget, crypto: globalThis.crypto, setTimeout, clearTimeout, queueMicrotask,
        fetch: (...args) => window.fetch(...args)})
}

function serializedSet() {
    const sql = readFileSync(path.join(ROOT, "triggers/rest_load-custom_trigger.sql"), "utf8")
    const match = /\$quay\$(\[[\s\S]*?\])\$quay\$/.exec(sql)
    if (!match) throw new Error("The demo trigger has no $quay$ data set")
    return JSON.parse(match[1])
}

function postgresDiscoveryChecks(projectRoot) {
    const check = (name, expected, actual) => ({name, expected, actual, ok: Object.is(expected, actual)})
    const tmp = mkdtempSync(path.join(os.tmpdir(), "restaurant-pgbin-test-"))
    const checks = []
    try {
        const exe = process.platform === "win32" ? ".exe" : ""
        const proj = path.join(tmp, "proj")
        const relDir = path.join(proj, ".local", "toolchains", "pg18", "bin")
        const absDir = path.join(tmp, "abs-pg18", "bin")
        const envDir = path.join(tmp, "env-pg18", "bin")
        const clientOnlyDir = path.join(tmp, "client-only", "bin")
        mkdirSync(path.join(proj, ".local"), {recursive: true})

        // Pure virtual filesystem / probe tests (SYN-V07): never copy binaries or DLLs,
        // and pass regardless of whether PostgreSQL is in PATH, standard dirs, or absent.
        const makeFixture = (dirs, pathProgs = []) => {
            const files = new Set()
            for (const [dir, progs] of Object.entries(dirs)) {
                for (const p of progs) files.add(path.join(dir, p + exe))
            }
            const pathSet = new Set(pathProgs.map(p => p + exe))
            return {
                exists: file => files.has(file),
                probe: cmd => (files.has(cmd) || pathSet.has(cmd))
                    ? {status: 0, stdout: `${path.basename(cmd)} (PostgreSQL) 18.6\n`}
                    : {status: 1, error: new Error("ENOENT"), stdout: ""},
            }
        }
        const emptyEnv = {PATH: "", Path: "", TYPESER_PG_BIN: ""}
        const fullFixture = makeFixture({
            [relDir]: ["psql", "initdb", "pg_ctl"],
            [absDir]: ["psql", "initdb", "pg_ctl"],
            [envDir]: ["psql", "initdb", "pg_ctl"],
            [clientOnlyDir]: ["psql"],
        })

        // 1. Relative plan.pgBin with empty PATH
        writeFileSync(path.join(proj, ".local", "create-typeser.json"), JSON.stringify({pgBin: ".local/toolchains/pg18/bin"}))
        const relFound = postgresBinaries({projectRoot: proj, env: emptyEnv, standardDirs: [], ...fullFixture})
        checks.push(check("pgBin.relativePlan", path.join(relDir, "psql" + exe), relFound?.psql ?? null))

        // 2. Absolute plan.pgBin with empty PATH
        writeFileSync(path.join(proj, ".local", "create-typeser.json"), JSON.stringify({pgBin: absDir}))
        const absFound = postgresBinaries({projectRoot: proj, env: emptyEnv, standardDirs: [], ...fullFixture})
        checks.push(check("pgBin.absolutePlan", path.join(absDir, "psql" + exe), absFound?.psql ?? null))

        // 3. Explicit TYPESER_PG_BIN overrides plan.pgBin
        const envFound = postgresBinaries({projectRoot: proj, env: {...emptyEnv, TYPESER_PG_BIN: envDir}, standardDirs: [], ...fullFixture})
        checks.push(check("pgBin.envPriority", path.join(envDir, "psql" + exe), envFound?.psql ?? null))

        // 4. Client-only directory (missing initdb and pg_ctl) is rejected
        writeFileSync(path.join(proj, ".local", "create-typeser.json"), JSON.stringify({pgBin: clientOnlyDir}))
        const clientOnly = postgresBinaries({projectRoot: proj, env: emptyEnv, standardDirs: [], ...fullFixture})
        checks.push(check("pgBin.rejectClientOnly", null, clientOnly))

        // 5. PATH-only PostgreSQL 18 (works on Windows when only PATH has psql/initdb/pg_ctl)
        const pathOnlyFixture = makeFixture({}, ["psql", "initdb", "pg_ctl"])
        const pathFound = postgresBinaries({projectRoot: path.join(tmp, "no-plan"), env: emptyEnv, standardDirs: [], ...pathOnlyFixture})
        checks.push(check("pgBin.pathOnly", "psql" + exe, pathFound?.psql ?? null))

        // 6. Client-only PATH (psql in PATH without initdb/pg_ctl) is rejected
        const pathClientFixture = makeFixture({}, ["psql"])
        const pathClient = postgresBinaries({projectRoot: path.join(tmp, "no-plan"), env: emptyEnv, standardDirs: [], ...pathClientFixture})
        checks.push(check("pgBin.rejectPathClientOnly", null, pathClient))

        // 7. No PostgreSQL installed anywhere returns null cleanly
        const noneFixture = makeFixture({}, [])
        const noneFound = postgresBinaries({projectRoot: path.join(tmp, "no-plan"), env: emptyEnv, standardDirs: [], ...noneFixture})
        checks.push(check("pgBin.noneInstalled", null, noneFound))

        // 8. Real integration check when the host has PostgreSQL 18 (resolved to absolute path even if found via PATH)
        const hostPg = postgresBinaries({projectRoot})
        const realBinDir = hostPg ? resolveExecutableDir(hostPg.psql) : null
        if (realBinDir) {
            const realProj = path.join(tmp, "real-proj")
            mkdirSync(path.join(realProj, ".local"), {recursive: true})
            writeFileSync(path.join(realProj, ".local", "create-typeser.json"), JSON.stringify({pgBin: realBinDir}))
            const cleanEnv = {...process.env, PATH: "", Path: "", TYPESER_PG_BIN: ""}
            const realFound = postgresBinaries({projectRoot: realProj, env: cleanEnv, standardDirs: []})
            checks.push(check("pgBin.realPlanResolved", path.join(realBinDir, "psql" + exe), realFound?.psql ?? null))
            const realNone = postgresBinaries({projectRoot: path.join(tmp, "no-plan"), env: cleanEnv, standardDirs: []})
            checks.push(check("pgBin.realMissingReturnsNull", null, realNone))
        }
    } finally {
        rmSync(tmp, {recursive: true, force: true, maxRetries: 5, retryDelay: 200})
    }
    return checks
}

function traceChecks({analyzeSaleTrace: analyze, describeReportCoverage: describeCov, findUncostedTarget: findUncosted, formatCostedCell: costedCell, shiftSingleDepartment: singleDept}) {
    if (typeof analyze !== "function") return []
    const makeType = () => {
        const meta = {empty_value_$: null}
        const empty = {ref_guid_$: "00000000-0000-0000-0000-000000000000", metadata_$: meta}
        empty.ref$ = empty
        meta.empty_value_$ = empty
        return id => {
            if (!id) return empty
            const r = {ref_guid_$: id, metadata_$: meta}
            r.ref$ = r
            return r
        }
    }
    const entRef = makeType(), depRef = makeType(), skuRef = makeType(), docRef = makeType()
    const ent = entRef("e1"), bar = depRef("d1"), kit = depRef("d2"), emptyDep = depRef(null), fw = skuRef("sku1"), sy = skuRef("sku2")
    const s1 = docRef("shift1"), s2 = docRef("shift2"), sMix = docRef("shiftMix"), saleSy = docRef("saleSy"), retSy = docRef("retSy")
    const o1 = docRef("out1"), o2 = docRef("out2"), o1a = docRef("out1a"), o1b = docRef("out1b")
    const row = (src, doc, opts = {}) => ({
        enterprise$: ent, department$: bar, sku$: fw, caption$: "Flat white", depth$: 1,
        source$: src, document$: doc, sale_document$: opts.sale ?? doc,
        sold$: 0, produced$: 0, revenue$: 0, cost$: 0, profit$: 0,
        required$: 0, costed$: 0, linked_required$: opts.required$ ?? 0,
        linked_costed$: opts.costed$ ?? 0, open_qty$: 0, cross_period_costed$: 0,
        other_dept_costed$: 0, linked_revenue$: opts.revenue$ ?? 0,
        linked_cost$: 0, unallocated_cost$: 0, shared_costed$: 0, shared_open_qty$: 0, ...opts,
    })
    const shiftRow = (doc, qty, rev, opts = {}) => {
        const req = opts.required$ ?? qty
        const costed = opts.costed$ ?? 0
        const linkedReq = opts.linked_required$ ?? req
        const linkedCosted = opts.linked_costed$ ?? costed
        const openQty = opts.open_qty$ ?? Math.max(0, linkedReq - linkedCosted)
        return row("Shift", doc, {
            sold$: qty, revenue$: rev, profit$: rev, required$: req, costed$: costed,
            linked_required$: linkedReq, linked_costed$: linkedCosted, open_qty$: openQty,
            linked_revenue$: opts.linked_revenue$ ?? rev, ...opts,
        })
    }
    const shift1 = (costed, opts = {}) => shiftRow(s1, 6, 28.5, {costed$: costed, linked_cost$: costed ? 2.39 : 0, ...opts})
    const shift2 = (costed, opts = {}) => shiftRow(s2, 6, 28.5, {costed$: costed, linked_cost$: costed ? 2.39 : 0, ...opts})
    const out = (doc, sale, qty, cost, dept = bar, sku = fw) =>
        row("Output", doc, {sale_document$: sale, department$: dept, sku$: sku, produced$: qty, cost$: cost, profit$: -cost})
    const inputs = (doc) => [
        row("Input", doc, {caption$: "108 g · Coffee", cost$: 1.3}),
        row("Input", doc, {caption$: "900 g · Milk", cost$: 1.08}),
        row("Input", doc, {caption$: "0.324 kg · Water", cost$: 0.01}),
    ]
    const check = (name, expected, actual) => ({name, expected, actual, ok: Object.is(expected, actual)})
    const checks = []

    // SYN-02 & SYN-R07 table: 0 of 6, 6 of 6, 6 of 12, 12 of 12
    const c0 = analyze([shift1(0)], [shift1(0)], shift1(0), "all")
    checks.push(check("trace.0of6.provisional", true, c0.provisional), check("trace.0of6.profit", 28.5, c0.profit),
        check("trace.0of6.coverage", "0 of 6 costed", `${c0.costed} of ${c0.required} costed`),
        check("trace.0of6.uncosted", 1, c0.uncosted.length))
    const cov0 = describeCov(shift1(0))
    checks.push(check("report.0of6.provisional", true, cov0.provisional),
        check("report.0of6.openBtn", true, cov0.canOpenUncosted),
        check("report.0of6.truthfulText", true, cov0.title.includes("includes all sales revenue and only posted cost of sales") && !cov0.title.includes("excludes uncosted")))

    const d6 = [shift1(6), out(o1, s1, 6, 2.39), ...inputs(o1)]
    const c6 = analyze(d6, [d6[0], d6[1]], d6[0], "selected")
    checks.push(check("trace.6of6.provisional", false, c6.provisional), check("trace.6of6.profit", 26.11, c6.profit),
        check("trace.6of6.lines", 3, c6.lines.length))

    const d12p = [shift1(6), out(o1, s1, 6, 2.39), ...inputs(o1), shift2(0)]
    const c12p = analyze(d12p, [d12p[0], d12p[1], d12p[5]], d12p[0], "all")
    checks.push(check("trace.6of12.provisional", true, c12p.provisional), check("trace.6of12.profit", 54.61, c12p.profit),
        check("trace.6of12.coverage", "6 of 12 costed", `${c12p.costed} of ${c12p.required} costed`),
        check("trace.6of12.uncosted", 1, c12p.uncosted.length))
    const cov12p = describeCov(row("Sales", s1, {revenue$: 57, cost$: 2.39, profit$: 54.61, required$: 12, costed$: 6, linked_required$: 12, linked_costed$: 6, open_qty$: 6, linked_revenue$: 57, linked_cost$: 2.39}))
    checks.push(check("report.6of12.provisional", true, cov12p.provisional),
        check("report.6of12.truthfulText", true, cov12p.title.includes("6 of 12 costed") && cov12p.title.includes("includes all sales revenue and only posted cost of sales") && !cov12p.title.includes("excludes uncosted")))

    const c12s = analyze(d12p, [d12p[0], d12p[1], d12p[5]], d12p[0], "selected")
    checks.push(check("trace.selectedShift1.provisional", false, c12s.provisional),
        check("trace.selectedShift1.profit", 26.11, c12s.profit),
        check("trace.selectedShift1.outputs", 1, c12s.outputs.length))

    const d12f = [shift1(6), out(o1, s1, 6, 2.39), shift2(6), out(o2, s2, 6, 2.39)]
    const c12f = analyze(d12f, d12f, d12f[0], "all")
    checks.push(check("trace.12of12.provisional", false, c12f.provisional), check("trace.12of12.profit", 52.22, c12f.profit),
        check("trace.12of12.uncosted", 0, c12f.uncosted.length))

    // SYN-R01: return and output outside period (8 sold $52, 1 returned $6.50, 7 issued $9.05 -> linked profit $36.45)
    const r01Row = row("Sales", saleSy, {
        sku$: sy, caption$: "Syrniki", revenue$: 52, cost$: 0, profit$: 52,
        required$: 8, costed$: 0, linked_required$: 7, linked_costed$: 7, open_qty$: 0,
        cross_period_costed$: 7, linked_revenue$: 45.5, linked_cost$: 9.05,
    })
    const covR01 = describeCov(r01Row)
    checks.push(check("r01.linkedProfit", 36.45, covR01.linkedProfit),
        check("r01.canOpenUncosted", false, covR01.canOpenUncosted),
        check("r01.titleHas3645", true, covR01.title.includes("36.45") && covR01.title.includes("45.50") && !covR01.title.includes("42.95")))

    // SYN-R01: full return after period end keeps Day 1 coverage indicator visible while hiding Open uncosted
    const r01Full = row("Sales", saleSy, {
        sku$: sy, revenue$: 52, cost$: 0, profit$: 52,
        required$: 8, costed$: 0, linked_required$: 0, linked_costed$: 0, open_qty$: 0,
        linked_revenue$: 0, linked_cost$: 0,
    })
    const covR01Full = describeCov(r01Full)
    checks.push(check("r01.fullReturn.visible", true, covR01Full.visible),
        check("r01.fullReturn.provisional", true, covR01Full.provisional),
        check("r01.fullReturn.canOpenUncosted", false, covR01Full.canOpenUncosted),
        check("r01.fullReturn.linkedProfit", 0, covR01Full.linkedProfit),
        check("r01.fullReturn.cell", "0 of 8 (returned)", costedCell(r01Full)))

    // SYN-R02: dCross from BOTH ends (Shift row AND Output row), empty department, two partial outputs, and closed return
    const crossShift = shift1(0, {linked_costed$: 6, linked_cost$: 2.39, other_dept_costed$: 6, cross_period_costed$: 0, open_qty$: 0})
    const crossOut = out(o1, s1, 6, 2.39, kit)
    const dCross = [crossShift, crossOut, ...inputs(o1)]
    const cCrossFromShift = analyze(dCross, [crossShift, crossOut], crossShift, "selected")
    const cCrossFromOut = analyze(dCross, [crossShift, crossOut], crossOut, "selected")
    checks.push(check("r02.crossFromShift.sold", 6, cCrossFromShift.sold),
        check("r02.crossFromShift.profit", 26.11, cCrossFromShift.profit),
        check("r02.crossFromShift.crossPeriod", false, cCrossFromShift.crossPeriod),
        check("r02.crossFromShift.unallocated", 2.39, cCrossFromShift.unallocatedCost),
        check("r02.crossFromOut.sold", 6, cCrossFromOut.sold),
        check("r02.crossFromOut.profit", 26.11, cCrossFromOut.profit),
        check("r02.crossFromOut.provisional", false, cCrossFromOut.provisional),
        check("r02.crossFromOut.lines", 3, cCrossFromOut.lines.length),
        check("r02.crossFromOut.hasShiftLink", true, cCrossFromOut.sales.length === 1 && cCrossFromOut.relatedDocs.some(d => d.document$.ref_guid_$ === "shift1")))

    // dCross in "all" mode is NOT cross-period (SYN-R05)
    const cCrossAll = analyze(dCross, [crossShift, crossOut], crossShift, "all")
    checks.push(check("r05.crossAll.crossPeriod", false, cCrossAll.crossPeriod),
        check("r05.crossAll.costed", 6, cCrossAll.costed))

    // dCross with empty output department from Output row
    const emptyOut = out(o1, s1, 6, 2.39, emptyDep)
    const cCrossEmpty = analyze([crossShift, emptyOut], [crossShift, emptyOut], emptyOut, "selected")
    checks.push(check("r02.emptyDeptOut.sold", 6, cCrossEmpty.sold),
        check("r02.emptyDeptOut.profit", 26.11, cCrossEmpty.profit),
        check("r02.emptyDeptOut.hasShiftLink", true, cCrossEmpty.sales.length === 1))

    // dCross with two partial outputs from Output #1 row
    const pOutA = out(o1a, s1, 3, 1.19, kit), pOutB = out(o1b, s1, 3, 1.2, kit)
    const dCrossPart = [crossShift, pOutA, pOutB]
    const cCrossPart = analyze(dCrossPart, dCrossPart, pOutA, "selected")
    checks.push(check("r02.partialFromOut.sold", 6, cCrossPart.sold),
        check("r02.partialFromOut.outputs", 2, cCrossPart.outputs.length),
        check("r02.partialFromOut.relatedDocs", 3, cCrossPart.relatedDocs.length),
        check("r02.partialFromOut.sum", 2.39, Number(cCrossPart.lines.reduce((a, b) => a + b.cost, 0).toFixed(2))))

    // Closed return links back to Sale
    const closedSale = row("Sale", saleSy, {sku$: sy, sold$: 8, revenue$: 52, profit$: 52, required$: 7, costed$: 7, linked_required$: 7, linked_costed$: 7, linked_revenue$: 45.5, linked_cost$: 9.05})
    const closedRet = row("Return", retSy, {sku$: sy, sale_document$: saleSy, sold$: -1, revenue$: -6.5, profit$: -6.5})
    const closedOut = out(o1, saleSy, 7, 9.05, bar, sy)
    const cClosedRet = analyze([closedSale, closedRet, closedOut], [closedSale, closedRet, closedOut], closedRet, "selected")
    checks.push(check("r02.closedReturn.hasSaleLink", true, cClosedRet.sales.length === 1 && cClosedRet.relatedDocs.some(d => d.document$.ref_guid_$ === "saleSy")))

    // SYN-R03: shiftSingleDepartment treats [A, empty] as ambiguous
    const makeShift = (lineDeps, opDeps = []) => ({
        lines$: {iterate: () => lineDeps.map(d => ({component_of$: "", department$: d}))},
        operations$: {iterate: () => opDeps.map(({op, lines}) => ({department$: op, lines$: {iterate: () => lines.map(d => ({component_of$: "", department$: d}))}}))},
    })
    checks.push(check("r03.singleDept.one", "d1", singleDept(makeShift([bar]))?.ref_guid_$ ?? null),
        check("r03.singleDept.mixedAB", undefined, singleDept(makeShift([bar, kit]))),
        check("r03.singleDept.mixedAEmpty", undefined, singleDept(makeShift([bar, emptyDep]))),
        check("r03.singleDept.onlyEmpty", undefined, singleDept(makeShift([emptyDep]))),
        check("r03.singleDept.opFallback", "d1", singleDept(makeShift([], [{op: bar, lines: [emptyDep]}]))?.ref_guid_$ ?? null),
        check("r03.singleDept.opEmptyMix", undefined, singleDept(makeShift([bar], [{op: emptyDep, lines: [emptyDep]}]))))

    // SYN-R03: mixed-department shift 3+3 with ONE shared 6-cup output in A ($2.39)
    const mixA = shiftRow(sMix, 3, 14.25, {department$: bar, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 0, open_qty$: 0, other_dept_costed$: 0, shared_costed$: 6, shared_open_qty$: 0, unallocated_cost$: 2.39})
    const mixB = shiftRow(sMix, 3, 14.25, {department$: kit, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 0, open_qty$: 0, other_dept_costed$: 0, shared_costed$: 6, shared_open_qty$: 0, unallocated_cost$: 2.39})
    const mixOutShared = out(o1, sMix, 6, 2.39, bar)
    const dMixShared = [mixA, mixB, mixOutShared]
    const cMixFromA = analyze(dMixShared, dMixShared, mixA, "selected")
    const cMixFromB = analyze(dMixShared, dMixShared, mixB, "selected")
    checks.push(check("r03.shared.fromA.sold", 6, cMixFromA.sold),
        check("r03.shared.fromA.profit", 26.11, cMixFromA.profit),
        check("r03.shared.fromA.outputsOnce", 1, cMixFromA.outputs.length),
        check("r03.shared.fromA.ambiguous", true, cMixFromA.departmentSplitAmbiguous),
        check("r03.shared.fromA.unallocated", 2.39, cMixFromA.unallocatedCost),
        check("r03.shared.fromB.sameProfit", cMixFromA.profit, cMixFromB.profit),
        check("r03.shared.fromB.sameUnalloc", cMixFromA.unallocatedCost, cMixFromB.unallocatedCost))
    const covMixA = describeCov(mixA)
    checks.push(check("r03.shared.deptAProvisional", true, covMixA.provisional),
        check("r03.shared.deptANoOpenBtn", false, covMixA.canOpenUncosted),
        check("r03.shared.deptAText", true, covMixA.title.includes("6 shared output units (2.39) not split by department")))

    // SYN-V02a & SYN-C02 (single shift): 3+3 mixed shift with 2 shared outputs today ($0.80) -> 4 awaiting output across selected shifts
    const depC = depRef("d3")
    const v02aA = shiftRow(sMix, 3, 14.25, {department$: bar, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 0, open_qty$: 0, shared_costed$: 2, shared_open_qty$: 4, unallocated_cost$: 0.8})
    const v02aB = shiftRow(sMix, 3, 14.25, {department$: kit, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 0, open_qty$: 0, shared_costed$: 2, shared_open_qty$: 4, unallocated_cost$: 0.8})
    const v02aOut = out(o1, sMix, 2, 0.8, depC)
    const covV02a = describeCov(v02aA)
    const trV02a = analyze([v02aA, v02aB, v02aOut], [v02aA, v02aB, v02aOut], v02aA, "selected")
    checks.push(check("v02a.deptTextShiftOpen", true,
            covV02a.title.includes("Shared output total across selected shifts: 2 shared output units (0.80) not split by department") &&
            covV02a.title.includes("4 still awaiting output across selected shifts") &&
            covV02a.title.includes("Open uncosted opens the first uncosted shift") &&
            !covV02a.title.includes("Shift has") && !covV02a.title.includes("across the shift.") && !covV02a.title.includes("3 still awaiting")),
        check("v02a.canOpenUncosted", true, covV02a.canOpenUncosted),
        check("v02a.traceCosted", 2, trV02a.costed),
        check("v02a.traceOpenQty", 4, trV02a.openQty),
        check("v02a.traceUncosted", 1, trV02a.uncosted.length))

    // SYN-V02b: 3+3 mixed shift with all 6 issued tomorrow ($2.39) -> Day 1 slice has 6 linked, 0 open (NOT 3 and 3)
    const v02bA = shiftRow(sMix, 3, 14.25, {department$: bar, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 0, open_qty$: 0, shared_costed$: 6, shared_open_qty$: 0, cross_period_costed$: 6, unallocated_cost$: 2.39})
    const v02bB = shiftRow(sMix, 3, 14.25, {department$: kit, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 0, open_qty$: 0, shared_costed$: 6, shared_open_qty$: 0, cross_period_costed$: 6, unallocated_cost$: 2.39})
    const trV02b = analyze([v02bA, v02bB], [v02bA, v02bB], v02bA, "selected")
    const covV02b = describeCov(v02bA)
    checks.push(check("v02b.linkedCosted6", 6, trV02b.linkedCosted),
        check("v02b.crossPeriod6", 6, trV02b.crossPeriodCosted),
        check("v02b.openQty0", 0, trV02b.openQty),
        check("v02b.noUncosted", 0, trV02b.uncosted.length),
        check("v02b.canOpenFalse", false, covV02b.canOpenUncosted))

    // SYN-C01: Day 1 3+3 shift with 2 shared ($0.80) today + 3 in Bar ($1.19) tomorrow ->
    // Day 1 Bar keeps 3 linked outside period ($1.19), Kitchen keeps 2 shared ($0.80) + 1 open,
    // and analyzeSaleTrace on Day 1 rows reports 2 costed, 3 cross-period, 5 linked ($1.99), 1 open.
    const c01A = shiftRow(sMix, 3, 14.25, {department$: bar, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 3, open_qty$: 0, cross_period_costed$: 3, linked_cost$: 1.19, shared_costed$: 0, shared_open_qty$: 0, unallocated_cost$: 0})
    const c01B = shiftRow(sMix, 3, 14.25, {department$: kit, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 0, open_qty$: 0, cross_period_costed$: 0, linked_cost$: 0, shared_costed$: 2, shared_open_qty$: 1, unallocated_cost$: 0.8})
    const c01Out1 = out(o1, sMix, 2, 0.8, emptyDep)
    const covC01A = describeCov(c01A)
    const covC01B = describeCov(c01B)
    const trC01 = analyze([c01A, c01B, c01Out1], [c01A, c01B, c01Out1], c01A, "selected")
    checks.push(check("c01.barCell", "0 of 3 (3 linked)", costedCell(c01A)),
        check("c01.barNoOpenBtn", false, covC01A.canOpenUncosted),
        check("c01.barLinkedProfit", 13.06, covC01A.linkedProfit),
        check("c01.barTextCross", true, covC01A.title.includes("3 costed outside period") && covC01A.title.includes("1.19") && !covC01A.title.includes("shared")),
        check("c01.kitchenCell", "0 of 3 (shared)", costedCell(c01B)),
        check("c01.kitchenOpenBtn", true, covC01B.canOpenUncosted),
        check("c01.kitchenTextShared", true, covC01B.title.includes("2 shared output units (0.80)") && covC01B.title.includes("1 still awaiting output across selected shifts")),
        check("c01.trace.costed", 2, trC01.costed),
        check("c01.trace.linkedCosted", 5, trC01.linkedCosted),
        check("c01.trace.crossPeriod", 3, trC01.crossPeriodCosted),
        check("c01.trace.linkedCost", 1.99, trC01.linkedCost),
        check("c01.trace.openQty", 1, trC01.openQty),
        check("c01.trace.unallocated", 0.8, trC01.unallocatedCost),
        check("c01.trace.ambiguous", true, trC01.departmentSplitAmbiguous))

    // SYN-C01 partial cross-period in both depts + shared in-period & cross-period (must not lose or double-count cross-period qty)
    const c01pA = shiftRow(sMix, 3, 14.25, {department$: bar, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 1, open_qty$: 0, cross_period_costed$: 2, linked_cost$: 0.4, shared_costed$: 2, shared_open_qty$: 2, unallocated_cost$: 0.8})
    const c01pB = shiftRow(sMix, 3, 14.25, {department$: kit, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 1, open_qty$: 0, cross_period_costed$: 2, linked_cost$: 0.4, shared_costed$: 2, shared_open_qty$: 2, unallocated_cost$: 0.8})
    const c01pOut = out(o1, sMix, 1, 0.4, emptyDep)
    const trC01p = analyze([c01pA, c01pB, c01pOut], [c01pA, c01pB, c01pOut], c01pA, "selected")
    checks.push(check("c01.partial.linkedCosted", 4, trC01p.linkedCosted),
        check("c01.partial.crossPeriod", 3, trC01p.crossPeriodCosted),
        check("c01.partial.linkedCost", 1.6, trC01p.linkedCost),
        check("c01.partial.openQty", 2, trC01p.openQty))

    // SYN-C02 (two shifts): aggregated summary shows 4 shared ($1.60) and 8 open across selected shifts,
    // while the first uncosted shift document has open balance 4.
    const sMix1 = docRef("shiftMix1"), sMix2 = docRef("shiftMix2")
    const m1A = shiftRow(sMix1, 3, 14.25, {department$: bar, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 0, open_qty$: 0, shared_costed$: 2, shared_open_qty$: 4, unallocated_cost$: 0.8})
    const m1B = shiftRow(sMix1, 3, 14.25, {department$: kit, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 0, open_qty$: 0, shared_costed$: 2, shared_open_qty$: 4, unallocated_cost$: 0.8})
    const m2A = shiftRow(sMix2, 3, 14.25, {department$: bar, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 0, open_qty$: 0, shared_costed$: 2, shared_open_qty$: 4, unallocated_cost$: 0.8})
    const m2B = shiftRow(sMix2, 3, 14.25, {department$: kit, required$: 3, costed$: 0, linked_required$: 3, linked_costed$: 0, open_qty$: 0, shared_costed$: 2, shared_open_qty$: 4, unallocated_cost$: 0.8})
    const m1Out = out(o1a, sMix1, 2, 0.8, emptyDep), m2Out = out(o1b, sMix2, 2, 0.8, emptyDep)
    const twoShiftsBarNode = row("Sales", docRef(null), {
        depth$: 3, department$: bar, sku$: fw, sale_document$: sMix1,
        revenue$: 28.5, cost$: 0, profit$: 28.5, required$: 6, costed$: 0,
        linked_required$: 6, linked_costed$: 0, open_qty$: 0,
        shared_costed$: 4, shared_open_qty$: 8, unallocated_cost$: 1.6,
    })
    const covTwo = describeCov(twoShiftsBarNode)
    const firstTarget = findUncosted([m1A, m1B, m2A, m2B], twoShiftsBarNode)
    const trTwoAll = analyze([m1A, m1B, m1Out, m2A, m2B, m2Out], [m1A, m1B, m1Out, m2A, m2B, m2Out], m1A, "all")
    const trTwoFirst = analyze([m1A, m1B, m1Out, m2A, m2B, m2Out], [m1A, m1B, m1Out, m2A, m2B, m2Out], m1A, "selected")
    checks.push(check("c02.twoShifts.summaryOpen8", 8, twoShiftsBarNode.shared_open_qty$),
        check("c02.twoShifts.textPlural", true,
            covTwo.title.includes("Shared output total across selected shifts: 4 shared output units (1.60) not split by department") &&
            covTwo.title.includes("8 still awaiting output across selected shifts") &&
            covTwo.title.includes("Open uncosted opens the first uncosted shift") &&
            !covTwo.title.includes("Shift has") && !covTwo.title.includes("across the shift.")),
        check("c02.twoShifts.canOpen", true, covTwo.canOpenUncosted),
        check("c02.twoShifts.firstTargetId", "shiftMix1", firstTarget?.document$?.ref_guid_$ ?? null),
        check("c02.twoShifts.firstDocOpen4", 4, firstTarget?.shared_open_qty$ ?? null),
        check("c02.twoShifts.traceAllOpen8", 8, trTwoAll.openQty),
        check("c02.twoShifts.traceFirstOpen4", 4, trTwoFirst.openQty))

    // SYN-V03: fractional 0.1 + 0.7 = 0.8 (must NOT be provisional) and mixed A(0.3)+B(0.3) with A:0.1+0.2, B:0.3 (must NOT be unallocated)
    const sFrac = docRef("shiftFrac")
    const fSale = shiftRow(sFrac, 0.8, 8, {required$: 0.8, costed$: 0.8, linked_required$: 0.8, linked_costed$: 0.8, open_qty$: 0, linked_cost$: 0.8})
    const fOut1 = out(o1a, sFrac, 0.1, 0.1, bar), fOut2 = out(o1b, sFrac, 0.7, 0.7, bar)
    const trFrac1 = analyze([fSale, fOut1, fOut2], [fSale, fOut1, fOut2], fSale, "selected")
    checks.push(check("v03.08.provisional", false, trFrac1.provisional),
        check("v03.08.costed", 0.8, trFrac1.costed),
        check("v03.08.openQty", 0, trFrac1.openQty))

    const sFracMix = docRef("shiftFracMix")
    const fmA = shiftRow(sFracMix, 0.3, 3, {department$: bar, required$: 0.3, costed$: 0.3, linked_required$: 0.3, linked_costed$: 0.3, open_qty$: 0, linked_cost$: 0.03})
    const fmB = shiftRow(sFracMix, 0.3, 3, {department$: kit, required$: 0.3, costed$: 0.3, linked_required$: 0.3, linked_costed$: 0.3, open_qty$: 0, linked_cost$: 0.03})
    const fmOutA1 = out(o1a, sFracMix, 0.1, 0.01, bar), fmOutA2 = out(o1b, sFracMix, 0.2, 0.02, bar), fmOutB = out(o2, sFracMix, 0.3, 0.03, kit)
    const trFracMix = analyze([fmA, fmB, fmOutA1, fmOutA2, fmOutB], [fmA, fmB, fmOutA1, fmOutA2, fmOutB], fmA, "selected")
    checks.push(check("v03.mix03.unallocated", 0, trFracMix.unallocatedCost),
        check("v03.mix03.ambiguous", false, trFracMix.departmentSplitAmbiguous),
        check("v03.mix03.allocatedSum", 0.06, Number(trFracMix.allocatedByDept.reduce((a, b) => a + b.cost, 0).toFixed(2))))

    // SYN-V04: $0.00 shared output (0.05 + 0.05 with single 0.1 output in A at $0.00) has same shared status as positive cost
    const v04A = shiftRow(sMix, 0.05, 0.5, {department$: bar, required$: 0.05, costed$: 0, linked_required$: 0.05, linked_costed$: 0, open_qty$: 0, other_dept_costed$: 0, shared_costed$: 0.1, shared_open_qty$: 0, unallocated_cost$: 0})
    const covV04 = describeCov(v04A)
    checks.push(check("v04.zeroShared.cell", "0 of 0.05 (shared)", costedCell(v04A)),
        check("v04.zeroShared.provisional", true, covV04.provisional),
        check("v04.zeroShared.noOtherDeptText", true, covV04.title.includes("0.1 shared output units (0.00)") && !covV04.title.includes("another department")),
        check("v04.zeroShared.canOpenFalse", false, covV04.canOpenUncosted))

    // SYN-R03: mixed-department shift 3+3 with TWO separate outputs ($1.19 A + $1.20 B = $2.39)
    const mixASep = shiftRow(sMix, 3, 14.25, {department$: bar, required$: 3, costed$: 3, linked_cost$: 1.19})
    const mixBSep = shiftRow(sMix, 3, 14.25, {department$: kit, required$: 3, costed$: 3, linked_cost$: 1.2})
    const dMixSep = [mixASep, mixBSep, out(o1a, sMix, 3, 1.19, bar), out(o1b, sMix, 3, 1.2, kit)]
    const cMixSep = analyze(dMixSep, dMixSep, mixASep, "selected")
    const sepSum = Number(cMixSep.allocatedByDept.reduce((a, b) => a + b.cost, 0).toFixed(2))
    checks.push(check("r03.separate.unallocated", 0, cMixSep.unallocatedCost),
        check("r03.separate.ambiguous", false, cMixSep.departmentSplitAmbiguous),
        check("r03.separate.allocatedSum", 2.39, sepSum))

    // SYN-R03: mixed-department shift 3+3 with ONE partial 3-cup output in A ($1.19)
    const mixBOpen = shiftRow(sMix, 3, 14.25, {department$: kit, required$: 3, costed$: 0, linked_costed$: 0, open_qty$: 3})
    const dMixPart = [mixASep, mixBOpen, out(o1a, sMix, 3, 1.19, bar)]
    const cMixPart = analyze(dMixPart, dMixPart, mixASep, "selected")
    checks.push(check("r03.partial.costed", 3, cMixPart.costed),
        check("r03.partial.openQty", 3, cMixPart.openQty),
        check("r03.partial.unallocated", 0, cMixPart.unallocatedCost),
        check("r03.partial.uncosted", 1, cMixPart.uncosted.length))

    // SYN-R03: mixed-department shift [A(3), empty(3)] with shared 6-cup output in empty ($2.39)
    const mixEmpty = shiftRow(sMix, 3, 14.25, {department$: emptyDep, required$: 3, costed$: 0, linked_costed$: 3, open_qty$: 0, other_dept_costed$: 3, unallocated_cost$: 2.39})
    const dMixEmpty = [mixA, mixEmpty, out(o1, sMix, 6, 2.39, emptyDep)]
    const cMixEmpty = analyze(dMixEmpty, dMixEmpty, mixA, "selected")
    checks.push(check("r03.emptyShared.unallocated", 2.39, cMixEmpty.unallocatedCost),
        check("r03.emptyShared.ambiguous", true, cMixEmpty.departmentSplitAmbiguous))

    // SYN-R05: distinguish other-dept only, outside-period only, and BOTH
    const covOtherOnly = describeCov(crossShift)
    const midShift = shift1(0, {linked_costed$: 6, linked_cost$: 2.39, cross_period_costed$: 6, other_dept_costed$: 0, open_qty$: 0})
    const covMidOnly = describeCov(midShift)
    const bothShift = shift1(0, {linked_costed$: 6, linked_cost$: 2.39, cross_period_costed$: 6, other_dept_costed$: 6, open_qty$: 0})
    const covBoth = describeCov(bothShift)
    checks.push(check("r05.otherOnly.text", true, covOtherOnly.title.includes("another department") && !covOtherOnly.title.includes("outside period")),
        check("r05.midOnly.text", true, covMidOnly.title.includes("outside period") && !covMidOnly.title.includes("another department")),
        check("r05.both.text", true, covBoth.title.includes("outside period") && covBoth.title.includes("another department")),
        check("r05.otherOnly.cell", "0 of 6 (other dept)", costedCell(crossShift)),
        check("r05.both.cell", "0 of 6 (other dept & date)", costedCell(bothShift)))

    // Midnight crossing in trace: provisional=true, crossPeriod=true, openQty=0, uncosted=[]
    const cMid = analyze([midShift], [midShift], midShift, "selected")
    checks.push(check("trace.midnight.provisional", true, cMid.provisional),
        check("trace.midnight.crossPeriod", true, cMid.crossPeriod),
        check("trace.midnight.linkedCosted", 6, cMid.linkedCosted),
        check("trace.midnight.linkedCost", 2.39, cMid.linkedCost),
        check("trace.midnight.noUncosted", 0, cMid.uncosted.length))

    // SYN-R06: findUncostedTarget picks open shift2 over after-midnight shift1, hides when none open, respects (Unassigned) depth
    const openShift2 = shift2(0, {open_qty$: 6})
    const entNode = {depth$: 1, enterprise$: ent, department$: emptyDep, sku$: skuRef(null), source$: ""}
    const unassignedNode = {depth$: 2, enterprise$: ent, department$: emptyDep, sku$: skuRef(null), source$: ""}
    const unassignedShift = shiftRow(docRef("shiftUnassigned"), 2, 9.5, {department$: emptyDep, open_qty$: 2})
    checks.push(check("r06.picksShift2OverMidnight", "shift2", findUncosted([midShift, openShift2], entNode)?.document$.ref_guid_$ ?? null),
        check("r06.noneWhenOnlyMidnight", undefined, findUncosted([midShift], entNode)),
        check("r06.noneWhenOtherDept", undefined, findUncosted([crossShift], entNode)),
        check("r06.unassignedRejectsBar", undefined, findUncosted([openShift2], unassignedNode)),
        check("r06.unassignedPicksEmpty", "shiftUnassigned", findUncosted([openShift2, unassignedShift], unassignedNode)?.document$.ref_guid_$ ?? null))

    return checks
}

function datasetStage(compiled, expected, projectRoot) {
    const installed = serializedSet()
    const fresh = JSON.stringify(installed) === JSON.stringify(compiled.wire)
    const checks = [{name: "dataset.serialized", expected: "setup/plan.ts", ok: fresh,
        actual: fresh ? "setup/plan.ts" : "Regenerate the $quay$ array in triggers/rest_load-custom_trigger.sql"}]
    checks.push(...compare(expected, recalculate(compiled.entries)))
    checks.push(...traceChecks(compiled))
    checks.push(...postgresDiscoveryChecks(projectRoot))
    return {checks}
}

const UI_CHECKS = [
    "Home → Sales: select the Flat white shift. In Selected shift mode the panel shows 6 sold, 6 of 6 costed, $26.11 gross profit and Coffee $1.30, Milk $1.08, Water $0.01.",
    "Home → Sales: select the Flat white output and verify the panel preserves 6 sold, $26.11 gross profit and offers a direct link back to the Shift.",
    "Home → Sales: switch between Selected shift and All sales of this item. Verify linked outputs, returns, and uncosted sales open directly.",
    "Home → Sales: select the Syrniki return. The panel explains 9 prepared, 7 sold, 1 written off and 1 left in stock.",
    "Sales and gross profit for December: $205.25 sales, $24.81 cost of sales, $180.44 gross profit, 27 of 27 costed.",
    "Switch to Reader E1 on the public demo. Market kiosk documents are not visible.",
]

async function main() {
    const {values} = parseArgs({options: {stage: {type: "string"}, json: {type: "boolean"}}})
    const selected = values.stage ? values.stage.split(",").map(s => s.trim()) : STAGES
    for (const stage of selected) if (!STAGES.includes(stage)) throw new Error("Unknown stage " + stage + ". Use " + STAGES.join(", "))
    const explicit = Boolean(values.stage)
    const workspace = resolveWorkspace()
    const expected = JSON.parse(readFileSync(path.join(ROOT, "setup/expected.json"), "utf8"))
    const report = {configuration: "@typeser/restaurant", schema: workspace.schema, stages: []}
    const run = async (name, evidence, body) => {
        if (!selected.includes(name)) return report.stages.push({name, evidence, status: "skipped", reason: "Not selected"})
        const started = Date.now()
        try {
            const outcome = await body()
            const status = outcome.skipped ? "skipped" : outcome.checks.every(c => c.ok) ? "passed" : "failed"
            report.stages.push({name, evidence, status, seconds: Math.round((Date.now() - started) / 100) / 10, ...outcome})
        } catch (error) {
            report.stages.push({name, evidence, status: "failed", error: error?.stack ?? String(error)})
        }
    }
    let compiled
    const compile = async () => compiled ??= await compileConfiguration(workspace)
    await run("dataset", "Calculated from setup/plan.ts without a server", async () => datasetStage(await compile(), expected, workspace.projectRoot))
    await run("server", "Executed by PostgreSQL in a temporary cluster", async () =>
        runServerStage({root: ROOT, projectRoot: workspace.projectRoot, platform: workspace.platform, schema: workspace.schema, compiled: await compile(), expected, required: explicit}))
    await run("ui", "Checked by a person in the browser", async () => ({skipped: true, reason: "Manual", manual: UI_CHECKS}))

    if (values.json) console.log(JSON.stringify(report, null, 2))
    else for (const stage of report.stages) {
        console.log(`${stage.status.toUpperCase().padEnd(7)} ${stage.name} · ${stage.evidence}${stage.seconds !== undefined ? ` · ${stage.seconds} s` : ""}`)
        if (stage.reason) console.log("        " + stage.reason)
        for (const check of stage.checks ?? []) if (!check.ok || stage.status === "failed")
            console.log(`  ${check.ok ? "ok  " : "FAIL"} ${check.name}: expected ${check.expected}, got ${check.actual}`)
        if (stage.checks && stage.status === "passed") console.log(`        ${stage.checks.length} checks passed`)
        for (const step of stage.manual ?? []) console.log("  [ ] " + step)
        if (stage.error) console.log(stage.error.split("\n").map(l => "        " + l).join("\n"))
    }
    if (report.stages.some(s => s.status === "failed")) process.exitCode = 1
}

main().catch(error => {
    console.error(error?.stack ?? String(error))
    process.exitCode = 1
})
