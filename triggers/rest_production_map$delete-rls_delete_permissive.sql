--<<MD
-- Trigger type: rls_delete_permissive
DROP POLICY IF EXISTS a_rls_165 ON rest_production_map;
CREATE POLICY a_rls_165
ON rest_production_map
AS PERMISSIVE
FOR DELETE
TO r1_runtime
--MD>>
USING ((SELECT rest_editor(a_current_user_ref())));
