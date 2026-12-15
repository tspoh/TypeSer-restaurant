--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_34 ON rest_enterprise;
CREATE POLICY a_rls_34
ON rest_enterprise
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
