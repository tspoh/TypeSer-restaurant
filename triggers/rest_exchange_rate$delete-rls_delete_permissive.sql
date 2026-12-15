--<<MD
-- Trigger type: rls_delete_permissive
DROP POLICY IF EXISTS a_rls_144 ON rest_exchange_rate;
CREATE POLICY a_rls_144
ON rest_exchange_rate
AS PERMISSIVE
FOR DELETE
TO r1_runtime
--MD>>
USING ((SELECT rest_editor(a_current_user_ref())));
