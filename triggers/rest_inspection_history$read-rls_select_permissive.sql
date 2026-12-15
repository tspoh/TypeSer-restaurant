--<<MD
-- Trigger type: rls_select_permissive
DROP POLICY IF EXISTS a_rls_47 ON rest_inspection_history;
CREATE POLICY a_rls_47
ON rest_inspection_history
AS PERMISSIVE
FOR SELECT
TO r1_runtime
--MD>>

USING (
    EXISTS(SELECT FROM rest_inspection d WHERE d.ref$=rest_inspection_history.recorder$)
);
