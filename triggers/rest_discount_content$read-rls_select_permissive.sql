--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_28 ON rest_discount_content;
CREATE POLICY a_rls_28
ON rest_discount_content
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
