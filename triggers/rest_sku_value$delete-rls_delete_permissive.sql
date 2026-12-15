--<<MD
-- Trigger type: rls_delete_permissive
DROP POLICY IF EXISTS a_rls_168 ON rest_sku_value;
CREATE POLICY a_rls_168
ON rest_sku_value
AS PERMISSIVE
FOR DELETE
TO r1_runtime
--MD>>
USING ((SELECT rest_editor(a_current_user_ref())));
