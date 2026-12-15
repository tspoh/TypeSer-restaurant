--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_5 ON rest_alcohol_license;
CREATE POLICY a_rls_5
ON rest_alcohol_license
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
