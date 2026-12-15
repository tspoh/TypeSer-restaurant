--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_175 ON rest_access_membership;
CREATE POLICY a_rls_175
ON rest_access_membership
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>
USING ((SELECT rest_admin()));
