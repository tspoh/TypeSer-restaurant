--<<MD
-- Trigger type: rls_delete_permissive
DROP POLICY IF EXISTS a_rls_153 ON rest_import_log;
CREATE POLICY a_rls_153
ON rest_import_log
AS PERMISSIVE
FOR DELETE
TO r1_runtime
--MD>>
USING (false);
