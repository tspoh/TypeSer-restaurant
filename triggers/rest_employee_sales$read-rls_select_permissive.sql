--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_33 ON rest_employee_sales;
CREATE POLICY a_rls_33
ON rest_employee_sales
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_sale d WHERE d.ref$=rest_employee_sales.recorder$ AND rest_employee_sales.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_shift d WHERE d.ref$=rest_employee_sales.recorder$ AND rest_employee_sales.enterprise$=d.enterprise$)
);
