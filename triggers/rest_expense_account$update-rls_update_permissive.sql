--<<MD
-- Trigger type: rls_update_permissive
DROP POLICY IF EXISTS a_rls_146 ON rest_expense_account;
CREATE POLICY a_rls_146
ON rest_expense_account
AS PERMISSIVE
FOR UPDATE
TO r1_runtime
--MD>>
USING ((SELECT rest_editor(a_current_user_ref())))
WITH CHECK ((SELECT rest_editor(a_current_user_ref())));
