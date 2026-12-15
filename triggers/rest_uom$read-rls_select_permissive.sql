--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_105 ON rest_uom;
CREATE POLICY a_rls_105
ON rest_uom
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
