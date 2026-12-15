--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_179 ON rest_access_grant;
CREATE POLICY a_rls_179
ON rest_access_grant
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>
USING ((SELECT rest_admin()));
