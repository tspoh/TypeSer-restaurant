--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_54 ON rest_offset;
CREATE POLICY a_rls_54
ON rest_offset
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (enterprise$=ANY((SELECT rest_enterprises(a_current_user_ref(),false))::uuid[]));
