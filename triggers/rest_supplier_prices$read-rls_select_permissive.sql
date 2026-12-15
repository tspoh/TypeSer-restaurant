--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_97 ON rest_supplier_prices;
CREATE POLICY a_rls_97
ON rest_supplier_prices
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
