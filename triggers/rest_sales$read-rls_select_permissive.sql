--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_79 ON rest_sales;
CREATE POLICY a_rls_79
ON rest_sales
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_customer_return d WHERE d.ref$=rest_sales.recorder$ AND rest_sales.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_sale d WHERE d.ref$=rest_sales.recorder$ AND rest_sales.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_shift d WHERE d.ref$=rest_sales.recorder$ AND rest_sales.enterprise$=d.enterprise$)
);
