--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_107 ON rest_venue;
CREATE POLICY a_rls_107
ON rest_venue
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
