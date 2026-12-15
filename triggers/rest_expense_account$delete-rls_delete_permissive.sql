--<<MD
-- Trigger type: rls_delete_permissive
DROP POLICY IF EXISTS a_rls_147 ON rest_expense_account;
CREATE POLICY a_rls_147
ON rest_expense_account
AS PERMISSIVE
FOR DELETE
TO r1_runtime
--MD>>
USING ((SELECT rest_editor(a_current_user_ref())));
