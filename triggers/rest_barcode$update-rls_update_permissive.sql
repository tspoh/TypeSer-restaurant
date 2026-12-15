--<<MD
-- Trigger type: rls_update_permissive
DROP POLICY IF EXISTS a_rls_128 ON rest_barcode;
CREATE POLICY a_rls_128
ON rest_barcode
AS PERMISSIVE
FOR UPDATE
TO r1_runtime
--MD>>
USING ((SELECT rest_editor(a_current_user_ref())))
WITH CHECK ((SELECT rest_editor(a_current_user_ref())));
