--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_52 ON rest_menu_price;
CREATE POLICY a_rls_52
ON rest_menu_price
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_menu d WHERE d.ref$=rest_menu_price.recorder$)
);
