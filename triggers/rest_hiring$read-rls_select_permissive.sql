--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_43 ON rest_hiring;
CREATE POLICY a_rls_43
ON rest_hiring
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (enterprise$=ANY((SELECT rest_enterprises(a_current_user_ref(),false))::uuid[]));
