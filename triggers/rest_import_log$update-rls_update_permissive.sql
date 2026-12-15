--<<MD
-- Trigger type: rls_update_permissive
DROP POLICY IF EXISTS a_rls_152 ON rest_import_log;
CREATE POLICY a_rls_152
ON rest_import_log
AS PERMISSIVE
FOR UPDATE
TO r1_runtime
--MD>>
USING (false)
WITH CHECK (false);
