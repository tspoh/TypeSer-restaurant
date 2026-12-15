--<<MD
-- Trigger type: rls_update_permissive
DROP POLICY IF EXISTS a_rls_125 ON rest_alcohol_license;
CREATE POLICY a_rls_125
ON rest_alcohol_license
AS PERMISSIVE
FOR UPDATE
TO r1_runtime
--MD>>
USING ((SELECT rest_editor(a_current_user_ref())))
WITH CHECK ((SELECT rest_editor(a_current_user_ref())));
