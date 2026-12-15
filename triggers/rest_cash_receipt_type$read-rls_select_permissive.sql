--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_18 ON rest_cash_receipt_type;
CREATE POLICY a_rls_18
ON rest_cash_receipt_type
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
