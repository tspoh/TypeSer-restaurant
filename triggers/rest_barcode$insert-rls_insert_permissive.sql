--<<MD
-- Trigger type: rls_insert_permissive
DROP POLICY IF EXISTS a_rls_127 ON rest_barcode;
CREATE POLICY a_rls_127
ON rest_barcode
AS PERMISSIVE
FOR INSERT
TO r1_runtime
--MD>>
WITH CHECK ((SELECT rest_editor(a_current_user_ref())));
