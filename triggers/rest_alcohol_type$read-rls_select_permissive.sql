--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_7 ON rest_alcohol_type;
CREATE POLICY a_rls_7
ON rest_alcohol_type
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
