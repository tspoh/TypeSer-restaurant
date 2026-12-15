--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_2 ON rest_active_recipe;
CREATE POLICY a_rls_2
ON rest_active_recipe
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_recipe d WHERE d.ref$=rest_active_recipe.recorder$)
);
