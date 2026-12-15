--<<MD
-- Trigger type: rls_update_permissive
DROP POLICY IF EXISTS a_rls_155 ON rest_mobile_report;
CREATE POLICY a_rls_155
ON rest_mobile_report
AS PERMISSIVE
FOR UPDATE
TO r1_runtime
--MD>>
USING (false)
WITH CHECK (false);
