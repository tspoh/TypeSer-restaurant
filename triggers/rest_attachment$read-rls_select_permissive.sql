--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_8 ON rest_attachment;
CREATE POLICY a_rls_8
ON rest_attachment
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

-- Resolve the actual owner through its SELECT policy under r1_runtime.
USING (
    EXISTS(SELECT FROM rest_banquet d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_cash_in d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_cash_out d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_cash_plan d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_customer_return d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_disassembly d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_dismissal d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_dividends d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_expense_report d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_hiring d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_inspection d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_inventory d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_menu d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_offset d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_opening d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_output d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_payroll d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_preparation d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_profit_plan d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_receipt d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_recipe d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_sale d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_service_receipt d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_shift d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_supplier_prices d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_supplier_return d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_surplus d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_timesheet d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_transfer d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_write_off d WHERE d.ref$=rest_attachment.owner$)
    OR EXISTS(SELECT FROM rest_sku d WHERE d.ref$=rest_attachment.owner$)
);
