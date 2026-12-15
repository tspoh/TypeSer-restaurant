--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_109 ON rest_work_hours;
CREATE POLICY a_rls_109
ON rest_work_hours
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_timesheet d WHERE d.ref$=rest_work_hours.recorder$ AND rest_work_hours.enterprise$=d.enterprise$)
);
