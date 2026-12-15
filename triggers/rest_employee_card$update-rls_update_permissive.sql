--<<MD
-- Trigger type: rls_update_permissive
DROP POLICY IF EXISTS a_rls_137 ON rest_employee_card;
CREATE POLICY a_rls_137
ON rest_employee_card
AS PERMISSIVE
FOR UPDATE
TO r1_runtime
--MD>>
USING (enterprise$=ANY((SELECT rest_enterprises(a_current_user_ref(),true))::uuid[]))
WITH CHECK (enterprise$=ANY((SELECT rest_enterprises(a_current_user_ref(),true))::uuid[]));
