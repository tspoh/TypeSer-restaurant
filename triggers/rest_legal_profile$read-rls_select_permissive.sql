--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_50 ON rest_legal_profile;
CREATE POLICY a_rls_50
ON rest_legal_profile
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
