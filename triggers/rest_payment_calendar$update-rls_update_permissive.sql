--<<MD
-- Trigger type: rls_update_permissive
DROP POLICY IF EXISTS a_rls_161 ON rest_payment_calendar;
CREATE POLICY a_rls_161
ON rest_payment_calendar
AS PERMISSIVE
FOR UPDATE
TO r1_runtime
--MD>>
USING (enterprise$=ANY((SELECT rest_enterprises(a_current_user_ref(),true))::uuid[]))
WITH CHECK (enterprise$=ANY((SELECT rest_enterprises(a_current_user_ref(),true))::uuid[]));
