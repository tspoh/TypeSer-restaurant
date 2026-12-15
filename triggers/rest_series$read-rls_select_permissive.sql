--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_81 ON rest_series;
CREATE POLICY a_rls_81
ON rest_series
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
