--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_3 ON rest_advance_bank;
CREATE POLICY a_rls_3
ON rest_advance_bank
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
