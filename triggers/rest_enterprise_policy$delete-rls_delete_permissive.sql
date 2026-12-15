--<<MD
-- Trigger type: rls_delete_permissive
DROP POLICY IF EXISTS a_rls_141 ON rest_enterprise_policy;
CREATE POLICY a_rls_141
ON rest_enterprise_policy
AS PERMISSIVE
FOR DELETE
TO r1_runtime
--MD>>
USING ((SELECT rest_editor(a_current_user_ref())));
