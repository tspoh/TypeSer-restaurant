--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_58 ON rest_organization_policy;
CREATE POLICY a_rls_58
ON rest_organization_policy
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
