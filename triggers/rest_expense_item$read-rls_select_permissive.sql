--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_39 ON rest_expense_item;
CREATE POLICY a_rls_39
ON rest_expense_item
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
