--<<MD
-- Trigger type: rls_delete_permissive
DROP POLICY IF EXISTS a_rls_123 ON rest_advance_bank;
CREATE POLICY a_rls_123
ON rest_advance_bank
AS PERMISSIVE
FOR DELETE
TO r1_runtime
--MD>>
USING ((SELECT rest_editor(a_current_user_ref())));
