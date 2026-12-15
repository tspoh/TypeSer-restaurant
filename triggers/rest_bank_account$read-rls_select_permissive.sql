--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_10 ON rest_bank_account;
CREATE POLICY a_rls_10
ON rest_bank_account
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
