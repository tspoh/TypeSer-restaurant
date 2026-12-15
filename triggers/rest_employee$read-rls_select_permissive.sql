--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_31 ON rest_employee;
CREATE POLICY a_rls_31
ON rest_employee
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_dismissal d WHERE d.ref$=rest_employee.recorder$ AND rest_employee.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_hiring d WHERE d.ref$=rest_employee.recorder$ AND rest_employee.enterprise$=d.enterprise$)
);
