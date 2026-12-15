--<<MD
-- Trigger type: rls_delete_permissive
DROP POLICY IF EXISTS a_rls_178 ON rest_access_membership;
CREATE POLICY a_rls_178
ON rest_access_membership
AS PERMISSIVE
FOR DELETE
TO r1_runtime
--MD>>
USING ((SELECT rest_admin()));
