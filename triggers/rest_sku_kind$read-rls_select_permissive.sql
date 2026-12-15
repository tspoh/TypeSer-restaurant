--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_89 ON rest_sku_kind;
CREATE POLICY a_rls_89
ON rest_sku_kind
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
