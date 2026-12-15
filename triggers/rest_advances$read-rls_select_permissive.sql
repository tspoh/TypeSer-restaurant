--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_4 ON rest_advances;
CREATE POLICY a_rls_4
ON rest_advances
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_cash_in d WHERE d.ref$=rest_advances.recorder$ AND rest_advances.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_cash_out d WHERE d.ref$=rest_advances.recorder$ AND rest_advances.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_expense_report d WHERE d.ref$=rest_advances.recorder$ AND rest_advances.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_opening d WHERE d.ref$=rest_advances.recorder$ AND rest_advances.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_shift d WHERE d.ref$=rest_advances.recorder$ AND rest_advances.enterprise$=d.enterprise$)
);
