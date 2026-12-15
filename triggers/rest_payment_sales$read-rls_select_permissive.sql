--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_65 ON rest_payment_sales;
CREATE POLICY a_rls_65
ON rest_payment_sales
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_shift d WHERE d.ref$=rest_payment_sales.recorder$ AND rest_payment_sales.enterprise$=d.enterprise$)
);
