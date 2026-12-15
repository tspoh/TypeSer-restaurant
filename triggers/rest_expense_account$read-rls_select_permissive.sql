--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_37 ON rest_expense_account;
CREATE POLICY a_rls_37
ON rest_expense_account
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
