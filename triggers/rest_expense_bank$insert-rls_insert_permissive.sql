--<<MD
-- Trigger type: rls_insert_permissive
DROP POLICY IF EXISTS a_rls_148 ON rest_expense_bank;
CREATE POLICY a_rls_148
ON rest_expense_bank
AS PERMISSIVE
FOR INSERT
TO r1_runtime
--MD>>
WITH CHECK ((SELECT rest_editor(a_current_user_ref())));
