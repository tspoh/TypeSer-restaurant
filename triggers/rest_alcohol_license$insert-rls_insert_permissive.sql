--<<MD
-- Trigger type: rls_insert_permissive
DROP POLICY IF EXISTS a_rls_124 ON rest_alcohol_license;
CREATE POLICY a_rls_124
ON rest_alcohol_license
AS PERMISSIVE
FOR INSERT
TO r1_runtime
--MD>>
WITH CHECK ((SELECT rest_editor(a_current_user_ref())));
