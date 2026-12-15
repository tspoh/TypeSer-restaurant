--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_66 ON rest_payment_type;
CREATE POLICY a_rls_66
ON rest_payment_type
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (true);
