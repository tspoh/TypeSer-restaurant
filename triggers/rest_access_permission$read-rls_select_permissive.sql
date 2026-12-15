--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_174 ON rest_access_permission;
CREATE POLICY a_rls_174
ON rest_access_permission
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>
USING ((SELECT rest_admin()));
