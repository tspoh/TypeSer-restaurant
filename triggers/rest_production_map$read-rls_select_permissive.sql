--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_73 ON rest_production_map;
CREATE POLICY a_rls_73
ON rest_production_map
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
