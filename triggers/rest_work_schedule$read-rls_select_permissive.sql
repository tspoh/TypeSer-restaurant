--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_110 ON rest_work_schedule;
CREATE POLICY a_rls_110
ON rest_work_schedule
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
