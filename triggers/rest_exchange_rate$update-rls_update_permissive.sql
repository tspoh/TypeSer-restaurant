--<<MD
-- Trigger type: rls_update_permissive
DROP POLICY IF EXISTS a_rls_143 ON rest_exchange_rate;
CREATE POLICY a_rls_143
ON rest_exchange_rate
AS PERMISSIVE
FOR UPDATE
TO r1_runtime
--MD>>
USING ((SELECT rest_editor(a_current_user_ref())))
WITH CHECK ((SELECT rest_editor(a_current_user_ref())));
