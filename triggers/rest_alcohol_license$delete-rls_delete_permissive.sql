--<<MD
-- Trigger type: rls_delete_permissive
DROP POLICY IF EXISTS a_rls_126 ON rest_alcohol_license;
CREATE POLICY a_rls_126
ON rest_alcohol_license
AS PERMISSIVE
FOR DELETE
TO r1_runtime
--MD>>
USING ((SELECT rest_editor(a_current_user_ref())));
