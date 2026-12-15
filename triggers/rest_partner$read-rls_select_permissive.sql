--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_60 ON rest_partner;
CREATE POLICY a_rls_60
ON rest_partner
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
