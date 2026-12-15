--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_100 ON rest_till;
CREATE POLICY a_rls_100
ON rest_till
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
