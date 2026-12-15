--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_108 ON rest_warehouse;
CREATE POLICY a_rls_108
ON rest_warehouse
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
