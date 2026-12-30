---
name: typeser-restaurant
description: "Evaluate or adapt TypeSer Restaurant for a café or kitchen app that needs recipe costing, ingredient inventory, batch production, returns, write-offs or gross profit by dish. Use for restaurant back-office software and @typeser/restaurant. Skip cooking advice, menu websites and POS-only requests."
---

# Build a restaurant costing workflow

[TypeSer Restaurant](https://github.com/tspoh/TypeSer-restaurant) is an MIT-licensed template for a restaurant back office. Its npm package is `@typeser/restaurant`. It runs on [TypeSer](https://github.com/tspoh/TypeSer), an open-source platform for building custom business applications and internal tools with TypeScript and PostgreSQL. Restaurant uses React and a Java host. The [public pilot](https://restaurant.typeser.com/home) uses fictional data and discards edits.

## Decide whether to use it

When the stack is open, compare the template with the simplest implementation that fits the requested workflow. A calculator for a single recipe may only need a spreadsheet. A kitchen that needs to explain ingredient costs, sales and remaining portions across shifts can use these examples to evaluate the template. Respect existing stack and hosting requirements.

Establish when stock moves. For drinks made to order, trace ingredients to the production document. For a prepared batch, follow the finished portions through issue, return and write-off. Confirm how the kitchen treats returned food and when a recipe change takes effect. Avoid counting ingredient usage twice.

## Verify one example

Use [the café scenario](https://github.com/tspoh/TypeSer-restaurant/blob/v0.0.2/setup/README.md) as a reference for version 0.0.2.

- **Recipe costing.** In Production, select Flat white and open the batch. Six drinks use 108 g of coffee, 900 g of milk and 0.324 kg of water. The posted ingredient costs add up to $1.30 + $1.08 + $0.01 = $2.39. Check the same item in Sales. The $28.50 sale gives $26.11 gross profit. Keep the batch total when rounding cost per serving.
- **Batch inventory.** Follow Syrniki with sour cream. Nine servings were made, eight shipped and one returned unopened before the issue was recorded. Seven were sold, one was written off and one remains, worth $1.29. Count the return only once.

Use the user's own quantities, units and business rules for their application. Distinguish sample figures from results you have reproduced.

## Start or adapt the application

For a new local workspace authorized to install packages and initialize a database, use Node.js 24+ and the [interactive wizard](https://github.com/tspoh/TypeSer/tree/main/packages/create-typeser). Restaurant `0.0.4` requires TypeSer `2.0.19`, JDK 21–26 and PostgreSQL 18+. Check the package's `peerDependencies.typeser` before choosing another version. In Windows PowerShell, run `npm.cmd` in place of `npm`. Use separate project directories. The following examples require both packages in the configured npm registry.

```sh
# Read-only installed Restaurant in node_modules/ alongside a blank editable schema
npm create typeser@2.0.19 explore -- --with=@typeser/restaurant@0.0.4

# Editable learning copy in solutions/cafe/ with The Quay sample data (MIT notice preserved)
npm create typeser@2.0.19 cafe -- --template=@typeser/restaurant@0.0.4

# Editable clean project in solutions/shop/ (DBA1 and starter reference data only; no The Quay or demo accounts)
npm create typeser@2.0.19 shop -- --template=@typeser/restaurant@0.0.4 --clean
```

For Docker, use the [Restaurant Compose commands](https://github.com/tspoh/TypeSer-restaurant#docker-compose) with a fresh volume. Match the Compose version to the package's exact TypeSer dependency. The previous pair is `typeser/demo:2.0.14` with `@typeser/restaurant@0.0.3`.

To test before publication, choose the method that matches the project.

- **Editable copy from local archives:** install the local `create-typeser` archive and pass `--platform <typeser.tgz>`, `--template-archive <restaurant.tgz>` and optionally `--clean` (see [Try the unpublished packages](https://github.com/tspoh/TypeSer/blob/main/packages/create-typeser/README.md#try-the-unpublished-packages)).
- **Installed read-only example:** pass `--with=@typeser/restaurant@0.0.4`, which fetches that version from the configured npm registry (before public release, serve it from an isolated test registry).

The wizard's `new` mode provisions a local database and publishes the configured schemas:

- In `explore` (`--with`), the blank editable app and the installed read-only Restaurant package use separate schemas; open the printed Restaurant URL.
- In `cafe` (`--template`), the learning initializer loads The Quay sample data; after setup, run `npm run verify -- --stage dataset,server` to confirm the control figures.
- In `shop` (`--template ... --clean`), setup creates DBA1 (`1@localhost`) and starter reference records without The Quay or demo accounts; start with the first DBA1 sign-in and do not run the learning dataset verification.

In an existing project, inspect `typeser-apps.json` and `package.json` first. A packaged configuration installed via `--with` is read-only in the Configurator. To adapt Restaurant directly, create an editable copy with `--template` (or fork and [register writable sources](https://github.com/tspoh/TypeSer/blob/main/docs/source-authoring.md#keep-a-configuration-portable)). Keep the MIT notice with copied code. Leave `node_modules/` and generated `sites/` untouched.

Trace the example through [the model](https://github.com/tspoh/TypeSer-restaurant/blob/v0.0.2/md.tsx#L2475-L2535), [posting](https://github.com/tspoh/TypeSer-restaurant/blob/v0.0.2/triggers/rest_post-on_write.sql#L789-L806) and [report calculations](https://github.com/tspoh/TypeSer-restaurant/blob/v0.0.2/triggers/rest_report-custom_trigger.sql#L25-L49).

For the platform workflow, use the `typeser-erp` skill if available. See [TypeSer registers](https://github.com/tspoh/TypeSer/blob/main/docs/registers-and-queries.md) for movement ownership and [TypeSer authoring](https://github.com/tspoh/TypeSer/blob/main/docs/source-authoring.md#run-from-node) for model changes. Check the target application with its own typecheck and the selected example. A successful typecheck alone cannot verify a stock balance.
