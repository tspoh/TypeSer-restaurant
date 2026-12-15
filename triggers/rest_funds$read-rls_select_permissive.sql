--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_42 ON rest_funds;
CREATE POLICY a_rls_42
ON rest_funds
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_cash_in d WHERE d.ref$=rest_funds.recorder$ AND rest_funds.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_cash_out d WHERE d.ref$=rest_funds.recorder$ AND rest_funds.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_opening d WHERE d.ref$=rest_funds.recorder$ AND rest_funds.enterprise$=d.enterprise$)
);
