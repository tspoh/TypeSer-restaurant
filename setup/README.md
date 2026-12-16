# The Quay · Coffee & Kitchen

A new DEV or QA schema loads a single December 2026 scenario on its first publication. Subsequent publications preserve the existing data, including a deliberately cleared schema.

Open **Administration → Files and lists → Demo data** as the demo administrator. **Fill demo data** loads the whole scenario in one transaction. Repeating the command leaves the installed set intact. **Clear demo data** asks for confirmation, reverses posted documents and removes the installed records, files and related movements. The administrator group and application defaults remain.

Clearing stops if an installed record changed or another record refers to it. Resolve the dependency before clearing. The commands also refuse to merge a previous edition of the demo or overwrite a conflicting identifier. The beer delivery uses alcohol tracking by item. Installation saves the two previous tracking options and clearing restores them.

## Explore December 2026

* Start with the two Colombian green coffee lots bought at different prices. Only the first lot goes into the 8.5 kg roast. The other 10 kg remain in stock at $119.
* Follow breakfast boxes from kitchen preparation to a delivery and the return of one box. Compare that order with the mushroom risotto lunch and the bar shifts selling flat whites and hot cocoa.
* Check the sales, payment, payroll and recipe reports for December. The two counter shifts total $47.75. Net sales including the wholesale orders are $205.25.
* Review the holiday booking and draft production orders for squash soup and lemon chicken. The menu includes 15 recipe cards, with five drafts for menu development.

The scenario contains 58 documents across 30 types. Of these, 48 are posted. Prices, organizations and identities are illustrative. Products include stock with no series, quantity tracking, and quantity plus cost tracking.

## Maintaining the sample

[plan.ts](plan.ts) contains the catalog entries, recipe sources, quantities, costing assumptions and document sequence. The server uses the serialized array between the `$quay$` delimiters in [the demo trigger](../triggers/rest_load-custom_trigger.sql). Generate that array from the initialized configuration model with `demoPlan(model).map(row => wire(model, row))`. The browser supplies only the requested action.

When changing the dataset, run the first publication, clear and refill against a fresh PostgreSQL instance. Check coverage of all tables, active movements, stock balances, attachment content, report totals and protection against edits or external references. The serialized data identifies the installed edition, so use a fresh schema to evaluate a changed edition.
