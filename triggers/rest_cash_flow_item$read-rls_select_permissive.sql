--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_14 ON rest_cash_flow_item;
CREATE POLICY a_rls_14
ON rest_cash_flow_item
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
