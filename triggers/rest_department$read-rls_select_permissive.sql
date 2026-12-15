--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_25 ON rest_department;
CREATE POLICY a_rls_25
ON rest_department
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
