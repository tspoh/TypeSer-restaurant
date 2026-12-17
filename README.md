# TypeSer Restaurant

**Open-source restaurant ERP for recipe costing, ingredient inventory and gross profit by dish.**

TypeSer Restaurant ([`@typeser/restaurant`](https://www.npmjs.com/package/@typeser/restaurant)) is an MIT-licensed template built on [TypeSer](https://github.com/tspoh/TypeSer), an open-source platform for building custom business applications and internal tools with TypeScript and PostgreSQL. Follow a café order from a recipe to ingredient costs, or reconcile a kitchen batch after a customer return and a write-off.

[Try the pilot](https://restaurant.typeser.com/home) · [Start from Restaurant](#start-from-restaurant) · [Run locally](#run-locally) · [Explore the sample data](setup/README.md) · [Source and TypeSer guides](#use-the-template)

## Rebuild the workflows you need

You don’t have to be the original developer to rewrite a legacy app. You can also reverse-engineer a SaaS workflow by following a transaction from the first input to the final report. What changes in stock? What happens if the customer sends something back? Who can see the numbers?

This pilot started with an old restaurant ERP on a different stack. The first pass took two days with TypeSer and an AI coding agent. The examples below reflect subsequent work on posting, costing and returns. Expect rough edges and check the results against your own records before relying on them.

## Follow two orders

Open [Home](https://restaurant.typeser.com/home) as a guest. The Quay is a fictional café that makes drinks to order and prepares food in batches.

### Why did six flat whites cost $2.39?

1. In **Production**, select **Flat white**. The six drinks used $1.30 of coffee, $1.08 of milk and $0.01 of water.
2. Choose **Open batch** to see the posted output and the quantities behind those amounts.
3. In **Sales**, find the shift and output for the same drink. The shift recorded $28.50 in sales. The output recorded $2.39 in costs. Gross profit was **$26.11**.

### Where did the ninth serving go?

In **Sales**, select the **Return** for **Syrniki with sour cream**. The kitchen prepared nine servings and shipped eight. The customer returned one unopened box before the kitchen recorded the issue. That leaves seven sold, one written off and **one still in stock**, worth $1.29.

Open the return, preparation and write-off to check each step. **How this works** in the header links the current screen to the relevant source code.

At the bottom of Home, switch roles to compare which records each person can see. The public pilot discards edits. Use a local installation to test who can save and post documents.

## Start from Restaurant

To build your own editable application based on Restaurant, copy the template into your own schema with the verified release pair `create-typeser` `2.0.14` and `@typeser/restaurant` `0.0.3` (this package declares an exact `peerDependencies.typeser` of `2.0.14`; for other releases, check `peerDependencies.typeser` against the platform version; earlier `2.0.13` and `0.0.2` releases did not include `--template` or `--clean`). Your sources live under `solutions/<schema>/`, keeping `code$` identities, class names and the MIT license notice intact. Choose one of the three starting paths below (use different project directories):

```sh
# 1. Editable learning copy in solutions/cafe/ with The Quay sample data (MIT license preserved)
npm create typeser@2.0.14 cafe -- --template=@typeser/restaurant@0.0.3

# 2. Clean editable project in solutions/shop/ (DBA1 and starter reference data only; no The Quay or demo accounts)
npm create typeser@2.0.14 shop -- --template=@typeser/restaurant@0.0.3 --clean

# 3. Blank editable schema in solutions/explore/ plus read-only Restaurant installed in node_modules/
npm create typeser@2.0.14 explore -- --with=@typeser/restaurant@0.0.3
```

In Windows PowerShell, use `npm.cmd` for the first command. Before release `2.0.14` / `0.0.3` is published to npm, keep local archive checks separate from registry installs:

- **Editable copy from local archives:** install the local `create-typeser` archive and pass `--platform <typeser.tgz>`, `--template-archive <restaurant.tgz>` and optionally `--clean` (see [Try the unpublished packages](https://github.com/tspoh/TypeSer/blob/main/packages/create-typeser/README.md#try-the-unpublished-packages)).
- **Installed read-only example:** pass `--with=@typeser/restaurant@0.0.3`, which requires `@typeser/restaurant@0.0.3` to be available in the configured npm registry (before public release, use an isolated test registry).

- **Learning copy (`cafe`):** initializes The Quay sample data. After setup, run `npm run verify -- --stage dataset,server` to confirm the control figures against PostgreSQL.
- **Clean project (`shop`):** initializes DBA1 (`1@localhost`) and starter reference records (`Administrators`, USD rate `1`, units, Cash/Card), without The Quay or demo accounts. After setup, sign in as DBA1 to configure your own data; do not run the sample dataset verification in a clean project.
- **Installed example (`explore`):** keeps your blank editable app and the read-only Restaurant package in separate schemas; see [npm preview](#npm) below.

Edit `solutions/<schema>/md.tsx`, `forms/` and `triggers/`, never `node_modules/` or generated `sites/`. After edits, run `npm run typecheck`, `npm run save:sites`, `npm run save:pg` and (on a learning copy) `npm run verify -- --stage dataset,server`.

## Run locally

Both preview options install the [published Restaurant package](https://www.npmjs.com/package/@typeser/restaurant) as a read-only reference alongside your workspace. The pilot and this checkout can include changes made after the latest npm release, including new screens and sample transactions.

### Docker Compose

Use Docker with Linux containers and a fresh Compose project. The versioned `2.0.14` / `0.0.3` commands below require both `oci://docker.io/typeser/demo:2.0.14` and `@typeser/restaurant@0.0.3` to be published (matching the package's exact `peerDependencies.typeser`). In a POSIX shell, run

```sh
TYPESER_DEMO_PACKAGE='@typeser/restaurant@0.0.3' docker compose -p typeser-restaurant -f oci://docker.io/typeser/demo:2.0.14 up -d --wait
```

In PowerShell, run

```powershell
$env:TYPESER_DEMO_PACKAGE = '@typeser/restaurant@0.0.3'
docker compose -p typeser-restaurant -f oci://docker.io/typeser/demo:2.0.14 up -d --wait
Remove-Item Env:TYPESER_DEMO_PACKAGE
```

Open [Restaurant](http://localhost:19571/?token=1) as the local development administrator. Keep the development ports private. The first start selects the package and initializes PostgreSQL. To try another package or version, follow the [Docker guide](https://github.com/tspoh/TypeSer/blob/main/docs/docker-dev.md#choose-a-configuration).

### npm

With Node.js 24 or later, run the [TypeSer initializer](https://github.com/tspoh/TypeSer/tree/main/packages/create-typeser) to keep a blank editable app alongside the installed read-only Restaurant package in `node_modules/`. In Windows PowerShell, use `npm.cmd` for the first command.

```sh
npm create typeser@2.0.14 explore -- --with=@typeser/restaurant@0.0.3
cd explore
npm run dev
```

Choose **new** for a project-managed database and open the Restaurant URL printed by the launcher. The wizard gives your own empty schema (`solutions/explore/`) and the installed read-only Restaurant package separate schemas. To copy Restaurant as editable sources instead (either a learning copy with The Quay or a clean project), use [Start from Restaurant](#start-from-restaurant).

## Verify the control figures

Run `npm run verify` in this package or in a learning copy created with `npm create typeser@2.0.14 cafe -- --template=@typeser/restaurant@0.0.3` (clean projects created with `--clean` omit The Quay sample data and start with DBA1 sign-in instead) to check:

1. **Dataset stage (`dataset`)** — recalculates the control figures directly from `setup/plan.ts` and checks the Home trace logic without a server.
2. **Server stage (`server`)** — publishes the configuration into a disposable temporary PostgreSQL 18 cluster and verifies posted movements, reports, partial outputs, returns before and after output, midnight crossings, services, zero-cost outputs, role visibility, clear/refill and retroactive recipe edits.
3. **UI stage (`ui`)** — prints the manual browser checks separately as skipped when run headless.

Pass `-- --stage dataset,server` to require the PostgreSQL server checks (failing if PostgreSQL 18 is unavailable), `-- --stage dataset` for a fast offline check, or `-- --json` for machine-readable output. When PostgreSQL 18 was installed locally by `create-typeser`, `npm run verify` reads `pgBin` from `.local/create-typeser.json` automatically; an explicit `TYPESER_PG_BIN` takes precedence.

## Use the template

Working with a coding agent? Give it the [`typeser-restaurant` skill](skills/typeser-restaurant/SKILL.md) and ask it to explain where each ingredient cost comes from. The [TypeSer platform](https://github.com/tspoh/TypeSer) provides the model, forms and register operations. Restaurant supplies the kitchen rules.

Pick one report you know well. Reproduce a few transactions in the original app, including a correction or return. Build that slice in your own project and compare the document totals, stock movements and remaining balances.

| What to follow | Restaurant source | TypeSer guide |
| --- | --- | --- |
| How a recipe stores its ingredients | [`rest_recipe` and `rest_recipe$ingredients`](md.tsx) | [Documents and table rows](https://github.com/tspoh/TypeSer/blob/main/docs/architecture.md#choose-a-type) |
| How a production quantity becomes an ingredient list | [`ingredientsFor` scales a recipe](shared-ui/stock.ts) and [`outputInputs` expands nested recipes](shared-ui/basis.ts) | [Typed references](https://github.com/tspoh/TypeSer/blob/main/docs/architecture.md#read-a-field-declaration) |
| How a recipe change affects later dates | [`rest_recipe_history` checks for cycles](triggers/rest_post-on_write.sql) | [Periodic registers](https://github.com/tspoh/TypeSer/blob/main/docs/registers-and-queries.md#periodic-register-slices-and-active) |
| How a posted document changes inventory and sales | [Posting procedure](triggers/rest_post-on_write.sql) | [Register movements](https://github.com/tspoh/TypeSer/blob/main/docs/registers-and-queries.md) |
| How the reports calculate food cost and gross profit | [Home](forms/rest_home.tsx), [report SQL](triggers/rest_report-custom_trigger.sql), [sales report](forms/rest_sales_profit.tsx) | [Reactive forms](https://github.com/tspoh/TypeSer/blob/main/docs/reactive-forms.md) and [SQL handlers](https://github.com/tspoh/TypeSer/blob/main/docs/sql-triggers-and-rls.md) |
| How branches and roles limit access | [Access rules](triggers/rest_access-on_configuration_pre_policies.sql) | [Row-level security](https://github.com/tspoh/TypeSer/blob/main/docs/sql-triggers-and-rls.md#how-rls-drives-navigation-and-initial-list-access) |
| How to reproduce the example transactions | [Sample data plan](setup/plan.ts) | [First publication](https://github.com/tspoh/TypeSer/blob/main/docs/getting-started.md#npm) |

For a simpler inventory example, follow a receipt through [TypeSer Warehouse](https://github.com/tspoh/TypeSer/blob/main/docs/warehouse-commerce.md). Use the [TypeScript authoring guide](https://github.com/tspoh/TypeSer/blob/main/docs/metadata-first-guide.md) to build a new application with the same platform.

The installed configuration is read-only in the Configurator. To change the model, work in your editable application or fork these sources and register them in a [TypeSer workspace](https://github.com/tspoh/TypeSer/blob/main/docs/source-authoring.md#keep-a-configuration-portable). Edit the original forms under `forms/`. TypeSer generates the site-specific copies under `sites/`.

## License

[MIT](LICENSE). You can adapt the template for your own business or a client, including in a commercial product. Keep the copyright and permission notice with copies or substantial portions of the code.
