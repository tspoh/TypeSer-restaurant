--<<MD
-- Trigger type: rls_delete_permissive
DROP POLICY IF EXISTS a_rls_182 ON rest_access_grant;
CREATE POLICY a_rls_182
ON rest_access_grant
AS PERMISSIVE
FOR DELETE
TO r1_runtime
--MD>>
USING ((SELECT rest_admin()));
