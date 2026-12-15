--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_46 ON rest_inspection;
CREATE POLICY a_rls_46
ON rest_inspection
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (enterprise$=ANY((SELECT rest_enterprises(a_current_user_ref(),false))::uuid[]));
