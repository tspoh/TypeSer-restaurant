--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_104 ON rest_unit;
CREATE POLICY a_rls_104
ON rest_unit
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
