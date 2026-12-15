--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_173 ON rest_access_group;
CREATE POLICY a_rls_173
ON rest_access_group
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>
USING ((SELECT rest_admin()));
