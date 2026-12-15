--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_75 ON rest_receipt;
CREATE POLICY a_rls_75
ON rest_receipt
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (enterprise$=ANY((SELECT rest_enterprises(a_current_user_ref(),false))::uuid[]));
