--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_69 ON rest_person;
CREATE POLICY a_rls_69
ON rest_person
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
