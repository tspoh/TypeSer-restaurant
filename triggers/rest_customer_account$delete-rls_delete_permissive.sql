--<<MD
-- Trigger type: rls_delete_permissive
DROP POLICY IF EXISTS a_rls_132 ON rest_customer_account;
CREATE POLICY a_rls_132
ON rest_customer_account
AS PERMISSIVE
FOR DELETE
TO r1_runtime
--MD>>
USING ((SELECT rest_editor(a_current_user_ref())));
