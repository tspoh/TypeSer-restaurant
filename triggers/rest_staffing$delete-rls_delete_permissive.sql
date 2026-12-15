--<<MD
-- Trigger type: rls_delete_permissive
DROP POLICY IF EXISTS a_rls_171 ON rest_staffing;
CREATE POLICY a_rls_171
ON rest_staffing
AS PERMISSIVE
FOR DELETE
TO r1_runtime
--MD>>
USING (enterprise$=ANY((SELECT rest_enterprises(a_current_user_ref(),true))::uuid[]));
