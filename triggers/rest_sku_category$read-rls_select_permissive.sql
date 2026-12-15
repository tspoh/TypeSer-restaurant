--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_88 ON rest_sku_category;
CREATE POLICY a_rls_88
ON rest_sku_category
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
