--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_53 ON rest_mobile_report;
CREATE POLICY a_rls_53
ON rest_mobile_report
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

-- Stored exports have no verifiable enterprise or user scope.
USING (false);
