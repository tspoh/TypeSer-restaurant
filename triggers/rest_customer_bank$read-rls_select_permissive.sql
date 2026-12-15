--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_23 ON rest_customer_bank;
CREATE POLICY a_rls_23
ON rest_customer_bank
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
