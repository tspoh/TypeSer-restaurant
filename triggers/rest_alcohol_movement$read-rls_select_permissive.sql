--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_6 ON rest_alcohol_movement;
CREATE POLICY a_rls_6
ON rest_alcohol_movement
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_customer_return d WHERE d.ref$=rest_alcohol_movement.recorder$ AND rest_alcohol_movement.enterprise$=d.enterprise$ AND rest_alcohol_movement.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_disassembly d WHERE d.ref$=rest_alcohol_movement.recorder$ AND rest_alcohol_movement.enterprise$=d.enterprise$ AND rest_alcohol_movement.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_inventory d WHERE d.ref$=rest_alcohol_movement.recorder$ AND rest_alcohol_movement.enterprise$=d.enterprise$ AND rest_alcohol_movement.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_opening d WHERE d.ref$=rest_alcohol_movement.recorder$ AND rest_alcohol_movement.enterprise$=d.enterprise$ AND rest_alcohol_movement.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_output d WHERE d.ref$=rest_alcohol_movement.recorder$ AND rest_alcohol_movement.enterprise$=d.enterprise$ AND rest_alcohol_movement.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_preparation d WHERE d.ref$=rest_alcohol_movement.recorder$ AND rest_alcohol_movement.enterprise$=d.enterprise$ AND rest_alcohol_movement.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_receipt d WHERE d.ref$=rest_alcohol_movement.recorder$ AND rest_alcohol_movement.enterprise$=d.enterprise$ AND rest_alcohol_movement.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_sale d WHERE d.ref$=rest_alcohol_movement.recorder$ AND rest_alcohol_movement.enterprise$=d.enterprise$ AND rest_alcohol_movement.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_supplier_return d WHERE d.ref$=rest_alcohol_movement.recorder$ AND rest_alcohol_movement.enterprise$=d.enterprise$ AND rest_alcohol_movement.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_surplus d WHERE d.ref$=rest_alcohol_movement.recorder$ AND rest_alcohol_movement.enterprise$=d.enterprise$ AND rest_alcohol_movement.organization$=d.organization$)
    OR EXISTS(SELECT FROM rest_write_off d WHERE d.ref$=rest_alcohol_movement.recorder$ AND rest_alcohol_movement.enterprise$=d.enterprise$ AND rest_alcohol_movement.organization$=d.organization$)
);
