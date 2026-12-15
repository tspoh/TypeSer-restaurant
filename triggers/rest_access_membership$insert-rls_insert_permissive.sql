--<<MD
-- Trigger type: rls_insert_permissive
DROP POLICY IF EXISTS a_rls_176 ON rest_access_membership;
CREATE POLICY a_rls_176
ON rest_access_membership
AS PERMISSIVE
FOR INSERT
TO r1_runtime
--MD>>
WITH CHECK ((SELECT rest_admin()));
