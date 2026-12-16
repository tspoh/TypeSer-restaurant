# The Quay · Coffee & Kitchen

The first publication of this template installs The Quay and its three preview accounts together in every environment. The December 2026 scenario and role assignments are the same on any domain. Subsequent publications preserve existing data, including a deliberately cleared schema.

For local maintenance, open **Administration → Files and lists → Demo data** as the demo administrator. **Fill demo data** loads the whole scenario in one transaction. Repeating the command leaves the installed set intact. **Clear demo data** asks for confirmation, reverses posted documents and removes the installed records, files, movements and preview groups. The administrator group, application defaults and three preview accounts remain. Filling the sample again restores the groups and their assignments.

Clearing stops if an installed record changed or another record refers to it. Resolve the dependency before clearing. The commands also refuse to merge a previous edition of the demo or overwrite a conflicting identifier. The beer delivery uses alcohol tracking by item. Installation saves the two previous tracking options and clearing restores them.

## Explore December 2026

* Start with the two Colombian green coffee lots bought at different prices. Only the first lot goes into the 8.5 kg roast. The other 10 kg remain in stock at $119.
* In **Sales and gross profit**, expand **Espresso bar**, select **Flat white** and open the **Production** document. The bar makes drinks to order. **Recalculate ingredients** for six cups uses 108 g of coffee, 900 g of milk and 0.324 kg of water. Try twelve cups to double the ingredients, then discard the edit.
* The kitchen prepares dishes in batches. Each sale has an **Output** that takes finished portions from stock. The inn returns one of eight breakfast boxes before the kitchen records the issue, so only seven count toward the cost of sales. After the end-of-service write-off, one breakfast box and no risotto remain.
* Check the sales, payment, payroll and recipe reports for December. The two counter shifts total $47.75. Including the wholesale orders, net sales are $205.25, cost of sales is $24.81 and gross profit is $180.44.
* Review the holiday booking and draft production orders for squash soup and lemon chicken. The menu includes 15 recipe cards, with five drafts for menu development.

The scenario contains 61 documents across 30 types. Of these, 50 are posted. Prices, organizations and identities are illustrative. Products include stock with no series, quantity tracking, and quantity plus cost tracking.

## Try another role

On the public demo site, use **Home** to switch roles. Open **Receipt** to compare Coffee & Kitchen (E1) with Market kiosk (E2). Both branches share a legal entity. The kiosk has a draft for 100 cups from Harbor Paper Supply. Public edits are never saved.

| Role | Enterprise documents | Shared reference data |
| --- | --- | --- |
| Guest | Preview edits in both branches | Preview edits |
| Reader E1 | View Coffee & Kitchen only | View |
| Writer E2 | View Coffee & Kitchen and preview edits at Market kiosk | View |
| Reference editor | No access | Preview edits |

## Maintaining the sample

[plan.ts](plan.ts) contains the catalog entries, recipe sources, quantities, costing assumptions and document sequence. The server uses the serialized array between the `$quay$` delimiters in [the demo trigger](../triggers/rest_load-custom_trigger.sql). Generate that array from the initialized configuration model with `demoPlan(model).map(row => wire(model, row))`. The browser supplies only the requested action.

When changing the dataset, run the first publication, clear and refill against a fresh PostgreSQL instance. Check coverage of all tables, active movements, stock balances, attachment content, report totals and protection against edits or external references. The serialized data identifies the installed edition, so use a fresh schema to evaluate a changed edition.
