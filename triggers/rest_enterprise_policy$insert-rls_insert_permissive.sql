--<<MD
-- Trigger type: rls_insert_permissive
DROP POLICY IF EXISTS a_rls_139 ON rest_enterprise_policy;
CREATE POLICY a_rls_139
ON rest_enterprise_policy
AS PERMISSIVE
FOR INSERT
TO r1_runtime
--MD>>
WITH CHECK ((SELECT rest_editor(a_current_user_ref())));
