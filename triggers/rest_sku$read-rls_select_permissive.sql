--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_87 ON rest_sku;
CREATE POLICY a_rls_87
ON rest_sku
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
