--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_80 ON rest_sales_cost;
CREATE POLICY a_rls_80
ON rest_sales_cost
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_output d WHERE d.ref$=rest_sales_cost.recorder$ AND rest_sales_cost.enterprise$=d.enterprise$)
);
