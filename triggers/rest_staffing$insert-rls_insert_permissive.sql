--<<MD
-- Trigger type: rls_insert_permissive
DROP POLICY IF EXISTS a_rls_169 ON rest_staffing;
CREATE POLICY a_rls_169
ON rest_staffing
AS PERMISSIVE
FOR INSERT
TO r1_runtime
--MD>>
WITH CHECK (enterprise$=ANY((SELECT rest_enterprises(a_current_user_ref(),true))::uuid[]));
