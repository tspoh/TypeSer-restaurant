--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_51 ON rest_menu;
CREATE POLICY a_rls_51
ON rest_menu
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
