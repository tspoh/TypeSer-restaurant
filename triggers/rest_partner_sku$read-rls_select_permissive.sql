--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_63 ON rest_partner_sku;
CREATE POLICY a_rls_63
ON rest_partner_sku
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
