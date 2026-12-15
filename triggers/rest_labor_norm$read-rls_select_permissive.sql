--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_49 ON rest_labor_norm;
CREATE POLICY a_rls_49
ON rest_labor_norm
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_timesheet d WHERE d.ref$=rest_labor_norm.recorder$ AND rest_labor_norm.enterprise$=d.enterprise$)
);
