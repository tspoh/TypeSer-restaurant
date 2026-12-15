--<<MD
-- Trigger type: rls_delete_permissive
DROP POLICY IF EXISTS a_rls_156 ON rest_mobile_report;
CREATE POLICY a_rls_156
ON rest_mobile_report
AS PERMISSIVE
FOR DELETE
TO r1_runtime
--MD>>
USING (false);
