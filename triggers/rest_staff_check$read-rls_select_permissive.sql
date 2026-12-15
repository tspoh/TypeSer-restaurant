--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_93 ON rest_staff_check;
CREATE POLICY a_rls_93
ON rest_staff_check
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
