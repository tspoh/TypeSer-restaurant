--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_36 ON rest_exchange_rate;
CREATE POLICY a_rls_36
ON rest_exchange_rate
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
