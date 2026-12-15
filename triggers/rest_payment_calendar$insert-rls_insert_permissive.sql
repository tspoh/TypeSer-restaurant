--<<MD
-- Trigger type: rls_insert_permissive
DROP POLICY IF EXISTS a_rls_160 ON rest_payment_calendar;
CREATE POLICY a_rls_160
ON rest_payment_calendar
AS PERMISSIVE
FOR INSERT
TO r1_runtime
--MD>>
WITH CHECK (enterprise$=ANY((SELECT rest_enterprises(a_current_user_ref(),true))::uuid[]));
