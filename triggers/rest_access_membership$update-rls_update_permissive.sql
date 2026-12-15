--<<MD
-- Trigger type: rls_update_permissive
DROP POLICY IF EXISTS a_rls_177 ON rest_access_membership;
CREATE POLICY a_rls_177
ON rest_access_membership
AS PERMISSIVE
FOR UPDATE
TO r1_runtime
--MD>>
USING ((SELECT rest_admin()))
WITH CHECK ((SELECT rest_admin()));
