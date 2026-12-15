--<<MD
-- Trigger type: rls_update_permissive
DROP POLICY IF EXISTS a_rls_122 ON rest_advance_bank;
CREATE POLICY a_rls_122
ON rest_advance_bank
AS PERMISSIVE
FOR UPDATE
TO r1_runtime
--MD>>
USING ((SELECT rest_editor(a_current_user_ref())))
WITH CHECK ((SELECT rest_editor(a_current_user_ref())));
