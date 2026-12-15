--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_82 ON rest_series_cost;
CREATE POLICY a_rls_82
ON rest_series_cost
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_customer_return d WHERE d.ref$=rest_series_cost.recorder$ AND rest_series_cost.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_disassembly d WHERE d.ref$=rest_series_cost.recorder$ AND rest_series_cost.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_inventory d WHERE d.ref$=rest_series_cost.recorder$ AND rest_series_cost.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_opening d WHERE d.ref$=rest_series_cost.recorder$ AND rest_series_cost.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_output d WHERE d.ref$=rest_series_cost.recorder$ AND rest_series_cost.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_preparation d WHERE d.ref$=rest_series_cost.recorder$ AND rest_series_cost.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_receipt d WHERE d.ref$=rest_series_cost.recorder$ AND rest_series_cost.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_sale d WHERE d.ref$=rest_series_cost.recorder$ AND rest_series_cost.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_shift d WHERE d.ref$=rest_series_cost.recorder$ AND rest_series_cost.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_supplier_return d WHERE d.ref$=rest_series_cost.recorder$ AND rest_series_cost.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_surplus d WHERE d.ref$=rest_series_cost.recorder$ AND rest_series_cost.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_transfer d WHERE d.ref$=rest_series_cost.recorder$ AND rest_series_cost.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_write_off d WHERE d.ref$=rest_series_cost.recorder$ AND rest_series_cost.enterprise$=d.enterprise$)
);
