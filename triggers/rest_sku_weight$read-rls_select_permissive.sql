--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_92 ON rest_sku_weight;
CREATE POLICY a_rls_92
ON rest_sku_weight
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_recipe d WHERE d.ref$=rest_sku_weight.recorder$)
);
