--<<MD
-- Trigger type: rls_insert_permissive
DROP POLICY IF EXISTS a_rls_142 ON rest_exchange_rate;
CREATE POLICY a_rls_142
ON rest_exchange_rate
AS PERMISSIVE
FOR INSERT
TO r1_runtime
--MD>>
WITH CHECK ((SELECT rest_editor(a_current_user_ref())));
