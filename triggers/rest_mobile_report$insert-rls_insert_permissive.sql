--<<MD
-- Trigger type: rls_insert_permissive
DROP POLICY IF EXISTS a_rls_154 ON rest_mobile_report;
CREATE POLICY a_rls_154
ON rest_mobile_report
AS PERMISSIVE
FOR INSERT
TO r1_runtime
--MD>>
WITH CHECK (false);
