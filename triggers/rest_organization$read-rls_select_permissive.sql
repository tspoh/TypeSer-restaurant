--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_56 ON rest_organization;
CREATE POLICY a_rls_56
ON rest_organization
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
