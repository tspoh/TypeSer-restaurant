--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_41 ON rest_external_system;
CREATE POLICY a_rls_41
ON rest_external_system
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
