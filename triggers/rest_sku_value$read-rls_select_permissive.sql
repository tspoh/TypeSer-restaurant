--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_113 ON rest_sku_value;
CREATE POLICY a_rls_113
ON rest_sku_value
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
