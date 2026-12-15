--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_68 ON rest_payroll_balance;
CREATE POLICY a_rls_68
ON rest_payroll_balance
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_cash_out d WHERE d.ref$=rest_payroll_balance.recorder$ AND rest_payroll_balance.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_expense_report d WHERE d.ref$=rest_payroll_balance.recorder$ AND rest_payroll_balance.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_opening d WHERE d.ref$=rest_payroll_balance.recorder$ AND rest_payroll_balance.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_payroll d WHERE d.ref$=rest_payroll_balance.recorder$ AND rest_payroll_balance.enterprise$=d.enterprise$)
    OR EXISTS(SELECT FROM rest_write_off d WHERE d.ref$=rest_payroll_balance.recorder$ AND rest_payroll_balance.enterprise$=d.enterprise$)
);
