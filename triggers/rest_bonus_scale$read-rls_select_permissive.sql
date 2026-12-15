--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_13 ON rest_bonus_scale;
CREATE POLICY a_rls_13
ON rest_bonus_scale
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
