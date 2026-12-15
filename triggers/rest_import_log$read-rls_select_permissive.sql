--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_44 ON rest_import_log;
CREATE POLICY a_rls_44
ON rest_import_log
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
