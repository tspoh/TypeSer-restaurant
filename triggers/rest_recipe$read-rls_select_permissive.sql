--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_76 ON rest_recipe;
CREATE POLICY a_rls_76
ON rest_recipe
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
