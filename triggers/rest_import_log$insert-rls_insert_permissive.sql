--<<MD
-- Trigger type: rls_insert_permissive
DROP POLICY IF EXISTS a_rls_151 ON rest_import_log;
CREATE POLICY a_rls_151
ON rest_import_log
AS PERMISSIVE
FOR INSERT
TO r1_runtime
--MD>>
WITH CHECK (false);
