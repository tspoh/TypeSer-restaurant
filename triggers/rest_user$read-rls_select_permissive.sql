--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_106 ON rest_user;
CREATE POLICY a_rls_106
ON rest_user
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
