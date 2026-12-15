--<<MD
-- Trigger type: rls_insert_permissive
DROP POLICY IF EXISTS a_rls_180 ON rest_access_grant;
CREATE POLICY a_rls_180
ON rest_access_grant
AS PERMISSIVE
FOR INSERT
TO r1_runtime
--MD>>
WITH CHECK ((SELECT rest_admin()));
