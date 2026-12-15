--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_27 ON rest_discount;
CREATE POLICY a_rls_27
ON rest_discount
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
