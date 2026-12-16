# TypeSer Restaurant

An MIT-licensed restaurant ERP template for [TypeSer](https://github.com/tspoh/TypeSer), built with TypeScript and PostgreSQL.

[Try the pilot](https://restaurant.typeser.com/home) · [Run locally](#run-locally) · [Explore the sample data](setup/README.md) · [npm](https://www.npmjs.com/package/@typeser/restaurant)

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

## Run locally

Both options install the [published Restaurant package](https://www.npmjs.com/package/@typeser/restaurant). The pilot and this checkout can include changes made after the latest npm release, including new screens and sample transactions.

### Docker Compose

Use Docker with Linux containers and a fresh Compose project. In a POSIX shell, run

```sh
TYPESER_DEMO_PACKAGE='@typeser/restaurant@latest' docker compose -p typeser-restaurant -f oci://docker.io/typeser/demo:latest up -d --wait
```

In PowerShell, run

```powershell
$env:TYPESER_DEMO_PACKAGE = '@typeser/restaurant@latest'
docker compose -p typeser-restaurant -f oci://docker.io/typeser/demo:latest up -d --wait
Remove-Item Env:TYPESER_DEMO_PACKAGE
```

Open [Restaurant](http://localhost:19571/?token=1) as the local development administrator. Keep the development ports private. The first start selects the package and initializes PostgreSQL. To try another package or version, follow the [Docker guide](https://github.com/tspoh/TypeSer/blob/main/docs/docker-dev.md#choose-a-configuration).

### npm

With Node.js 24 or later, run the [TypeSer initializer](https://github.com/tspoh/TypeSer/tree/main/packages/create-typeser). In Windows PowerShell, use `npm.cmd` for the first command.

```sh
npm create typeser my-app -- --with=@typeser/restaurant@latest
cd my-app
npm run dev
```

Choose **new** for a project-managed database and open the Restaurant URL printed by the launcher. The wizard gives your own app and Restaurant separate schemas.

## Use the template

Pick one report you know well. Reproduce a few transactions in the original app, including a correction or return. Build that slice in your own project and compare the document totals, stock movements and remaining balances.

| What to follow | Where to look |
| --- | --- |
| Products, recipes, documents and registers | [TypeScript model](md.tsx) |
| How a recipe becomes an ingredient list | [Recipe expansion](shared-ui/basis.ts) |
| How a posted document changes stock and sales | [Posting procedure](triggers/rest_post-on_write.sql) |
| How Home and the sales report use those movements | [Home](forms/rest_home.tsx), [report SQL](triggers/rest_report-custom_trigger.sql), [sales report](forms/rest_sales_profit.tsx) |
| How branches and roles limit access | [Access rules](triggers/rest_access-on_configuration_pre_policies.sql) |
| How to reproduce the example transactions | [Sample data plan](setup/plan.ts) |

The installed configuration is read-only in the Configurator. To change the model, work in your editable application or fork these sources and register them in a [TypeSer workspace](https://github.com/tspoh/TypeSer/blob/main/docs/source-authoring.md#keep-a-configuration-portable). Edit the original forms under `forms/`. TypeSer generates the site-specific copies under `sites/`.

## License

[MIT](LICENSE). You can adapt the template for your own business or a client, including in a commercial product. Keep the copyright and permission notice with copies or substantial portions of the code.
