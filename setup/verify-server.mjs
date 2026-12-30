// Publish Restaurant into a temporary PostgreSQL 18 cluster and run setup/verify.sql.
// The cluster lives in the system temporary directory and is removed afterwards.
// No existing database or running TypeSer host is touched.
import {spawnSync} from "node:child_process"
import crypto from "node:crypto"
import {existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, unlinkSync, writeFileSync} from "node:fs"
import {isDeepStrictEqual} from "node:util"
import net from "node:net"
import os from "node:os"
import path from "node:path"

const DATABASE = "restaurant_verification"
const REQUIRED_PROGRAMS = ["psql", "initdb", "pg_ctl"]

function defaultProbe(command, env) {
    return spawnSync(command, ["--version"], {encoding: "utf8", windowsHide: true, env})
}

export function readPlanPgBin(projectRoot) {
    if (!projectRoot) return null
    const planFile = path.join(projectRoot, ".local", "create-typeser.json")
    if (!existsSync(planFile)) return null
    try {
        const plan = JSON.parse(readFileSync(planFile, "utf8"))
        if (typeof plan?.pgBin !== "string" || !plan.pgBin.trim()) return null
        return path.resolve(projectRoot, plan.pgBin.trim())
    } catch {
        return null
    }
}

/** Resolve an executable path (or bare PATH command name) to its containing directory. */
export function resolveExecutableDir(command, {env = process.env, platform = process.platform} = {}) {
    if (!command) return null
    if (path.isAbsolute(command)) return path.dirname(command)
    const locator = platform === "win32" ? "where.exe" : "which"
    const res = spawnSync(locator, [command], {encoding: "utf8", windowsHide: true, env})
    if (res.error || res.status !== 0) return null
    const first = (res.stdout ?? "").split(/\r?\n/).map(line => line.trim()).find(Boolean)
    return first ? path.dirname(first) : null
}

export function postgresBinaries({
    projectRoot,
    env = process.env,
    platform = process.platform,
    standardDirs,
    exists = existsSync,
    probe = defaultProbe,
} = {}) {
    const exe = platform === "win32" ? ".exe" : ""
    const defaults = standardDirs ?? (platform === "win32"
        ? [path.join(env.ProgramFiles || "C:\\Program Files", "PostgreSQL", "18", "bin")]
        : ["/usr/lib/postgresql/18/bin", "/opt/homebrew/opt/postgresql@18/bin", "/usr/local/opt/postgresql@18/bin", "/Library/PostgreSQL/18/bin"])
    const candidates = []
    const addCandidate = dir => {
        if (typeof dir !== "string") return
        const value = dir.trim()
        if (!candidates.includes(value)) candidates.push(value)
    }
    if (env.TYPESER_PG_BIN?.trim()) addCandidate(env.TYPESER_PG_BIN)
    const planPgBin = readPlanPgBin(projectRoot)
    if (planPgBin) addCandidate(planPgBin)
    for (const dir of defaults) if (dir?.trim()) addCandidate(dir)
    if (!candidates.includes("")) candidates.push("")

    for (const dir of candidates) {
        const bin = name => dir ? path.join(dir, name + exe) : name + exe
        if (dir && !REQUIRED_PROGRAMS.every(name => exists(bin(name)))) continue
        let psqlVersion = null
        let allValid = true
        for (const name of REQUIRED_PROGRAMS) {
            const checked = probe(bin(name), env)
            const major = Number(/(\d+)\./.exec(checked?.stdout ?? "")?.[1])
            if (!checked || checked.error || checked.status !== 0 || major < 18) {
                allValid = false
                break
            }
            if (name === "psql") psqlVersion = checked.stdout.trim()
        }
        if (allValid && psqlVersion) {
            return {psql: bin("psql"), initdb: bin("initdb"), pgCtl: bin("pg_ctl"), version: psqlVersion}
        }
    }
    return null
}

const freePort = () => new Promise((resolve, reject) => {
    const server = net.createServer().on("error", reject)
    server.listen(0, "127.0.0.1", () => {
        const {port} = server.address()
        server.close(() => resolve(port))
    })
})

function run(exe, args, options) {
    const result = spawnSync(exe, args, {encoding: "utf8", windowsHide: true, maxBuffer: 64 * 1024 * 1024, ...options})
    if (result.error || result.status !== 0) {
        // The event log reports every save as a NOTICE. Keep the lines that explain a failure.
        const tail = text => text?.trim().split(/\r?\n/).filter(l => !l.includes('"protocol": "typeser.event-log"')).slice(-30).join("\n")
        throw new Error([`${path.basename(exe)} ${args.join(" ")} failed (${result.error?.message ?? "exit " + result.status})`,
            tail(result.stdout), tail(result.stderr)].filter(Boolean).join("\n"))
    }
    return result
}

// Match the registration NOTICEs emitted by the real register OnWrite handler.
function accessLogChecks(stderr, requestId, keys) {
    const [row] = keys
    const events = stderr.split(/\r?\n/).filter(line => line.includes("Restaurant.Access."))
        .map(line => JSON.parse(line.slice(line.indexOf("{"))))
        .filter(event => event.request_id === requestId)
    const expected = [{access_group$: row[1], permission$: row[3], enterprise$: row[4]}]
    return [
        {name: "audit.count", expected: 2, actual: events.length, ok: events.length === 2},
        ...["write", "delete"].map((operation, index) => {
            const event = events[index]
            const before = event?.data_presentation_before
            const affected = event?.data_presentation
            const actual = {event: event?.event, group: event?.object_ref, register: event?.comment,
                before: before && JSON.parse(before), affected: affected && JSON.parse(affected)}
            // A point delete reports the removed rows, just as a write reports the saved rows.
            const wanted = {event: "Restaurant.Access." + operation, group: row[1], register: "rest_access_grant",
                before: operation === "delete" ? expected : null, affected: expected}
            return {name: "audit." + operation, expected: wanted, actual, ok: isDeepStrictEqual(actual, wanted)}
        }),
    ]
}

/** Values the SQL checks need from the sample plan, keyed as in setup/plan.ts. */
function scenario(compiled, expected) {
    const refs = Object.fromEntries(compiled.entries.filter(e => e.data.ref).map(e => [e.key, e.data.ref]))
    const documents = compiled.entries.filter(e => typeof e.data.posted === "boolean")
        .map(e => ({key: e.key, type: e.type, ref: e.data.ref, posted: e.data.posted}))
    return {expected, refs, documents, accessRequest: crypto.randomUUID()}
}

export async function runServerStage({root, projectRoot, platform, schema = "restaurant", compiled, expected, required}) {
    if (!/^[a-z][a-z0-9_]{0,62}$/.test(schema)) throw new Error("Invalid configuration schema: " + schema)
    const pg = postgresBinaries({projectRoot})
    if (!pg) {
        const reason = "PostgreSQL 18 binaries (initdb, pg_ctl, psql) were not found. Install PostgreSQL 18, set TYPESER_PG_BIN, or run create-typeser setup. Pass --stage dataset,server to fail when PostgreSQL is unavailable."
        if (required) throw new Error(reason)
        return {skipped: true, reason}
    }
    const clean = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^pg/i.test(key)))
    const tmp = mkdtempSync(path.join(os.tmpdir(), "restaurant-verify-pg-"))
    const data = path.join(tmp, "pgdata"), log = path.join(tmp, "pg.log"), secret = path.join(tmp, "pw.txt")
    const payload = path.join(tmp, "payload.json"), input = path.join(tmp, "scenario.json")
    const password = crypto.randomBytes(18).toString("base64url")
    writeFileSync(secret, password, {mode: 0o600})
    writeFileSync(payload, JSON.stringify(compiled.payload))
    const testData = scenario(compiled, expected)
    writeFileSync(input, JSON.stringify(testData))
    let started = false
    try {
        try {
            run(pg.initdb, ["-D", data, "-U", "postgres", "-A", "scram-sha-256", "--pwfile", secret, "-E", "UTF8", "--no-locale"], {env: clean})
        } finally {
            unlinkSync(secret)
        }
        const port = await freePort()
        // Ignore stdio so the background server does not hold the pipes open on Windows.
        const start = spawnSync(pg.pgCtl, ["-D", data, "-l", log, "-w", "-o", `-p ${port} -h 127.0.0.1`, "start"],
            {env: clean, stdio: "ignore", windowsHide: true})
        if (start.error || start.status !== 0) throw new Error("pg_ctl start failed\n" + (existsSync(log) ? readFileSync(log, "utf8") : ""))
        started = true
        const admin = {...clean, PGHOST: "127.0.0.1", PGPORT: String(port), PGUSER: "postgres", PGPASSWORD: password, PGDATABASE: "postgres", PGSSLMODE: "disable"}
        const env = {...admin, PGDATABASE: DATABASE}
        const psql = (environment, args) => run(pg.psql, ["-X", "-w", "-q", "-v", "ON_ERROR_STOP=1", ...args], {env: environment})
        psql(admin, ["-c", "CREATE ROLE r1_runtime NOSUPERUSER NOINHERIT NOCREATEROLE NOCREATEDB NOLOGIN NOREPLICATION NOBYPASSRLS;"])
        psql(admin, ["-c", `CREATE DATABASE ${DATABASE};`])
        const sql = file => path.join(platform, "src/sql", file)
        psql(env, ["-f", sql("bootstrap/0100-app.sql")])
        psql(env, ["-c", `SET search_path = ${schema};`, "-f", sql("bootstrap/0300-configuration.sql")])
        for (const file of readdirSync(sql("runtime")).filter(n => n.endsWith(".sql")).sort())
            psql(env, ["-c", `SET search_path = ${schema}, pg_temp;`, "-f", sql("runtime/" + file)])
        psql(env, ["-c", `SET search_path = ${schema}, pg_temp;`, "-f", sql("bootstrap/0400-configuration-admin.sql")])
        // The first publication runs rest_initialize, which installs The Quay and its preview accounts.
        psql(env, ["-v", `schema=${schema}`, "-v", `payload_file=${payload.replaceAll("\\", "/")}`, "-f", path.join(root, "setup/verify-publish.sql")])
        const result = psql(env, ["-v", `schema=${schema}`, "-v", `scenario_file=${input.replaceAll("\\", "/")}`, "-f", path.join(root, "setup/verify.sql")])
        const line = result.stdout.split(/\r?\n/).find(l => l.startsWith("VERIFY "))
        if (!line) throw new Error("setup/verify.sql returned no results\n" + result.stdout + result.stderr)
        const checks = JSON.parse(line.slice(7))
        checks.push(...accessLogChecks(result.stderr, testData.accessRequest, checks.find(check => check.name === "access.grant").expected))
        return {postgres: pg.version, checks}
    } finally {
        if (started) spawnSync(pg.pgCtl, ["-D", data, "-m", "immediate", "-w", "stop"], {env: clean, stdio: "ignore", windowsHide: true})
        rmSync(tmp, {recursive: true, force: true, maxRetries: 5, retryDelay: 200})
    }
}
