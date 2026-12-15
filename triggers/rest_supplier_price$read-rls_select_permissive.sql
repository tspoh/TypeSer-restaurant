--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_96 ON rest_supplier_price;
CREATE POLICY a_rls_96
ON rest_supplier_price
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_supplier_prices d WHERE d.ref$=rest_supplier_price.recorder$)
);
