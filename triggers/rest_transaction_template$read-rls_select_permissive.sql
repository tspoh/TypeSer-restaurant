--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_102 ON rest_transaction_template;
CREATE POLICY a_rls_102
ON rest_transaction_template
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
