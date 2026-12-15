--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_77 ON rest_report_content;
CREATE POLICY a_rls_77
ON rest_report_content
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

-- Stored exports have no verifiable enterprise or user scope.
USING (false);
