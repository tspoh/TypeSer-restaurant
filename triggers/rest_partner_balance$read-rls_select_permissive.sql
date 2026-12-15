--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_61 ON rest_partner_balance;
CREATE POLICY a_rls_61
ON rest_partner_balance
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_cash_in d WHERE d.ref$=rest_partner_balance.recorder$ AND rest_partner_balance.enterprise$=d.enterprise$ AND rest_partner_balance.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_cash_out d WHERE d.ref$=rest_partner_balance.recorder$ AND rest_partner_balance.enterprise$=d.enterprise$ AND rest_partner_balance.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_customer_return d WHERE d.ref$=rest_partner_balance.recorder$ AND rest_partner_balance.enterprise$=d.enterprise$ AND rest_partner_balance.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_dividends d WHERE d.ref$=rest_partner_balance.recorder$ AND rest_partner_balance.enterprise$=d.enterprise$ AND rest_partner_balance.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_expense_report d WHERE d.ref$=rest_partner_balance.recorder$ AND rest_partner_balance.enterprise$=d.enterprise$ AND rest_partner_balance.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_offset d WHERE d.ref$=rest_partner_balance.recorder$ AND rest_partner_balance.enterprise$=d.enterprise$ AND rest_partner_balance.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_opening d WHERE d.ref$=rest_partner_balance.recorder$ AND rest_partner_balance.enterprise$=d.enterprise$ AND rest_partner_balance.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_payroll d WHERE d.ref$=rest_partner_balance.recorder$ AND rest_partner_balance.enterprise$=d.enterprise$ AND rest_partner_balance.organization$<='00000000-0000-0000-0000-00000000ffff'::uuid)
    OR EXISTS(SELECT FROM rest_receipt d WHERE d.ref$=rest_partner_balance.recorder$ AND rest_partner_balance.enterprise$=d.enterprise$ AND rest_partner_balance.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_sale d WHERE d.ref$=rest_partner_balance.recorder$ AND rest_partner_balance.enterprise$=d.enterprise$ AND rest_partner_balance.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_service_receipt d WHERE d.ref$=rest_partner_balance.recorder$ AND rest_partner_balance.enterprise$=d.enterprise$ AND rest_partner_balance.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_shift d WHERE d.ref$=rest_partner_balance.recorder$ AND rest_partner_balance.enterprise$=d.enterprise$ AND rest_partner_balance.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_supplier_return d WHERE d.ref$=rest_partner_balance.recorder$ AND rest_partner_balance.enterprise$=d.enterprise$ AND rest_partner_balance.organization$=d.organization$)
);
