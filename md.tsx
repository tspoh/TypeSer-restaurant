import {loadCommands} from "./shared-ui/commands";
/*<<MD*/
import {sys_include_in_interface, md_command, sys_command_group, sys_command_parameter_usage_mode, md_trigger, sys_trigger_type, attr_memory, attr_tree, attr_table, attr_ref_union, md_blob, md_boolean, md_string, md_temporal, md_number, md_settings, md_document, md_memory_object, md_info_register, md_accumulation_register, md_turnover_register, md_ref_union, sys_data_time, sys_uuid, sys_codes_periodicity, sys_info_register_periodicity, sys_mime_type, sys_number_mode, sys_temporal_kind, attr_standard, attr_ref, attr_scalar, attr_scalar_ref_union, md_catalog, md_enum, md_subsystem, md_metadata, md_site, md_scalar_ref_union, md_characteristic_type_plan, md_independent_info_register, sys_codes_series, sys_info_register_field_kind, sys_string32, sys_string100, sys_string1000, sys_number, sys_string, sys_bool, sys_integer, sys_timestamp} from "typeser";
import type {CommandHandler$} from "typeser";
import type {attr_type_list_wrapper, attr_table_wrapper, attr_tree_wrapper} from "typeser/tree-wrappers";
import type {MdModelClassSpec, SpecFields, SpecStaticValues, SpecValues, SpecStatic, SpecTypes, BL, RU, U} from "typeser/types";
import type {Ref} from "typeser/ref";
import rest_advance_bank$insert_handler$ from "./triggers/rest_advance_bank$insert-rls_insert_permissive.sql?raw";
import rest_advance_bank$update_handler$ from "./triggers/rest_advance_bank$update-rls_update_permissive.sql?raw";
import rest_advance_bank$delete_handler$ from "./triggers/rest_advance_bank$delete-rls_delete_permissive.sql?raw";
import rest_alcohol_license$insert_handler$ from "./triggers/rest_alcohol_license$insert-rls_insert_permissive.sql?raw";
import rest_alcohol_license$update_handler$ from "./triggers/rest_alcohol_license$update-rls_update_permissive.sql?raw";
import rest_alcohol_license$delete_handler$ from "./triggers/rest_alcohol_license$delete-rls_delete_permissive.sql?raw";
import rest_barcode$insert_handler$ from "./triggers/rest_barcode$insert-rls_insert_permissive.sql?raw";
import rest_barcode$update_handler$ from "./triggers/rest_barcode$update-rls_update_permissive.sql?raw";
import rest_barcode$delete_handler$ from "./triggers/rest_barcode$delete-rls_delete_permissive.sql?raw";
import rest_customer_account$insert_handler$ from "./triggers/rest_customer_account$insert-rls_insert_permissive.sql?raw";
import rest_customer_account$update_handler$ from "./triggers/rest_customer_account$update-rls_update_permissive.sql?raw";
import rest_customer_account$delete_handler$ from "./triggers/rest_customer_account$delete-rls_delete_permissive.sql?raw";
import rest_customer_bank$insert_handler$ from "./triggers/rest_customer_bank$insert-rls_insert_permissive.sql?raw";
import rest_customer_bank$update_handler$ from "./triggers/rest_customer_bank$update-rls_update_permissive.sql?raw";
import rest_customer_bank$delete_handler$ from "./triggers/rest_customer_bank$delete-rls_delete_permissive.sql?raw";
import rest_employee_card$insert_handler$ from "./triggers/rest_employee_card$insert-rls_insert_permissive.sql?raw";
import rest_employee_card$update_handler$ from "./triggers/rest_employee_card$update-rls_update_permissive.sql?raw";
import rest_employee_card$delete_handler$ from "./triggers/rest_employee_card$delete-rls_delete_permissive.sql?raw";
import rest_enterprise_policy$insert_handler$ from "./triggers/rest_enterprise_policy$insert-rls_insert_permissive.sql?raw";
import rest_enterprise_policy$update_handler$ from "./triggers/rest_enterprise_policy$update-rls_update_permissive.sql?raw";
import rest_enterprise_policy$delete_handler$ from "./triggers/rest_enterprise_policy$delete-rls_delete_permissive.sql?raw";
import rest_exchange_rate$insert_handler$ from "./triggers/rest_exchange_rate$insert-rls_insert_permissive.sql?raw";
import rest_exchange_rate$update_handler$ from "./triggers/rest_exchange_rate$update-rls_update_permissive.sql?raw";
import rest_exchange_rate$delete_handler$ from "./triggers/rest_exchange_rate$delete-rls_delete_permissive.sql?raw";
import rest_expense_account$insert_handler$ from "./triggers/rest_expense_account$insert-rls_insert_permissive.sql?raw";
import rest_expense_account$update_handler$ from "./triggers/rest_expense_account$update-rls_update_permissive.sql?raw";
import rest_expense_account$delete_handler$ from "./triggers/rest_expense_account$delete-rls_delete_permissive.sql?raw";
import rest_expense_bank$insert_handler$ from "./triggers/rest_expense_bank$insert-rls_insert_permissive.sql?raw";
import rest_expense_bank$update_handler$ from "./triggers/rest_expense_bank$update-rls_update_permissive.sql?raw";
import rest_expense_bank$delete_handler$ from "./triggers/rest_expense_bank$delete-rls_delete_permissive.sql?raw";
import rest_import_log$insert_handler$ from "./triggers/rest_import_log$insert-rls_insert_permissive.sql?raw";
import rest_import_log$update_handler$ from "./triggers/rest_import_log$update-rls_update_permissive.sql?raw";
import rest_import_log$delete_handler$ from "./triggers/rest_import_log$delete-rls_delete_permissive.sql?raw";
import rest_mobile_report$insert_handler$ from "./triggers/rest_mobile_report$insert-rls_insert_permissive.sql?raw";
import rest_mobile_report$update_handler$ from "./triggers/rest_mobile_report$update-rls_update_permissive.sql?raw";
import rest_mobile_report$delete_handler$ from "./triggers/rest_mobile_report$delete-rls_delete_permissive.sql?raw";
import rest_organization_policy$insert_handler$ from "./triggers/rest_organization_policy$insert-rls_insert_permissive.sql?raw";
import rest_organization_policy$update_handler$ from "./triggers/rest_organization_policy$update-rls_update_permissive.sql?raw";
import rest_organization_policy$delete_handler$ from "./triggers/rest_organization_policy$delete-rls_delete_permissive.sql?raw";
import rest_payment_calendar$insert_handler$ from "./triggers/rest_payment_calendar$insert-rls_insert_permissive.sql?raw";
import rest_payment_calendar$update_handler$ from "./triggers/rest_payment_calendar$update-rls_update_permissive.sql?raw";
import rest_payment_calendar$delete_handler$ from "./triggers/rest_payment_calendar$delete-rls_delete_permissive.sql?raw";
import rest_production_map$insert_handler$ from "./triggers/rest_production_map$insert-rls_insert_permissive.sql?raw";
import rest_production_map$update_handler$ from "./triggers/rest_production_map$update-rls_update_permissive.sql?raw";
import rest_production_map$delete_handler$ from "./triggers/rest_production_map$delete-rls_delete_permissive.sql?raw";
import rest_sku_value$insert_handler$ from "./triggers/rest_sku_value$insert-rls_insert_permissive.sql?raw";
import rest_sku_value$update_handler$ from "./triggers/rest_sku_value$update-rls_update_permissive.sql?raw";
import rest_sku_value$delete_handler$ from "./triggers/rest_sku_value$delete-rls_delete_permissive.sql?raw";
import rest_staffing$insert_handler$ from "./triggers/rest_staffing$insert-rls_insert_permissive.sql?raw";
import rest_staffing$update_handler$ from "./triggers/rest_staffing$update-rls_update_permissive.sql?raw";
import rest_staffing$delete_handler$ from "./triggers/rest_staffing$delete-rls_delete_permissive.sql?raw";
import app_user$read_handler$ from "./triggers/app_user$read-rls_select_permissive.sql?raw";
import rest_access_group$read_handler$ from "./triggers/rest_access_group$read-rls_select_permissive.sql?raw";
import rest_access_permission$read_handler$ from "./triggers/rest_access_permission$read-rls_select_permissive.sql?raw";
import rest_access_membership$read_handler$ from "./triggers/rest_access_membership$read-rls_select_permissive.sql?raw";
import rest_access_membership$insert_handler$ from "./triggers/rest_access_membership$insert-rls_insert_permissive.sql?raw";
import rest_access_membership$update_handler$ from "./triggers/rest_access_membership$update-rls_update_permissive.sql?raw";
import rest_access_membership$delete_handler$ from "./triggers/rest_access_membership$delete-rls_delete_permissive.sql?raw";
import rest_access_grant$read_handler$ from "./triggers/rest_access_grant$read-rls_select_permissive.sql?raw";
import rest_access_grant$insert_handler$ from "./triggers/rest_access_grant$insert-rls_insert_permissive.sql?raw";
import rest_access_grant$update_handler$ from "./triggers/rest_access_grant$update-rls_update_permissive.sql?raw";
import rest_access_grant$delete_handler$ from "./triggers/rest_access_grant$delete-rls_delete_permissive.sql?raw";
import rest_access_log_handler$ from "./triggers/rest_access_log-on_write.sql?raw";
import rest_access_handler$ from "./triggers/rest_access-on_configuration_pre_policies.sql?raw";
import rest_initialize_handler$ from "./triggers/rest_initialize-on_configuration_saved.sql?raw";
import rest_accounts_handler$ from "./triggers/rest_accounts-on_user_request.sql?raw";
import rest_report_handler$ from "./triggers/rest_report-custom_trigger.sql?raw";
import rest_lookup_handler$ from "./triggers/rest_lookup-custom_trigger.sql?raw";
import rest_validate_handler$ from "./triggers/rest_validate-before_write.sql?raw";
import rest_post_handler$ from "./triggers/rest_post-on_write.sql?raw";
import rest_demo_write_handler$ from "./triggers/rest_demo_write-on_write.sql?raw";
import rest_demo_register_handler$ from "./triggers/rest_demo_register-on_write.sql?raw";
import rest_demo_delete_handler$ from "./triggers/rest_demo_delete-on_delete.sql?raw";
import rest_protect_handler$ from "./triggers/rest_protect-before_delete.sql?raw";
import rest_movement_handler$ from "./triggers/rest_movement-before_write.sql?raw";
import rest_independent_handler$ from "./triggers/rest_independent-before_write.sql?raw";
import rest_owner_code_handler$ from "./triggers/rest_owner_code-before_write.sql?raw";
import rest_load_handler$ from "./triggers/rest_load-custom_trigger.sql?raw";
import rest_accrual_type$read_handler$ from "./triggers/rest_accrual_type$read-rls_select_permissive.sql?raw";
import rest_active_recipe$read_handler$ from "./triggers/rest_active_recipe$read-rls_select_permissive.sql?raw";
import rest_advance_bank$read_handler$ from "./triggers/rest_advance_bank$read-rls_select_permissive.sql?raw";
import rest_advances$read_handler$ from "./triggers/rest_advances$read-rls_select_permissive.sql?raw";
import rest_alcohol_license$read_handler$ from "./triggers/rest_alcohol_license$read-rls_select_permissive.sql?raw";
import rest_alcohol_movement$read_handler$ from "./triggers/rest_alcohol_movement$read-rls_select_permissive.sql?raw";
import rest_alcohol_type$read_handler$ from "./triggers/rest_alcohol_type$read-rls_select_permissive.sql?raw";
import rest_attachment$read_handler$ from "./triggers/rest_attachment$read-rls_select_permissive.sql?raw";
import rest_bank$read_handler$ from "./triggers/rest_bank$read-rls_select_permissive.sql?raw";
import rest_bank_account$read_handler$ from "./triggers/rest_bank_account$read-rls_select_permissive.sql?raw";
import rest_banquet$read_handler$ from "./triggers/rest_banquet$read-rls_select_permissive.sql?raw";
import rest_barcode$read_handler$ from "./triggers/rest_barcode$read-rls_select_permissive.sql?raw";
import rest_bonus_scale$read_handler$ from "./triggers/rest_bonus_scale$read-rls_select_permissive.sql?raw";
import rest_cash_flow_item$read_handler$ from "./triggers/rest_cash_flow_item$read-rls_select_permissive.sql?raw";
import rest_cash_in$read_handler$ from "./triggers/rest_cash_in$read-rls_select_permissive.sql?raw";
import rest_cash_out$read_handler$ from "./triggers/rest_cash_out$read-rls_select_permissive.sql?raw";
import rest_cash_plan$read_handler$ from "./triggers/rest_cash_plan$read-rls_select_permissive.sql?raw";
import rest_cash_receipt_type$read_handler$ from "./triggers/rest_cash_receipt_type$read-rls_select_permissive.sql?raw";
import rest_contact_kind$read_handler$ from "./triggers/rest_contact_kind$read-rls_select_permissive.sql?raw";
import rest_currency$read_handler$ from "./triggers/rest_currency$read-rls_select_permissive.sql?raw";
import rest_currency_funds$read_handler$ from "./triggers/rest_currency_funds$read-rls_select_permissive.sql?raw";
import rest_customer_account$read_handler$ from "./triggers/rest_customer_account$read-rls_select_permissive.sql?raw";
import rest_customer_bank$read_handler$ from "./triggers/rest_customer_bank$read-rls_select_permissive.sql?raw";
import rest_customer_return$read_handler$ from "./triggers/rest_customer_return$read-rls_select_permissive.sql?raw";
import rest_department$read_handler$ from "./triggers/rest_department$read-rls_select_permissive.sql?raw";
import rest_disassembly$read_handler$ from "./triggers/rest_disassembly$read-rls_select_permissive.sql?raw";
import rest_discount$read_handler$ from "./triggers/rest_discount$read-rls_select_permissive.sql?raw";
import rest_discount_content$read_handler$ from "./triggers/rest_discount_content$read-rls_select_permissive.sql?raw";
import rest_dismissal$read_handler$ from "./triggers/rest_dismissal$read-rls_select_permissive.sql?raw";
import rest_dividends$read_handler$ from "./triggers/rest_dividends$read-rls_select_permissive.sql?raw";
import rest_employee$read_handler$ from "./triggers/rest_employee$read-rls_select_permissive.sql?raw";
import rest_employee_card$read_handler$ from "./triggers/rest_employee_card$read-rls_select_permissive.sql?raw";
import rest_employee_sales$read_handler$ from "./triggers/rest_employee_sales$read-rls_select_permissive.sql?raw";
import rest_enterprise$read_handler$ from "./triggers/rest_enterprise$read-rls_select_permissive.sql?raw";
import rest_enterprise_policy$read_handler$ from "./triggers/rest_enterprise_policy$read-rls_select_permissive.sql?raw";
import rest_exchange_rate$read_handler$ from "./triggers/rest_exchange_rate$read-rls_select_permissive.sql?raw";
import rest_expense_account$read_handler$ from "./triggers/rest_expense_account$read-rls_select_permissive.sql?raw";
import rest_expense_bank$read_handler$ from "./triggers/rest_expense_bank$read-rls_select_permissive.sql?raw";
import rest_expense_item$read_handler$ from "./triggers/rest_expense_item$read-rls_select_permissive.sql?raw";
import rest_expense_report$read_handler$ from "./triggers/rest_expense_report$read-rls_select_permissive.sql?raw";
import rest_external_system$read_handler$ from "./triggers/rest_external_system$read-rls_select_permissive.sql?raw";
import rest_funds$read_handler$ from "./triggers/rest_funds$read-rls_select_permissive.sql?raw";
import rest_hiring$read_handler$ from "./triggers/rest_hiring$read-rls_select_permissive.sql?raw";
import rest_import_log$read_handler$ from "./triggers/rest_import_log$read-rls_select_permissive.sql?raw";
import rest_income_item$read_handler$ from "./triggers/rest_income_item$read-rls_select_permissive.sql?raw";
import rest_inspection$read_handler$ from "./triggers/rest_inspection$read-rls_select_permissive.sql?raw";
import rest_inspection_history$read_handler$ from "./triggers/rest_inspection_history$read-rls_select_permissive.sql?raw";
import rest_inventory$read_handler$ from "./triggers/rest_inventory$read-rls_select_permissive.sql?raw";
import rest_labor_norm$read_handler$ from "./triggers/rest_labor_norm$read-rls_select_permissive.sql?raw";
import rest_legal_profile$read_handler$ from "./triggers/rest_legal_profile$read-rls_select_permissive.sql?raw";
import rest_menu$read_handler$ from "./triggers/rest_menu$read-rls_select_permissive.sql?raw";
import rest_menu_price$read_handler$ from "./triggers/rest_menu_price$read-rls_select_permissive.sql?raw";
import rest_mobile_report$read_handler$ from "./triggers/rest_mobile_report$read-rls_select_permissive.sql?raw";
import rest_offset$read_handler$ from "./triggers/rest_offset$read-rls_select_permissive.sql?raw";
import rest_opening$read_handler$ from "./triggers/rest_opening$read-rls_select_permissive.sql?raw";
import rest_organization$read_handler$ from "./triggers/rest_organization$read-rls_select_permissive.sql?raw";
import rest_organization_department$read_handler$ from "./triggers/rest_organization_department$read-rls_select_permissive.sql?raw";
import rest_organization_policy$read_handler$ from "./triggers/rest_organization_policy$read-rls_select_permissive.sql?raw";
import rest_output$read_handler$ from "./triggers/rest_output$read-rls_select_permissive.sql?raw";
import rest_partner$read_handler$ from "./triggers/rest_partner$read-rls_select_permissive.sql?raw";
import rest_partner_balance$read_handler$ from "./triggers/rest_partner_balance$read-rls_select_permissive.sql?raw";
import rest_partner_catalog$read_handler$ from "./triggers/rest_partner_catalog$read-rls_select_permissive.sql?raw";
import rest_partner_sku$read_handler$ from "./triggers/rest_partner_sku$read-rls_select_permissive.sql?raw";
import rest_payment_calendar$read_handler$ from "./triggers/rest_payment_calendar$read-rls_select_permissive.sql?raw";
import rest_payment_sales$read_handler$ from "./triggers/rest_payment_sales$read-rls_select_permissive.sql?raw";
import rest_payment_type$read_handler$ from "./triggers/rest_payment_type$read-rls_select_permissive.sql?raw";
import rest_payroll$read_handler$ from "./triggers/rest_payroll$read-rls_select_permissive.sql?raw";
import rest_payroll_balance$read_handler$ from "./triggers/rest_payroll_balance$read-rls_select_permissive.sql?raw";
import rest_person$read_handler$ from "./triggers/rest_person$read-rls_select_permissive.sql?raw";
import rest_position$read_handler$ from "./triggers/rest_position$read-rls_select_permissive.sql?raw";
import rest_preparation$read_handler$ from "./triggers/rest_preparation$read-rls_select_permissive.sql?raw";
import rest_preparation_type$read_handler$ from "./triggers/rest_preparation_type$read-rls_select_permissive.sql?raw";
import rest_production_map$read_handler$ from "./triggers/rest_production_map$read-rls_select_permissive.sql?raw";
import rest_profit_plan$read_handler$ from "./triggers/rest_profit_plan$read-rls_select_permissive.sql?raw";
import rest_receipt$read_handler$ from "./triggers/rest_receipt$read-rls_select_permissive.sql?raw";
import rest_recipe$read_handler$ from "./triggers/rest_recipe$read-rls_select_permissive.sql?raw";
import rest_report_content$read_handler$ from "./triggers/rest_report_content$read-rls_select_permissive.sql?raw";
import rest_sale$read_handler$ from "./triggers/rest_sale$read-rls_select_permissive.sql?raw";
import rest_sales$read_handler$ from "./triggers/rest_sales$read-rls_select_permissive.sql?raw";
import rest_sales_cost$read_handler$ from "./triggers/rest_sales_cost$read-rls_select_permissive.sql?raw";
import rest_series$read_handler$ from "./triggers/rest_series$read-rls_select_permissive.sql?raw";
import rest_series_cost$read_handler$ from "./triggers/rest_series_cost$read-rls_select_permissive.sql?raw";
import rest_series_stock$read_handler$ from "./triggers/rest_series_stock$read-rls_select_permissive.sql?raw";
import rest_service_receipt$read_handler$ from "./triggers/rest_service_receipt$read-rls_select_permissive.sql?raw";
import rest_shift$read_handler$ from "./triggers/rest_shift$read-rls_select_permissive.sql?raw";
import rest_shift_type$read_handler$ from "./triggers/rest_shift_type$read-rls_select_permissive.sql?raw";
import rest_sku$read_handler$ from "./triggers/rest_sku$read-rls_select_permissive.sql?raw";
import rest_sku_category$read_handler$ from "./triggers/rest_sku_category$read-rls_select_permissive.sql?raw";
import rest_sku_kind$read_handler$ from "./triggers/rest_sku_kind$read-rls_select_permissive.sql?raw";
import rest_sku_kind_property$read_handler$ from "./triggers/rest_sku_kind_property$read-rls_select_permissive.sql?raw";
import rest_sku_value$read_handler$ from "./triggers/rest_sku_value$read-rls_select_permissive.sql?raw";
import rest_sku_property$read_handler$ from "./triggers/rest_sku_property$read-rls_select_permissive.sql?raw";
import rest_sku_weight$read_handler$ from "./triggers/rest_sku_weight$read-rls_select_permissive.sql?raw";
import rest_staff_check$read_handler$ from "./triggers/rest_staff_check$read-rls_select_permissive.sql?raw";
import rest_staffing$read_handler$ from "./triggers/rest_staffing$read-rls_select_permissive.sql?raw";
import rest_stock_cost$read_handler$ from "./triggers/rest_stock_cost$read-rls_select_permissive.sql?raw";
import rest_supplier_price$read_handler$ from "./triggers/rest_supplier_price$read-rls_select_permissive.sql?raw";
import rest_supplier_prices$read_handler$ from "./triggers/rest_supplier_prices$read-rls_select_permissive.sql?raw";
import rest_supplier_return$read_handler$ from "./triggers/rest_supplier_return$read-rls_select_permissive.sql?raw";
import rest_surplus$read_handler$ from "./triggers/rest_surplus$read-rls_select_permissive.sql?raw";
import rest_till$read_handler$ from "./triggers/rest_till$read-rls_select_permissive.sql?raw";
import rest_timesheet$read_handler$ from "./triggers/rest_timesheet$read-rls_select_permissive.sql?raw";
import rest_transaction_template$read_handler$ from "./triggers/rest_transaction_template$read-rls_select_permissive.sql?raw";
import rest_transfer$read_handler$ from "./triggers/rest_transfer$read-rls_select_permissive.sql?raw";
import rest_unit$read_handler$ from "./triggers/rest_unit$read-rls_select_permissive.sql?raw";
import rest_uom$read_handler$ from "./triggers/rest_uom$read-rls_select_permissive.sql?raw";
import rest_user$read_handler$ from "./triggers/rest_user$read-rls_select_permissive.sql?raw";
import rest_venue$read_handler$ from "./triggers/rest_venue$read-rls_select_permissive.sql?raw";
import rest_warehouse$read_handler$ from "./triggers/rest_warehouse$read-rls_select_permissive.sql?raw";
import rest_work_hours$read_handler$ from "./triggers/rest_work_hours$read-rls_select_permissive.sql?raw";
import rest_work_schedule$read_handler$ from "./triggers/rest_work_schedule$read-rls_select_permissive.sql?raw";
import rest_write_off$read_handler$ from "./triggers/rest_write_off$read-rls_select_permissive.sql?raw";

export type Configuration = typeof configuration;
export class configuration extends md_metadata {
    static spec_$: MdModelClassSpec<Configuration> = {
        staticFieldValues$: () => ({code$: 101, description$: "Restaurant"} as const satisfies SpecStaticValues<Configuration>),
        children$: () => [
            app_site, rest_subsystems, rest_series_mode, rest_series, rest_sku_property_value,
            rest_sku_kind, rest_sku_kind_property, rest_sku_property, rest_sku_value, rest_file,
            rest_report_content, rest_discount_content, rest_text_150, rest_stock_document, rest_decimal_6,
            rest_stock_section, rest_contact_kind, rest_allocation, rest_inventory$allocations, rest_conversion,
            rest_text_50, rest_bank_account_owner, rest_text_20, rest_bank_account, rest_text_9,
            rest_amount, rest_bonus_scale$tiers, rest_bonus_scale, rest_text_10, rest_alcohol_type,
            rest_accrual_type, rest_cash_receipt_type, rest_number_10_0, rest_date, rest_external_system, rest_work_schedule$days,
            rest_work_schedule, rest_rate, rest_position$checks, rest_position$expenses, rest_position,
            rest_text_5, rest_quantity_unsigned, rest_uom, rest_till, rest_partner_catalog,
            rest_sku_category, rest_text_3, rest_unit, rest_text_12, rest_number_3_0_unsigned,
            rest_partner, rest_venue, rest_quantity, rest_sku, rest_number_6_0_unsigned,
            rest_partner_sku, rest_department, rest_organization_department, rest_text_2, rest_enterprise$organizations,
            rest_enterprise, rest_staff_check, rest_time, rest_discount$conditions, rest_discount,
            rest_warehouse, rest_cash_operation, rest_cash_flow_item$cash_operations, rest_cash_flow_item$expenses, rest_cash_flow_item,
            rest_income_item, rest_expense_item_profit_allocation_type, rest_expense_item, rest_payment_type, rest_preparation_type,
            rest_hours, rest_shift_type, rest_legal_profile_owner, rest_legal_profile, rest_cash_location_ref, rest_transaction_template, rest_text_11,
            rest_transfer$goods, rest_transfer, rest_amount_unsigned, rest_banquet$goods, rest_banquet$inputs,
            rest_number_15_0, rest_banquet$equipment, rest_norm_unsigned, rest_norm, rest_banquet$staff,
            rest_banquet$payments, rest_banquet, rest_menu$list, rest_menu$departments, rest_menu,
            rest_cash_plan$income, rest_cash_plan$expenditure, rest_cash_plan, rest_profit_plan$income, rest_profit_plan$expenditure,
            rest_profit_plan, rest_sku_or_partner_sku, rest_supplier_prices$goods, rest_supplier_prices, rest_hiring$employees,
            rest_hiring, rest_inspection$employees, rest_inspection, rest_timesheet$hours, rest_timesheet$days, rest_timesheet,
            rest_recipe$ingredients, rest_recipe, rest_dismissal$employees, rest_dismissal, rest_active_recipe,
            rest_customer_bank, rest_expense_bank, rest_advance_bank, rest_sku_weight, rest_import_log, rest_production_map,
            rest_employee_card, rest_text_200, rest_alcohol_license, rest_mobile_report, rest_customer_account,
            rest_expense_account, rest_labor_norm, rest_staffing, rest_settlement_item, rest_payment_calendar,
            rest_inspection_history, rest_employee_recorder, rest_employee, rest_organization_policy, rest_enterprise_policy,
            rest_supplier_price, rest_menu_price, rest_alcohol_movement_recorder, rest_alcohol_movement_batch_type, rest_alcohol_movement,
            rest_funds_recorder, rest_text_255, rest_funds, rest_currency_funds, rest_sales_recorder,
            rest_sales, rest_employee_sales_recorder, rest_employee_sales, rest_partner_balance_recorder, rest_partner_balance,
            rest_advances_recorder, rest_advances, rest_payroll_balance_recorder, rest_payroll_balance, rest_sales_cost,
            rest_stock_cost, rest_work_hours, rest_payment_sales, rest_expense_report_operations_row_item_type, rest_expense_report$operations, rest_expense_report,
            rest_production_part, rest_output$outputs, rest_output$inputs, rest_output, rest_preparation$outputs, rest_preparation$inputs,
            rest_preparation, rest_disassembly$outputs, rest_disassembly$inputs, rest_disassembly, rest_opening$goods,
            rest_opening$partner_balances, rest_opening$cash_balances, rest_opening$employee_balances, rest_opening, rest_customer_return$goods,
            rest_customer_return, rest_supplier_return$goods, rest_supplier_return, rest_rate_unsigned, rest_cash_out$payroll,
            rest_cash_out$payment_details, rest_cash_out$other_expenses, rest_cash_out, rest_offset_partners_row_basis_type, rest_offset$partners,
            rest_offset$costs, rest_offset, rest_inventory$stock, rest_inventory$components, rest_inventory,
            rest_text_13, rest_shift$operations, rest_shift$lines, rest_shift$payment_types, rest_shift$discounts,
            rest_shift, rest_dividends$accruals, rest_dividends, rest_payroll_basis_type, rest_payroll$employees,
            rest_payroll$commissions, rest_payroll, rest_surplus$goods, rest_surplus, rest_cash_in$commissions,
            rest_cash_in$other_income, rest_cash_in$payment_details, rest_cash_in, rest_receipt$goods, rest_receipt$extra_costs,
            rest_receipt, rest_service_receipt$services, rest_service_receipt, rest_sale$goods, rest_sale$discounts,
            rest_sale, rest_write_off$goods, rest_write_off, rest_currency, rest_bank,
            rest_contact_field, rest_organization$contacts, rest_organization, rest_user$contacts, rest_user, rest_person,
            rest_exchange_rate, rest_barcode, rest_opening_operation, rest_sale_operation, rest_activity,
            rest_license_type, rest_advance_operation, rest_output_operation, rest_income_operation, rest_expense_operation,
            rest_sku_scope, rest_flow_direction, rest_planning_interval, rest_rounding, rest_discount_scope,
            rest_change_reason, rest_settlement_method, rest_rounding_method, rest_vat_rate, rest_banquet_status,
            rest_partner_type, rest_sku_type, rest_discount_type, rest_gender, rest_contact_type,
            rest_report_type, rest_settings, rest_attachment_owner, rest_attachment, rest_series_stock,
            rest_series_cost, rest_supplier_basis, rest_incoming_settlement, rest_outgoing_settlement, rest_cash_in_basis,
            rest_cash_out_basis, rest_partner_settlement_basis, rest_report_document, rest_report_variant, rest_report_request, rest_report_node, rest_report_result,
            trigger, rest_setup, rest_lookup,
            app_user, rest_access_group, rest_access_permission, rest_access_membership, rest_access_grant,
            cmd_transfer_from_receipt,
            cmd_supplier_return_from_receipt,
            cmd_write_off_from_receipt,
            cmd_cash_out_from_receipt,
            cmd_cash_out_from_service_receipt,
            cmd_output_from_sale,
            cmd_cash_in_from_sale,
            cmd_surplus_from_inventory,
            cmd_write_off_from_inventory,
            cmd_sale_from_banquet,
            cmd_write_off_from_banquet,
            cmd_payroll_from_banquet,
            cmd_cash_out_from_payroll,
            cmd_cash_in_from_transaction_template,
            cmd_cash_out_from_transaction_template,
            cmd_cash_out_from_cash_in,
            cmd_cash_in_from_cash_out,
            cmd_customer_return_from_sale,
            cmd_cash_in_from_shift,
            cmd_service_receipt_from_cash_out,
            cmd_recipe_from_output,
            cmd_recipe_from_preparation,
            cmd_output_from_shift,
            cmd_payroll_from_timesheet,
            cmd_cash_out_from_dividends,
            cmd_cash_out_from_customer_return,
            cmd_cash_in_from_supplier_return,
            cmd_preparation_from_recipe,
            cmd_document_movements, cmd_posted_cost,
            cmd_series_path,
        ],
    } as const satisfies MdModelClassSpec<Configuration>;
}

export type App_site = typeof app_site;
export class app_site extends md_site {
    declare static readonly admin$: app_site;
    declare static readonly app$: app_site;
    static spec_$: MdModelClassSpec<App_site> = {
        staticFieldValues$: () => ({code$: 102, description$: "Sites"} as const satisfies SpecStaticValues<App_site>),
        values$: () => ({admin$: {ref$: 1, description$: "Configurator"}, app$: {ref$: 2, description$: "Restaurant"}} as const satisfies SpecValues<App_site>),
    } as const satisfies MdModelClassSpec<App_site>;
}

export type Rest_subsystems = typeof rest_subsystems;
export class rest_subsystems extends md_subsystem {
    declare static readonly enterprise$: rest_subsystems;
    declare static readonly enterprise_management$: rest_subsystems;
    declare static readonly enterprise_accounting$: rest_subsystems;
    declare static readonly enterprise_documents$: rest_subsystems;
    declare static readonly enterprise_settings$: rest_subsystems;
    declare static readonly money$: rest_subsystems;
    declare static readonly money_catalogs$: rest_subsystems;
    declare static readonly money_documents$: rest_subsystems;
    declare static readonly money_reports$: rest_subsystems;
    declare static readonly money_registers$: rest_subsystems;
    declare static readonly sales$: rest_subsystems;
    declare static readonly sales_catalogs$: rest_subsystems;
    declare static readonly sales_documents$: rest_subsystems;
    declare static readonly sales_reports$: rest_subsystems;
    declare static readonly sales_registers$: rest_subsystems;
    declare static readonly sales_orders$: rest_subsystems;
    declare static readonly inventory$: rest_subsystems;
    declare static readonly inventory_catalogs$: rest_subsystems;
    declare static readonly inventory_documents$: rest_subsystems;
    declare static readonly inventory_reports$: rest_subsystems;
    declare static readonly inventory_registers$: rest_subsystems;
    declare static readonly production$: rest_subsystems;
    declare static readonly production_catalogs$: rest_subsystems;
    declare static readonly production_documents$: rest_subsystems;
    declare static readonly production_reports$: rest_subsystems;
    declare static readonly production_registers$: rest_subsystems;
    declare static readonly personnel$: rest_subsystems;
    declare static readonly personnel_catalogs$: rest_subsystems;
    declare static readonly personnel_documents$: rest_subsystems;
    declare static readonly personnel_reports$: rest_subsystems;
    declare static readonly personnel_registers$: rest_subsystems;
    declare static readonly finance$: rest_subsystems;
    declare static readonly finance_documents$: rest_subsystems;
    declare static readonly finance_reports$: rest_subsystems;
    declare static readonly finance_registers$: rest_subsystems;
    declare static readonly administration$: rest_subsystems;
    declare static readonly administration_exchange$: rest_subsystems;
    declare static readonly administration_access$: rest_subsystems;
    declare static readonly administration_content$: rest_subsystems;
    static spec_$: MdModelClassSpec<Rest_subsystems> = {
        staticFieldValues$: () => ({code$: 104, description$: "Restaurant sections"} as const satisfies SpecStaticValues<Rest_subsystems>),
        values$: () => ({
            enterprise$: {description$: "Enterprise", picture$: "storefront-outline"},
            enterprise_management$: {parent$: rest_subsystems.enterprise$, description$: "Management accounting"},
            enterprise_accounting$: {parent$: rest_subsystems.enterprise$, description$: "Financial accounting"},
            enterprise_documents$: {parent$: rest_subsystems.enterprise$, description$: "Documents"},
            enterprise_settings$: {parent$: rest_subsystems.enterprise$, description$: "Settings"},
            money$: {description$: "Money", picture$: "cash-register"},
            money_catalogs$: {parent$: rest_subsystems.money$, description$: "Catalogs"},
            money_documents$: {parent$: rest_subsystems.money$, description$: "Documents"},
            money_reports$: {parent$: rest_subsystems.money$, description$: "Reports"},
            money_registers$: {parent$: rest_subsystems.money$, description$: "Registers"},
            sales$: {description$: "Sales", picture$: "cart-outline"},
            sales_catalogs$: {parent$: rest_subsystems.sales$, description$: "Catalogs"},
            sales_documents$: {parent$: rest_subsystems.sales$, description$: "Documents"},
            sales_reports$: {parent$: rest_subsystems.sales$, description$: "Reports"},
            sales_registers$: {parent$: rest_subsystems.sales$, description$: "Registers"},
            sales_orders$: {parent$: rest_subsystems.sales$, description$: "Orders"},
            inventory$: {description$: "Inventory", picture$: "warehouse"},
            inventory_catalogs$: {parent$: rest_subsystems.inventory$, description$: "Catalogs"},
            inventory_documents$: {parent$: rest_subsystems.inventory$, description$: "Documents"},
            inventory_reports$: {parent$: rest_subsystems.inventory$, description$: "Reports"},
            inventory_registers$: {parent$: rest_subsystems.inventory$, description$: "Registers"},
            production$: {description$: "Production", picture$: "chef-hat"},
            production_catalogs$: {parent$: rest_subsystems.production$, description$: "Catalogs"},
            production_documents$: {parent$: rest_subsystems.production$, description$: "Documents"},
            production_reports$: {parent$: rest_subsystems.production$, description$: "Reports"},
            production_registers$: {parent$: rest_subsystems.production$, description$: "Registers"},
            personnel$: {description$: "Personnel", picture$: "account-group-outline"},
            personnel_catalogs$: {parent$: rest_subsystems.personnel$, description$: "Catalogs"},
            personnel_documents$: {parent$: rest_subsystems.personnel$, description$: "Documents"},
            personnel_reports$: {parent$: rest_subsystems.personnel$, description$: "Reports"},
            personnel_registers$: {parent$: rest_subsystems.personnel$, description$: "Registers"},
            finance$: {description$: "Finance", picture$: "chart-line"},
            finance_documents$: {parent$: rest_subsystems.finance$, description$: "Documents"},
            finance_reports$: {parent$: rest_subsystems.finance$, description$: "Reports"},
            finance_registers$: {parent$: rest_subsystems.finance$, description$: "Registers"},
            administration$: {description$: "Administration", picture$: "cog-outline"},
            administration_exchange$: {parent$: rest_subsystems.administration$, description$: "Data exchange"},
            administration_access$: {parent$: rest_subsystems.administration$, description$: "Application access"},
            administration_content$: {parent$: rest_subsystems.administration$, description$: "Files and lists"},
        } as const satisfies SpecValues<Rest_subsystems>),
    } as const satisfies MdModelClassSpec<Rest_subsystems>;
}

export type Rest_series_mode = typeof rest_series_mode;
export class rest_series_mode extends md_enum {
    declare description$: string;
    declare static readonly none$: rest_series_mode;
    declare static readonly quantity$: rest_series_mode;
    declare static readonly quantity_cost$: rest_series_mode;
    static spec_$: MdModelClassSpec<Rest_series_mode> = {
        staticFieldValues$: () => ({code$: 105, description$: "Series tracking", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_series_mode>),
        instanceFields$: () => ({description$: {role: attr_standard, type: sys_string100}} as const satisfies SpecFields<Rest_series_mode>),
        values$: () => ({
            none$: {ref$: 1, description$: "No tracking"},
            quantity$: {ref$: 2, description$: "Quantity"},
            quantity_cost$: {ref$: 3, description$: "Quantity and cost"},
        } as const satisfies SpecValues<Rest_series_mode>),
    } as const satisfies MdModelClassSpec<Rest_series_mode>;
}

export type Rest_series = typeof rest_series;
export class rest_series extends md_catalog {
    declare description$: string;
    declare owner$: Ref<rest_sku>;
    declare code$: number;
    declare produced_at$: Date;
    declare expires_at$: Date;
    declare supplier_number$: string;
    static spec_$: MdModelClassSpec<Rest_series> = {
        staticFieldValues$: () => ({code$: 108, description$: "Series", route_path$: "-", sites$: [app_site.app$], sub_system$: rest_subsystems.inventory_catalogs$, auto_numbering$: true, check_unique$: true, clear_code_on_owner_change$: true, presentation_template$: {description$: {optional$: 1}, code$: {prefix$: " · ", optional$: 1}}, codes_series$: sys_codes_series.within_owner$} as const satisfies SpecStaticValues<Rest_series>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100, description$: "Series"},
            owner$: {role: attr_standard, type: rest_sku, description$: "Item"},
            code$: {role: attr_standard, type: sys_integer, description$: "Series number"},
            produced_at$: {role: attr_scalar, type: sys_timestamp, code$: 1, description$: "Production date"},
            expires_at$: {role: attr_scalar, type: sys_timestamp, code$: 2, description$: "Expiry date"},
            supplier_number$: {role: attr_scalar, type: sys_string100, code$: 3, description$: "Supplier series number"},
        } as const satisfies SpecFields<Rest_series>),
    } as const satisfies MdModelClassSpec<Rest_series>;
}

export type Rest_sku_property_value = typeof rest_sku_property_value
export class rest_sku_property_value extends md_scalar_ref_union {
    declare static types$: (typeof sys_string | typeof sys_integer | typeof sys_bool)
    static spec_$: MdModelClassSpec<Rest_sku_property_value> = {
        staticFieldValues$: () => ({characteristic_string_types$: [], sites$: [app_site.app$], code$: 109, description$: "Item property value"} as const satisfies SpecStaticValues<Rest_sku_property_value>),
        types$: () => ([sys_string, sys_integer, sys_bool] as const satisfies SpecTypes<Rest_sku_property_value>),
    } as const satisfies MdModelClassSpec<Rest_sku_property_value>
}

export type Rest_sku_kind = typeof rest_sku_kind
export class rest_sku_kind extends md_catalog {
    declare description$: string
    declare static readonly ingredient$: rest_sku_kind
    declare static readonly product$: rest_sku_kind
    declare static readonly material$: rest_sku_kind
    declare static readonly good$: rest_sku_kind
    static spec_$: MdModelClassSpec<Rest_sku_kind> = {
        static$: () => ({word_search_$: true} as const satisfies SpecStatic<Rest_sku_kind>),
        staticFieldValues$: () => ({sub_system$: rest_subsystems.inventory_catalogs$, sites$: [app_site.app$], code$: 110, description$: "Item kinds", route_path$: "-"} as const satisfies SpecStaticValues<Rest_sku_kind>),
        instanceFields$: () => ({description$: {role: attr_standard, type: sys_string100, description$: "Item kind", included_in_representation$: true}} as const satisfies SpecFields<Rest_sku_kind>),
        values$: () => ({ingredient$: {ref$: 1, description$: "Ingredient"}, product$: {ref$: 2, description$: "Finished product"}, material$: {ref$: 3, description$: "Packaging material"}, good$: {ref$: 4, description$: "Trade good"}} as const satisfies SpecValues<Rest_sku_kind>),
    } as const satisfies MdModelClassSpec<Rest_sku_kind>
}

export type Rest_sku_kind_property = typeof rest_sku_kind_property
export class rest_sku_kind_property extends md_catalog {
    declare description$: string
    declare owner$: Ref<rest_sku_kind>
    declare property$: Ref<rest_sku_property>
    declare static readonly ingredient_life$: rest_sku_kind_property
    declare static readonly product_origin$: rest_sku_kind_property
    declare static readonly product_organic$: rest_sku_kind_property
    static spec_$: MdModelClassSpec<Rest_sku_kind_property> = {
        staticFieldValues$: () => ({sub_system$: rest_subsystems.inventory_catalogs$, sites$: [app_site.app$], code$: 111, description$: "Properties by item kind", route_path$: "-"} as const satisfies SpecStaticValues<Rest_sku_kind_property>),
        instanceFields$: () => ({description$: {role: attr_standard, type: sys_string100, description$: "Assignment name", included_in_representation$: true}, owner$: {role: attr_standard, type: rest_sku_kind, description$: "Item kind"}, property$: {role: attr_ref, type: rest_sku_property, code$: 1, description$: "Property"}} as const satisfies SpecFields<Rest_sku_kind_property>),
        values$: () => ({ingredient_life$: {ref$: 1, description$: "Shelf life", owner$: rest_sku_kind.ingredient$, property$: rest_sku_property.shelf_life$}, product_origin$: {ref$: 2, description$: "Country of origin", owner$: rest_sku_kind.product$, property$: rest_sku_property.origin$}, product_organic$: {ref$: 3, description$: "Organic certification", owner$: rest_sku_kind.product$, property$: rest_sku_property.organic$}} as const satisfies SpecValues<Rest_sku_kind_property>),
    } as const satisfies MdModelClassSpec<Rest_sku_kind_property>
}

 
export type Rest_sku_property = typeof rest_sku_property
export class rest_sku_property extends md_characteristic_type_plan {
    declare description$: string
    declare type$: typeof sys_string | typeof sys_integer | typeof sys_bool
    declare static readonly shelf_life$: rest_sku_property
    declare static readonly origin$: rest_sku_property
    declare static readonly organic$: rest_sku_property
    static spec_$: MdModelClassSpec<Rest_sku_property> = {
        staticFieldValues$: () => ({sub_system$: rest_subsystems.inventory_catalogs$, sites$: [app_site.app$], code$: 113, description$: "Item properties", route_path$: "-"} as const satisfies SpecStaticValues<Rest_sku_property>),
        instanceFields$: () => ({description$: {role: attr_standard, type: sys_string100, description$: "Property", included_in_representation$: true}, type$: {role: attr_standard, type: rest_sku_property_value, description$: "Value type"}} as const satisfies SpecFields<Rest_sku_property>),
        values$: () => ({shelf_life$: {ref$: 1, description$: "Shelf life (days)", type$: sys_integer}, origin$: {ref$: 2, description$: "Country of origin", type$: sys_string}, organic$: {ref$: 3, description$: "Certified organic", type$: sys_bool}} as const satisfies SpecValues<Rest_sku_property>),
    } as const satisfies MdModelClassSpec<Rest_sku_property>
}

export type Rest_sku_value = typeof rest_sku_value
export class rest_sku_value extends md_independent_info_register {
    declare sku$: Ref<rest_sku>
    declare property$: Ref<rest_sku_property>
    declare value$: U<typeof rest_sku_property_value>
    static spec_$: MdModelClassSpec<Rest_sku_value> = {
        staticFieldValues$: () => ({sites$: [app_site.app$], code$: 114, description$: "Item property values", route_path$: "-"} as const satisfies SpecStaticValues<Rest_sku_value>),
        instanceFields$: () => ({sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "SKU", info_register_kind$: sys_info_register_field_kind.dimension$}, property$: {role: attr_ref, type: rest_sku_property, code$: 2, description$: "Property", info_register_kind$: sys_info_register_field_kind.dimension$}, value$: {role: attr_scalar_ref_union, type: rest_sku_property_value, code$: 3, description$: "Value", info_register_kind$: sys_info_register_field_kind.resource$}} as const satisfies SpecFields<Rest_sku_value>),
    } as const satisfies MdModelClassSpec<Rest_sku_value>
    static readonly characteristic_editor_$ = () => ({property$: rest_sku_value.fields_$.property$, value$: rest_sku_value.fields_$.value$})

}
export type Rest_file = typeof rest_file
export class rest_file extends md_blob {
    static spec_$: MdModelClassSpec<Rest_file> = {
        staticFieldValues$: () => ({code$: 116, description$: "File", max_length$: 16777216, mime$: sys_mime_type.binary$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_file>),
    } as const satisfies MdModelClassSpec<Rest_file>
}

export type Rest_text_150 = typeof rest_text_150
export class rest_text_150 extends md_string {
    static spec_$: MdModelClassSpec<Rest_text_150> = {
        staticFieldValues$: () => ({code$: 118, description$: "Extended name or property (150)", length$: 150, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_text_150>),
    } as const satisfies MdModelClassSpec<Rest_text_150>
}

export type Rest_stock_document = typeof rest_stock_document
export class rest_stock_document extends md_ref_union {
    static folder_$ = "registarators"
    declare static types$: (typeof rest_transfer | typeof rest_opening | typeof rest_receipt | typeof rest_customer_return | typeof rest_supplier_return | typeof rest_surplus | typeof rest_write_off | typeof rest_inventory | typeof rest_sale | typeof rest_shift | typeof rest_output | typeof rest_preparation | typeof rest_disassembly)
    static spec_$: MdModelClassSpec<Rest_stock_document> = {
        staticFieldValues$: () => ({code$: 120, description$: "Stock document", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_stock_document>),
        types$: () => ([rest_transfer, rest_opening, rest_receipt, rest_customer_return, rest_supplier_return, rest_surplus, rest_write_off, rest_inventory, rest_sale, rest_shift, rest_output, rest_preparation, rest_disassembly] as const satisfies SpecTypes<Rest_stock_document>),
    } as const satisfies MdModelClassSpec<Rest_stock_document>
}

export type Rest_decimal_6 = typeof rest_decimal_6
export class rest_decimal_6 extends md_number {
    static folder_$ = "quantities"
    static spec_$: MdModelClassSpec<Rest_decimal_6> = {
        staticFieldValues$: () => ({code$: 121, description$: "Detailed allocation or rate (15,6)", digit_count$: 15, precision$: 6, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_decimal_6>),
    } as const satisfies MdModelClassSpec<Rest_decimal_6>
}

export type Rest_stock_section = typeof rest_stock_section
export class rest_stock_section extends md_enum {
    declare description$: string
    declare static readonly goods$: rest_stock_section
    declare static readonly inputs$: rest_stock_section
    declare static readonly outputs$: rest_stock_section
    declare static readonly stock$: rest_stock_section
    declare static readonly components$: rest_stock_section
    declare static readonly lines$: rest_stock_section
    static spec_$: MdModelClassSpec<Rest_stock_section> = {
        staticFieldValues$: () => ({code$: 122, description$: "Stock section", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_stock_section>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_stock_section>),
        values$: () => ({
            goods$: {ref$: 1, description$: "Goods"},
            inputs$: {ref$: 2, description$: "Inputs"},
            outputs$: {ref$: 3, description$: "Outputs"},
            stock$: {ref$: 4, description$: "Stock"},
            components$: {ref$: 5, description$: "Components"},
            lines$: {ref$: 6, description$: "Lines"},
        } as const satisfies SpecValues<Rest_stock_section>),
    } as const satisfies MdModelClassSpec<Rest_stock_section>
}

export type Rest_contact_kind = typeof rest_contact_kind
export class rest_contact_kind extends md_catalog {
    declare description$: string
    static spec_$: MdModelClassSpec<Rest_contact_kind> = {
        staticFieldValues$: () => ({code$: 123, description$: "Contact kind", route_path$: "-", sub_system$: rest_subsystems.enterprise_settings$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_contact_kind>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_contact_kind>),
    } as const satisfies MdModelClassSpec<Rest_contact_kind>
}

export type Rest_allocation = typeof rest_allocation
export class rest_allocation extends md_memory_object {
    declare section$: Ref<rest_stock_section>
    declare line_key$: string
    declare series$: Ref<rest_series>
    declare quantity$: number
    declare uom$: Ref<rest_uom>
    declare warehouse$: Ref<rest_warehouse>
    declare source_document$: RU<typeof rest_stock_document>
    declare source_section$: Ref<rest_stock_section>
    declare source_line$: string
    declare source_series$: Ref<rest_series>
    static spec_$: MdModelClassSpec<Rest_allocation> = {
        staticFieldValues$: () => ({code$: 124, description$: "Allocation", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_allocation>),
        instanceFields$: () => ({
            section$: {role: attr_ref, type: rest_stock_section, code$: 1, description$: "Section"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 2, description$: "Line key"},
            series$: {role: attr_ref, type: rest_series, code$: 3, description$: "Series"},
            quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 4, description$: "Quantity"},
            uom$: {role: attr_ref, type: rest_uom, code$: 5, description$: "Uom"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 6, description$: "Warehouse"},
            source_document$: {role: attr_ref_union, type: rest_stock_document, code$: 7, description$: "Source document"},
            source_section$: {role: attr_ref, type: rest_stock_section, code$: 8, description$: "Source section"},
            source_line$: {role: attr_scalar, type: sys_uuid, code$: 9, description$: "Source line"},
            source_series$: {role: attr_ref, type: rest_series, code$: 10, description$: "Source series"},
        } as const satisfies SpecFields<Rest_allocation>),
    } as const satisfies MdModelClassSpec<Rest_allocation>
}

export type Rest_inventory$allocations = typeof rest_inventory$allocations
export class rest_inventory$allocations extends md_memory_object {
    declare section$: Ref<rest_stock_section>
    declare line_key$: string
    declare series$: Ref<rest_series>
    declare uom$: Ref<rest_uom>
    declare warehouse$: Ref<rest_warehouse>
    declare source_document$: RU<typeof rest_stock_document>
    declare source_section$: Ref<rest_stock_section>
    declare source_line$: string
    declare source_series$: Ref<rest_series>
    declare book_quantity$: number
    declare actual_quantity$: number
    static spec_$: MdModelClassSpec<Rest_inventory$allocations> = {
        staticFieldValues$: () => ({code$: 125, description$: "Count allocation", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_inventory$allocations>),
        instanceFields$: () => ({
            section$: {role: attr_ref, type: rest_stock_section, code$: 1, description$: "Section"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 2, description$: "Line key"},
            series$: {role: attr_ref, type: rest_series, code$: 3, description$: "Series"},
            uom$: {role: attr_ref, type: rest_uom, code$: 5, description$: "Uom"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 6, description$: "Warehouse"},
            source_document$: {role: attr_ref_union, type: rest_stock_document, code$: 7, description$: "Source document"},
            source_section$: {role: attr_ref, type: rest_stock_section, code$: 8, description$: "Source section"},
            source_line$: {role: attr_scalar, type: sys_uuid, code$: 9, description$: "Source line"},
            source_series$: {role: attr_ref, type: rest_series, code$: 10, description$: "Source series"},
            book_quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 11, description$: "Book quantity"},
            actual_quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 12, description$: "Actual quantity"},
        } as const satisfies SpecFields<Rest_inventory$allocations>),
    } as const satisfies MdModelClassSpec<Rest_inventory$allocations>
}

export type Rest_conversion = typeof rest_conversion
export class rest_conversion extends md_memory_object {
    declare input_line$: string
    declare input_series$: Ref<rest_series>
    declare output_line$: string
    declare output_series$: Ref<rest_series>
    declare input_quantity$: number
    declare input_uom$: Ref<rest_uom>
    static spec_$: MdModelClassSpec<Rest_conversion> = {
        staticFieldValues$: () => ({code$: 126, description$: "Conversion", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_conversion>),
        instanceFields$: () => ({
            input_line$: {role: attr_scalar, type: sys_uuid, code$: 1, description$: "Input line"},
            input_series$: {role: attr_ref, type: rest_series, code$: 2, description$: "Input series"},
            output_line$: {role: attr_scalar, type: sys_uuid, code$: 3, description$: "Output line"},
            output_series$: {role: attr_ref, type: rest_series, code$: 4, description$: "Output series"},
            input_quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 5, description$: "Input quantity"},
            input_uom$: {role: attr_ref, type: rest_uom, code$: 6, description$: "Input uom"},
        } as const satisfies SpecFields<Rest_conversion>),
    } as const satisfies MdModelClassSpec<Rest_conversion>
}

export type Rest_text_50 = typeof rest_text_50
export class rest_text_50 extends md_string {
    static spec_$: MdModelClassSpec<Rest_text_50> = {
        staticFieldValues$: () => ({code$: 127, description$: "Incoming document number (50)", length$: 50, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_text_50>),
    } as const satisfies MdModelClassSpec<Rest_text_50>
}

export type Rest_bank_account_owner = typeof rest_bank_account_owner
export class rest_bank_account_owner extends md_ref_union {
    static folder_$ = "owners"
    declare static types$: (typeof rest_partner | typeof rest_organization)
    static spec_$: MdModelClassSpec<Rest_bank_account_owner> = {
        staticFieldValues$: () => ({code$: 128, description$: "Bank account owner", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_bank_account_owner>),
        types$: () => ([rest_partner, rest_organization] as const satisfies SpecTypes<Rest_bank_account_owner>),
    } as const satisfies MdModelClassSpec<Rest_bank_account_owner>
}

export type Rest_text_20 = typeof rest_text_20
export class rest_text_20 extends md_string {
    static spec_$: MdModelClassSpec<Rest_text_20> = {
        staticFieldValues$: () => ({code$: 129, description$: "Account or external identifier (20)", length$: 20, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_text_20>),
    } as const satisfies MdModelClassSpec<Rest_text_20>
}

export type Rest_bank_account = typeof rest_bank_account
export class rest_bank_account extends md_catalog {
    declare description$: string
    declare code$: number
    declare is_deleted$: boolean
    declare owner$: RU<typeof rest_bank_account_owner>
    declare account_number$: string
    declare currency$: Ref<rest_currency>
    declare bank$: Ref<rest_bank>
    static spec_$: MdModelClassSpec<Rest_bank_account> = {
        static$: () => ({navigation_order_$: -20} as const satisfies SpecStatic<Rest_bank_account>),
        staticFieldValues$: () => ({code$: 130, description$: "Bank account", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.enterprise_accounting$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_bank_account>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: sys_integer},
            is_deleted$: {role: attr_standard, type: sys_bool},
            owner$: {role: attr_standard, type: rest_bank_account_owner},
            account_number$: {role: attr_scalar, type: rest_text_20, code$: 1, description$: "Account number"},
            currency$: {role: attr_ref, type: rest_currency, code$: 2, description$: "Currency"},
            bank$: {role: attr_ref, type: rest_bank, code$: 3, description$: "Bank"},
        } as const satisfies SpecFields<Rest_bank_account>),
    } as const satisfies MdModelClassSpec<Rest_bank_account>
}

export type Rest_text_9 = typeof rest_text_9
export class rest_text_9 extends md_string {
    static spec_$: MdModelClassSpec<Rest_text_9> = {
        staticFieldValues$: () => ({code$: 132, description$: "Catalog or bank code (9)", length$: 9, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_text_9>),
    } as const satisfies MdModelClassSpec<Rest_text_9>
}

export type Rest_amount = typeof rest_amount
export class rest_amount extends md_number {
    static folder_$ = "amounts"
    static spec_$: MdModelClassSpec<Rest_amount> = {
        staticFieldValues$: () => ({code$: 133, description$: "Amount or price (15,2)", digit_count$: 15, precision$: 2, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_amount>),
    } as const satisfies MdModelClassSpec<Rest_amount>
}

export type Rest_bonus_scale$tiers = typeof rest_bonus_scale$tiers
export class rest_bonus_scale$tiers extends md_memory_object {
    declare minimum$: number
    declare maximum$: number
    declare rate$: number
    static spec_$: MdModelClassSpec<Rest_bonus_scale$tiers> = {
        staticFieldValues$: () => ({code$: 135, description$: "Bonus scale tiers row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_bonus_scale$tiers>),
        instanceFields$: () => ({
            minimum$: {role: attr_scalar, type: rest_amount, code$: 1, description$: "Minimum"},
            maximum$: {role: attr_scalar, type: rest_amount, code$: 2, description$: "Maximum"},
            rate$: {role: attr_scalar, type: rest_rate, code$: 3, description$: "Rate"},
        } as const satisfies SpecFields<Rest_bonus_scale$tiers>),
    } as const satisfies MdModelClassSpec<Rest_bonus_scale$tiers>
}

export type Rest_bonus_scale = typeof rest_bonus_scale
export class rest_bonus_scale extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare tiers$: attr_table_wrapper<rest_bonus_scale$tiers>
    static spec_$: MdModelClassSpec<Rest_bonus_scale> = {
        staticFieldValues$: () => ({code$: 136, description$: "Bonus scale", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.personnel_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_bonus_scale>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string32},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            tiers$: {role: attr_table, type: rest_bonus_scale$tiers, code$: 1, description$: "Tiers"},
        } as const satisfies SpecFields<Rest_bonus_scale>),
    } as const satisfies MdModelClassSpec<Rest_bonus_scale>
}

export type Rest_text_10 = typeof rest_text_10
export class rest_text_10 extends md_string {
    static spec_$: MdModelClassSpec<Rest_text_10> = {
        staticFieldValues$: () => ({code$: 137, description$: "Registration or staff code (10)", length$: 10, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_text_10>),
    } as const satisfies MdModelClassSpec<Rest_text_10>
}

export type Rest_alcohol_type = typeof rest_alcohol_type
export class rest_alcohol_type extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare product_code$: string
    declare license_kind$: Ref<rest_license_type>
    static spec_$: MdModelClassSpec<Rest_alcohol_type> = {
        staticFieldValues$: () => ({code$: 138, description$: "Alcohol type", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.inventory_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_alcohol_type>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: rest_text_150},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            product_code$: {role: attr_scalar, type: rest_text_10, code$: 1, description$: "Product code"},
            license_kind$: {role: attr_ref, type: rest_license_type, code$: 2, description$: "License kind"},
        } as const satisfies SpecFields<Rest_alcohol_type>),
    } as const satisfies MdModelClassSpec<Rest_alcohol_type>
}

export type Rest_accrual_type = typeof rest_accrual_type
export class rest_accrual_type extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare static readonly salary$: rest_accrual_type
    declare static readonly hourly_rate$: rest_accrual_type
    static spec_$: MdModelClassSpec<Rest_accrual_type> = {
        staticFieldValues$: () => ({code$: 139, description$: "Accrual type", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.personnel_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_accrual_type>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
        } as const satisfies SpecFields<Rest_accrual_type>),
        values$: () => ({
            salary$: {ref$: 1, description$: "Salary", code$: "000000002"},
            hourly_rate$: {ref$: 2, description$: "Hourly rate", code$: "000000001"},
        } as const satisfies SpecValues<Rest_accrual_type>),
    } as const satisfies MdModelClassSpec<Rest_accrual_type>
}

export type Rest_cash_receipt_type = typeof rest_cash_receipt_type
export class rest_cash_receipt_type extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    static spec_$: MdModelClassSpec<Rest_cash_receipt_type> = {
        staticFieldValues$: () => ({code$: 140, description$: "Cash receipt type", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.money_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_receipt_type>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string32},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
        } as const satisfies SpecFields<Rest_cash_receipt_type>),
    } as const satisfies MdModelClassSpec<Rest_cash_receipt_type>
}

export type Rest_number_10_0 = typeof rest_number_10_0
export class rest_number_10_0 extends md_number {
    static spec_$: MdModelClassSpec<Rest_number_10_0> = {
        staticFieldValues$: () => ({code$: 141, description$: "Line number, period or identifier (10,0)", digit_count$: 10, precision$: 0, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_number_10_0>),
    } as const satisfies MdModelClassSpec<Rest_number_10_0>
}

export type Rest_date = typeof rest_date
export class rest_date extends md_temporal {
    static spec_$: MdModelClassSpec<Rest_date> = {
        staticFieldValues$: () => ({code$: 147, description$: "Date", mode$: sys_temporal_kind.date$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_date>),
    } as const satisfies MdModelClassSpec<Rest_date>
}

export type Rest_external_system = typeof rest_external_system
export class rest_external_system extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare enterprise$: Ref<rest_enterprise>
    static spec_$: MdModelClassSpec<Rest_external_system> = {
        staticFieldValues$: () => ({code$: 150, description$: "External system", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.sales_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_external_system>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string32},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 1, description$: "Enterprise"},
        } as const satisfies SpecFields<Rest_external_system>),
    } as const satisfies MdModelClassSpec<Rest_external_system>
}

export type Rest_work_schedule$days = typeof rest_work_schedule$days
export class rest_work_schedule$days extends md_memory_object {
    declare shift_type$: Ref<rest_shift_type>
    static spec_$: MdModelClassSpec<Rest_work_schedule$days> = {
        staticFieldValues$: () => ({code$: 151, description$: "Work schedule days row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_work_schedule$days>),
        instanceFields$: () => ({
            shift_type$: {role: attr_ref, type: rest_shift_type, code$: 1, description$: "Shift type"},
        } as const satisfies SpecFields<Rest_work_schedule$days>),
    } as const satisfies MdModelClassSpec<Rest_work_schedule$days>
}

export type Rest_work_schedule = typeof rest_work_schedule
export class rest_work_schedule extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare rolling_schedule$: boolean
    declare days$: attr_table_wrapper<rest_work_schedule$days>
    static spec_$: MdModelClassSpec<Rest_work_schedule> = {
        staticFieldValues$: () => ({code$: 152, description$: "Work schedule", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.personnel_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_work_schedule>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string32},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            rolling_schedule$: {role: attr_scalar, type: sys_bool, code$: 1, description$: "Rolling schedule"},
            days$: {role: attr_table, type: rest_work_schedule$days, code$: 2, description$: "Days"},
        } as const satisfies SpecFields<Rest_work_schedule>),
    } as const satisfies MdModelClassSpec<Rest_work_schedule>
}

export type Rest_rate = typeof rest_rate
export class rest_rate extends md_number {
    static folder_$ = "rates"
    static spec_$: MdModelClassSpec<Rest_rate> = {
        staticFieldValues$: () => ({code$: 153, description$: "Rate (15,4)", digit_count$: 15, precision$: 4, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_rate>),
    } as const satisfies MdModelClassSpec<Rest_rate>
}

export type Rest_position$checks = typeof rest_position$checks
export class rest_position$checks extends md_memory_object {
    declare inspection$: Ref<rest_staff_check>
    static spec_$: MdModelClassSpec<Rest_position$checks> = {
        staticFieldValues$: () => ({code$: 154, description$: "Position checks row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_position$checks>),
        instanceFields$: () => ({
            inspection$: {role: attr_ref, type: rest_staff_check, code$: 1, description$: "Inspection"},
        } as const satisfies SpecFields<Rest_position$checks>),
    } as const satisfies MdModelClassSpec<Rest_position$checks>
}

export type Rest_position$expenses = typeof rest_position$expenses
export class rest_position$expenses extends md_memory_object {
    declare partner$: Ref<rest_partner>
    declare expense_item$: Ref<rest_expense_item>
    static spec_$: MdModelClassSpec<Rest_position$expenses> = {
        staticFieldValues$: () => ({code$: 155, description$: "Position expenses row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_position$expenses>),
        instanceFields$: () => ({
            partner$: {role: attr_ref, type: rest_partner, code$: 1, description$: "Partner"},
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 2, description$: "Expense item"},
        } as const satisfies SpecFields<Rest_position$expenses>),
    } as const satisfies MdModelClassSpec<Rest_position$expenses>
}

export type Rest_position = typeof rest_position
export class rest_position extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_position>
    declare is_group$: boolean
    declare rate$: number
    declare salary$: number
    declare expense_item$: Ref<rest_expense_item>
    declare checks$: attr_table_wrapper<rest_position$checks>
    declare expenses$: attr_table_wrapper<rest_position$expenses>
    static spec_$: MdModelClassSpec<Rest_position> = {
        staticFieldValues$: () => ({code$: 156, description$: "Position", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.personnel_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_position>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_position},
            is_group$: {role: attr_standard, type: sys_bool},
            rate$: {role: attr_scalar, type: rest_rate, code$: 1, description$: "Rate"},
            salary$: {role: attr_scalar, type: rest_amount, code$: 2, description$: "Salary"},
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 3, description$: "Expense item"},
            checks$: {role: attr_table, type: rest_position$checks, code$: 4, description$: "Checks"},
            expenses$: {role: attr_table, type: rest_position$expenses, code$: 5, description$: "Expenses"},
        } as const satisfies SpecFields<Rest_position>),
    } as const satisfies MdModelClassSpec<Rest_position>
}

export type Rest_text_5 = typeof rest_text_5
export class rest_text_5 extends md_string {
    static spec_$: MdModelClassSpec<Rest_text_5> = {
        staticFieldValues$: () => ({code$: 157, description$: "Short code (5)", length$: 5, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_text_5>),
    } as const satisfies MdModelClassSpec<Rest_text_5>
}

export type Rest_quantity_unsigned = typeof rest_quantity_unsigned
export class rest_quantity_unsigned extends md_number {
    static folder_$ = "quantities"
    static spec_$: MdModelClassSpec<Rest_quantity_unsigned> = {
        staticFieldValues$: () => ({code$: 158, description$: "Nonnegative quantity or factor (15,3)", digit_count$: 15, precision$: 3, mode$: sys_number_mode.unsigned$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_quantity_unsigned>),
    } as const satisfies MdModelClassSpec<Rest_quantity_unsigned>
}

export type Rest_uom = typeof rest_uom
export class rest_uom extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare owner$: Ref<rest_sku>
    declare symbol$: string
    declare standard_unit$: Ref<rest_unit>
    declare legacy_weight$: number
    declare legacy_volume$: number
    declare factor$: number
    declare gross_weight$: number
    declare package_weight$: number
    static spec_$: MdModelClassSpec<Rest_uom> = {
        staticFieldValues$: () => ({code$: 107, description$: "Uom", route_path$: "-", auto_numbering$: true, check_unique$: true, codes_series$: sys_codes_series.within_owner$, clear_code_on_owner_change$: true, sub_system$: rest_subsystems.inventory_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_uom>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: rest_text_150},
            code$: {role: attr_standard, type: rest_text_5},
            is_deleted$: {role: attr_standard, type: sys_bool},
            owner$: {role: attr_standard, type: rest_sku},
            symbol$: {role: attr_scalar, type: sys_string100, code$: 1, description$: "Symbol"},
            standard_unit$: {role: attr_ref, type: rest_unit, code$: 2, description$: "Standard unit"},
            legacy_weight$: {role: attr_scalar, type: rest_quantity_unsigned, code$: 3, description$: "Legacy weight"},
            legacy_volume$: {role: attr_scalar, type: rest_quantity_unsigned, code$: 4, description$: "Legacy volume"},
            factor$: {role: attr_scalar, type: rest_quantity_unsigned, code$: 5, description$: "Factor"},
            gross_weight$: {role: attr_scalar, type: rest_quantity_unsigned, code$: 6, description$: "Gross weight"},
            package_weight$: {role: attr_scalar, type: rest_quantity_unsigned, code$: 7, description$: "Package weight"},
        } as const satisfies SpecFields<Rest_uom>),
    } as const satisfies MdModelClassSpec<Rest_uom>
}

export type Rest_till = typeof rest_till
export class rest_till extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare owner$: Ref<rest_enterprise>
    declare currency$: Ref<rest_currency>
    declare point_of_sale$: boolean
    declare organization$: Ref<rest_organization>
    static spec_$: MdModelClassSpec<Rest_till> = {
        static$: () => ({navigation_order_$: -20} as const satisfies SpecStatic<Rest_till>),
        staticFieldValues$: () => ({code$: 160, description$: "Till", route_path$: "-", auto_numbering$: true, check_unique$: true, codes_series$: sys_codes_series.within_owner$, clear_code_on_owner_change$: true, presentation_template$: {description$: {optional$: 1}, code$: {prefix$: " · ", optional$: 1}}, sub_system$: rest_subsystems.enterprise_management$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_till>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string32},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            owner$: {role: attr_standard, type: rest_enterprise},
            currency$: {role: attr_ref, type: rest_currency, code$: 1, description$: "Currency"},
            point_of_sale$: {role: attr_scalar, type: sys_bool, code$: 2, description$: "Point of sale"},
            organization$: {role: attr_ref, type: rest_organization, code$: 3, description$: "Legal entity"},
        } as const satisfies SpecFields<Rest_till>),
    } as const satisfies MdModelClassSpec<Rest_till>
}

export type Rest_partner_catalog = typeof rest_partner_catalog
export class rest_partner_catalog extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare advance_item$: Ref<rest_partner_sku>
    static spec_$: MdModelClassSpec<Rest_partner_catalog> = {
        staticFieldValues$: () => ({code$: 161, description$: "Partner catalog", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.sales_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_partner_catalog>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: rest_text_150},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            advance_item$: {role: attr_ref, type: rest_partner_sku, code$: 1, description$: "Advance item"},
        } as const satisfies SpecFields<Rest_partner_catalog>),
    } as const satisfies MdModelClassSpec<Rest_partner_catalog>
}

export type Rest_sku_category = typeof rest_sku_category
export class rest_sku_category extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_sku_category>
    declare is_group$: boolean
    declare alcohol$: boolean
    declare item$: Ref<rest_expense_item>
    static spec_$: MdModelClassSpec<Rest_sku_category> = {
        staticFieldValues$: () => ({code$: 162, description$: "Sku category", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.sales_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_sku_category>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_sku_category},
            is_group$: {role: attr_standard, type: sys_bool},
            alcohol$: {role: attr_scalar, type: sys_bool, code$: 1, description$: "Alcohol"},
            item$: {role: attr_ref, type: rest_expense_item, code$: 2, description$: "Item"},
        } as const satisfies SpecFields<Rest_sku_category>),
    } as const satisfies MdModelClassSpec<Rest_sku_category>
}

export type Rest_text_3 = typeof rest_text_3
export class rest_text_3 extends md_string {
    static spec_$: MdModelClassSpec<Rest_text_3> = {
        staticFieldValues$: () => ({code$: 163, description$: "Currency or unit code (3)", length$: 3, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_text_3>),
    } as const satisfies MdModelClassSpec<Rest_text_3>
}

export type Rest_unit = typeof rest_unit
export class rest_unit extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare full_name$: string
    declare category$: string
    static spec_$: MdModelClassSpec<Rest_unit> = {
        staticFieldValues$: () => ({code$: 165, description$: "Unit", route_path$: "-", auto_numbering$: false, check_unique$: true, sub_system$: rest_subsystems.inventory_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_unit>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string32},
            code$: {role: attr_standard, type: rest_text_3},
            is_deleted$: {role: attr_standard, type: sys_bool},
            full_name$: {role: attr_scalar, type: sys_string100, code$: 1, description$: "Full name"},
            category$: {role: attr_scalar, type: sys_string100, code$: 2, description$: "Category"},
        } as const satisfies SpecFields<Rest_unit>),
    } as const satisfies MdModelClassSpec<Rest_unit>
}

export type Rest_text_12 = typeof rest_text_12
export class rest_text_12 extends md_string {
    static spec_$: MdModelClassSpec<Rest_text_12> = {
        staticFieldValues$: () => ({code$: 166, description$: "Statistics code (12)", length$: 12, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_text_12>),
    } as const satisfies MdModelClassSpec<Rest_text_12>
}

export type Rest_number_3_0_unsigned = typeof rest_number_3_0_unsigned
export class rest_number_3_0_unsigned extends md_number {
    static spec_$: MdModelClassSpec<Rest_number_3_0_unsigned> = {
        staticFieldValues$: () => ({code$: 167, description$: "Three-digit role code", digit_count$: 3, precision$: 0, mode$: sys_number_mode.unsigned$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_number_3_0_unsigned>),
    } as const satisfies MdModelClassSpec<Rest_number_3_0_unsigned>
}

export type Rest_partner = typeof rest_partner
export class rest_partner extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_partner>
    declare is_group$: boolean
    declare currency$: Ref<rest_currency>
    declare by_document$: boolean
    declare identity_document$: string
    declare tax_id$: string
    declare statistics_code$: string
    declare comment$: string
    declare registration_code$: string
    declare default_catalog$: Ref<rest_partner_catalog>
    declare enterprise$: Ref<rest_enterprise>
    declare role$: number
    declare buyer$: boolean
    declare supplier$: boolean
    declare enterprise_role$: boolean
    declare employee_role$: boolean
    declare founder_role$: boolean
    declare payment_days$: number
    declare phone$: string
    declare fax$: string
    declare address$: string
    declare person$: Ref<rest_person>
    declare legal_address$: string
    declare legal_status$: boolean
    declare static readonly retail_customer$: rest_partner
    static spec_$: MdModelClassSpec<Rest_partner> = {
        static$: () => ({navigation_order_$: -10} as const satisfies SpecStatic<Rest_partner>),
        staticFieldValues$: () => ({code$: 168, description$: "Partner", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.sales_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_partner>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_20},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_partner},
            is_group$: {role: attr_standard, type: sys_bool},
            currency$: {role: attr_ref, type: rest_currency, code$: 1, description$: "Currency"},
            by_document$: {role: attr_scalar, type: sys_bool, code$: 2, description$: "By document"},
            identity_document$: {role: attr_scalar, type: rest_text_255, code$: 3, description$: "Identity document"},
            tax_id$: {role: attr_scalar, type: rest_text_20, code$: 4, description$: "Tax id"},
            statistics_code$: {role: attr_scalar, type: rest_text_12, code$: 5, description$: "Statistics code"},
            comment$: {role: attr_scalar, type: sys_string, code$: 6, description$: "Comment"},
            registration_code$: {role: attr_scalar, type: rest_text_10, code$: 7, description$: "Registration code"},
            default_catalog$: {role: attr_ref, type: rest_partner_catalog, code$: 8, description$: "Default catalog"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 9, description$: "Enterprise"},
            role$: {role: attr_scalar, type: rest_number_3_0_unsigned, code$: 10, description$: "Role"},
            buyer$: {role: attr_scalar, type: sys_bool, code$: 11, description$: "Buyer"},
            supplier$: {role: attr_scalar, type: sys_bool, code$: 12, description$: "Supplier"},
            enterprise_role$: {role: attr_scalar, type: sys_bool, code$: 13, description$: "Enterprise role"},
            employee_role$: {role: attr_scalar, type: sys_bool, code$: 14, description$: "Employee role"},
            founder_role$: {role: attr_scalar, type: sys_bool, code$: 15, description$: "Founder role"},
            payment_days$: {role: attr_scalar, type: sys_number, code$: 16, description$: "Payment days"},
            phone$: {role: attr_scalar, type: sys_string100, code$: 17, description$: "Phone"},
            fax$: {role: attr_scalar, type: sys_string100, code$: 18, description$: "Fax"},
            address$: {role: attr_scalar, type: rest_text_255, code$: 19, description$: "Address"},
            person$: {role: attr_ref, type: rest_person, code$: 20, description$: "Person"},
            legal_address$: {role: attr_scalar, type: rest_text_255, code$: 21, description$: "Legal address"},
            legal_status$: {role: attr_scalar, type: sys_bool, code$: 22, description$: "Legal status"},
        } as const satisfies SpecFields<Rest_partner>),
        values$: () => ({
            retail_customer$: {ref$: 1, description$: "Retail customer", code$: "00000000000000000001"},
        } as const satisfies SpecValues<Rest_partner>),
    } as const satisfies MdModelClassSpec<Rest_partner>
}

export type Rest_venue = typeof rest_venue
export class rest_venue extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    static spec_$: MdModelClassSpec<Rest_venue> = {
        staticFieldValues$: () => ({code$: 169, description$: "Venue", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.sales_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_venue>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: rest_text_150},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
        } as const satisfies SpecFields<Rest_venue>),
    } as const satisfies MdModelClassSpec<Rest_venue>
}

export type Rest_quantity = typeof rest_quantity
export class rest_quantity extends md_number {
    static folder_$ = "quantities"
    static spec_$: MdModelClassSpec<Rest_quantity> = {
        staticFieldValues$: () => ({code$: 170, description$: "Quantity or weight (15,3)", digit_count$: 15, precision$: 3, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_quantity>),
    } as const satisfies MdModelClassSpec<Rest_quantity>
}

export type Rest_sku = typeof rest_sku
export class rest_sku extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_sku>
    declare is_group$: boolean
    declare kind$: Ref<rest_sku_kind>
    declare series_mode$: Ref<rest_series_mode>
    declare income_item$: Ref<rest_income_item>
    declare uom$: Ref<rest_uom>
    declare sku_category$: Ref<rest_sku_category>
    declare legacy_modifier$: boolean
    declare inventory_enabled$: boolean
    declare vat_rate$: Ref<rest_vat_rate>
    declare sku_type$: Ref<rest_sku_type>
    declare preparation_type$: Ref<rest_preparation_type>
    declare alcohol_type$: Ref<rest_alcohol_type>
    declare unit_weight$: number
    declare unit_volume$: number
    declare details$: string
    declare activity$: Ref<rest_income_item>
    static spec_$: MdModelClassSpec<Rest_sku> = {
        staticFieldValues$: () => ({code$: 112, description$: "Sku", route_path$: "-", auto_numbering$: true, check_unique$: true, presentation_template$: {description$: {optional$: 1}, code$: {prefix$: " · ", optional$: 1}}, sub_system$: rest_subsystems.inventory_catalogs$, characteristic_columns$: true, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_sku>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: rest_text_150},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_sku},
            is_group$: {role: attr_standard, type: sys_bool},
            kind$: {role: attr_ref, type: rest_sku_kind, code$: 1, description$: "Kind"},
            series_mode$: {role: attr_ref, type: rest_series_mode, code$: 3, description$: "Series mode"},
            income_item$: {role: attr_ref, type: rest_income_item, code$: 4, description$: "Income item"},
            uom$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Uom"},
            sku_category$: {role: attr_ref, type: rest_sku_category, code$: 5, description$: "Sku category"},
            legacy_modifier$: {role: attr_scalar, type: sys_bool, code$: 6, description$: "Legacy modifier"},
            inventory_enabled$: {role: attr_scalar, type: sys_bool, code$: 7, description$: "Inventory enabled"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 8, description$: "Vat rate"},
            sku_type$: {role: attr_ref, type: rest_sku_type, code$: 9, description$: "Sku type"},
            preparation_type$: {role: attr_ref, type: rest_preparation_type, code$: 10, description$: "Preparation type"},
            alcohol_type$: {role: attr_ref, type: rest_alcohol_type, code$: 11, description$: "Alcohol type"},
            unit_weight$: {role: attr_scalar, type: rest_quantity, code$: 12, description$: "Unit weight"},
            unit_volume$: {role: attr_scalar, type: rest_quantity, code$: 13, description$: "Unit volume"},
            details$: {role: attr_scalar, type: sys_string, code$: 14, description$: "Details"},
            activity$: {role: attr_ref, type: rest_income_item, code$: 15, description$: "Activity"},
        } as const satisfies SpecFields<Rest_sku>),
        static$: () => ({
            navigation_order_$: -10,
            characteristics_binding_$: () => ({
            id$: 1, definition_type$: rest_sku_property, definition_key$: rest_sku_property.fields_$.ref$,
            value_register$: rest_sku_value, register_object$: rest_sku_value.fields_$.sku$,
            register_property$: rest_sku_value.fields_$.property$, register_value$: rest_sku_value.fields_$.value$,
            applicability_$: {object_kind$: rest_sku.fields_$.kind$, membership_catalog$: rest_sku_kind_property,
                membership_kind$: rest_sku_kind_property.fields_$.owner$, membership_property$: rest_sku_kind_property.fields_$.property$},
        })} as const satisfies SpecStatic<Rest_sku>)
    } as const satisfies MdModelClassSpec<Rest_sku>
}

export type Rest_number_6_0_unsigned = typeof rest_number_6_0_unsigned
export class rest_number_6_0_unsigned extends md_number {
    static spec_$: MdModelClassSpec<Rest_number_6_0_unsigned> = {
        staticFieldValues$: () => ({code$: 171, description$: "Six-digit external code", digit_count$: 6, precision$: 0, mode$: sys_number_mode.unsigned$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_number_6_0_unsigned>),
    } as const satisfies MdModelClassSpec<Rest_number_6_0_unsigned>
}

export type Rest_partner_sku = typeof rest_partner_sku
export class rest_partner_sku extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_partner_sku>
    declare is_group$: boolean
    declare owner$: Ref<rest_partner_catalog>
    declare sku$: Ref<rest_sku>
    declare details$: string
    declare base_unit$: Ref<rest_uom>
    declare vat_rate$: Ref<rest_vat_rate>
    declare external_code$: number
    static spec_$: MdModelClassSpec<Rest_partner_sku> = {
        staticFieldValues$: () => ({code$: 172, description$: "Partner sku", route_path$: "-", auto_numbering$: true, check_unique$: true, codes_series$: sys_codes_series.within_owner$, clear_code_on_owner_change$: true, sub_system$: rest_subsystems.sales_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_partner_sku>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_partner_sku},
            is_group$: {role: attr_standard, type: sys_bool},
            owner$: {role: attr_standard, type: rest_partner_catalog},
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            details$: {role: attr_scalar, type: sys_string, code$: 2, description$: "Details"},
            base_unit$: {role: attr_ref, type: rest_uom, code$: 3, description$: "Base unit"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 4, description$: "Vat rate"},
            external_code$: {role: attr_scalar, type: rest_number_6_0_unsigned, code$: 5, description$: "External code"},
        } as const satisfies SpecFields<Rest_partner_sku>),
    } as const satisfies MdModelClassSpec<Rest_partner_sku>
}

export type Rest_department = typeof rest_department
export class rest_department extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_department>
    declare owner$: Ref<rest_enterprise>
    declare allocate_profit$: boolean
    static spec_$: MdModelClassSpec<Rest_department> = {
        staticFieldValues$: () => ({code$: 173, description$: "Department", route_path$: "-", auto_numbering$: true, check_unique$: true, codes_series$: sys_codes_series.within_owner$, clear_code_on_owner_change$: true, presentation_template$: {description$: {optional$: 1}, code$: {prefix$: " · ", optional$: 1}}, sub_system$: rest_subsystems.enterprise_management$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_department>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_department},
            owner$: {role: attr_standard, type: rest_enterprise},
            allocate_profit$: {role: attr_scalar, type: sys_bool, code$: 1, description$: "Allocate profit"},
        } as const satisfies SpecFields<Rest_department>),
    } as const satisfies MdModelClassSpec<Rest_department>
}

export type Rest_organization_department = typeof rest_organization_department
export class rest_organization_department extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_organization_department>
    declare owner$: Ref<rest_organization>
    static spec_$: MdModelClassSpec<Rest_organization_department> = {
        staticFieldValues$: () => ({code$: 174, description$: "Legal entity department", route_path$: "-", auto_numbering$: true, check_unique$: true, codes_series$: sys_codes_series.within_owner$, clear_code_on_owner_change$: true, presentation_template$: {description$: {optional$: 1}, code$: {prefix$: " · ", optional$: 1}}, sub_system$: rest_subsystems.enterprise_accounting$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_organization_department>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_organization_department},
            owner$: {role: attr_standard, type: rest_organization},
        } as const satisfies SpecFields<Rest_organization_department>),
    } as const satisfies MdModelClassSpec<Rest_organization_department>
}

export type Rest_text_2 = typeof rest_text_2
export class rest_text_2 extends md_string {
    static spec_$: MdModelClassSpec<Rest_text_2> = {
        staticFieldValues$: () => ({code$: 175, description$: "Prefix (2)", length$: 2, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_text_2>),
    } as const satisfies MdModelClassSpec<Rest_text_2>
}

export type Rest_enterprise$organizations = typeof rest_enterprise$organizations
export class rest_enterprise$organizations extends md_memory_object {
    declare organization$: Ref<rest_organization>
    declare division$: Ref<rest_organization_department>
    static spec_$: MdModelClassSpec<Rest_enterprise$organizations> = {
        staticFieldValues$: () => ({code$: 176, description$: "Enterprise legal entities row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_enterprise$organizations>),
        instanceFields$: () => ({
            organization$: {role: attr_ref, type: rest_organization, code$: 1, description$: "Legal entity"},
            division$: {role: attr_ref, type: rest_organization_department, code$: 2, description$: "Division"},
        } as const satisfies SpecFields<Rest_enterprise$organizations>),
    } as const satisfies MdModelClassSpec<Rest_enterprise$organizations>
}

export type Rest_enterprise = typeof rest_enterprise
export class rest_enterprise extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare physical_address$: string
    declare prefix$: string
    declare organizations$: attr_table_wrapper<rest_enterprise$organizations>
    static spec_$: MdModelClassSpec<Rest_enterprise> = {
        static$: () => ({navigation_order_$: -40} as const satisfies SpecStatic<Rest_enterprise>),
        staticFieldValues$: () => ({code$: 177, description$: "Enterprise", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.enterprise_management$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_enterprise>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            physical_address$: {role: attr_scalar, type: rest_text_255, code$: 1, description$: "Physical address"},
            prefix$: {role: attr_scalar, type: rest_text_2, code$: 2, description$: "Prefix"},
            organizations$: {role: attr_table, type: rest_enterprise$organizations, code$: 3, description$: "Legal entities"},
        } as const satisfies SpecFields<Rest_enterprise>),
    } as const satisfies MdModelClassSpec<Rest_enterprise>
}

export type Rest_staff_check = typeof rest_staff_check
export class rest_staff_check extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare validity$: number
    static spec_$: MdModelClassSpec<Rest_staff_check> = {
        staticFieldValues$: () => ({code$: 179, description$: "Staff check", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.personnel_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_staff_check>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string32},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            validity$: {role: attr_scalar, type: rest_number_10_0, code$: 1, description$: "Validity"},
        } as const satisfies SpecFields<Rest_staff_check>),
    } as const satisfies MdModelClassSpec<Rest_staff_check>
}

export type Rest_time = typeof rest_time
export class rest_time extends md_temporal {
    static spec_$: MdModelClassSpec<Rest_time> = {
        staticFieldValues$: () => ({code$: 180, description$: "Time", mode$: sys_temporal_kind.time$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_time>),
    } as const satisfies MdModelClassSpec<Rest_time>
}

export type Rest_discount$conditions = typeof rest_discount$conditions
export class rest_discount$conditions extends md_memory_object {
    declare valid_from$: Date
    declare valid_to$: Date
    declare start_time$: Date
    declare end_time$: Date
    declare unlimited$: boolean
    declare monday$: boolean
    declare tuesday$: boolean
    declare wednesday$: boolean
    declare thursday$: boolean
    declare friday$: boolean
    declare saturday$: boolean
    declare sunday$: boolean
    declare limit$: number
    declare sku_scope$: Ref<rest_sku_scope>
    declare partner_scope$: string
    declare minimum_total$: number
    declare fast_food$: boolean
    declare restaurant$: boolean
    declare unrestricted$: boolean
    declare content$: Ref<rest_discount_content>
    static spec_$: MdModelClassSpec<Rest_discount$conditions> = {
        staticFieldValues$: () => ({code$: 181, description$: "Discount conditions row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_discount$conditions>),
        instanceFields$: () => ({
            valid_from$: {role: attr_scalar, type: rest_date, code$: 1, description$: "Valid from"},
            valid_to$: {role: attr_scalar, type: rest_date, code$: 2, description$: "Valid to"},
            start_time$: {role: attr_scalar, type: rest_time, code$: 3, description$: "Start time"},
            end_time$: {role: attr_scalar, type: rest_time, code$: 4, description$: "End time"},
            unlimited$: {role: attr_scalar, type: sys_bool, code$: 5, description$: "Unlimited"},
            monday$: {role: attr_scalar, type: sys_bool, code$: 6, description$: "Monday"},
            tuesday$: {role: attr_scalar, type: sys_bool, code$: 7, description$: "Tuesday"},
            wednesday$: {role: attr_scalar, type: sys_bool, code$: 8, description$: "Wednesday"},
            thursday$: {role: attr_scalar, type: sys_bool, code$: 9, description$: "Thursday"},
            friday$: {role: attr_scalar, type: sys_bool, code$: 10, description$: "Friday"},
            saturday$: {role: attr_scalar, type: sys_bool, code$: 11, description$: "Saturday"},
            sunday$: {role: attr_scalar, type: sys_bool, code$: 12, description$: "Sunday"},
            limit$: {role: attr_scalar, type: rest_amount, code$: 13, description$: "Limit"},
            sku_scope$: {role: attr_ref, type: rest_sku_scope, code$: 14, description$: "Sku scope"},
            partner_scope$: {role: attr_scalar, type: sys_string32, code$: 15, description$: "Partner scope"},
            minimum_total$: {role: attr_scalar, type: rest_amount, code$: 16, description$: "Minimum total"},
            fast_food$: {role: attr_scalar, type: sys_bool, code$: 17, description$: "Fast food"},
            restaurant$: {role: attr_scalar, type: sys_bool, code$: 18, description$: "Restaurant"},
            unrestricted$: {role: attr_scalar, type: sys_bool, code$: 19, description$: "Unrestricted"},
            content$: {role: attr_ref, type: rest_discount_content, code$: 20, description$: "Item and card lists"},
        } as const satisfies SpecFields<Rest_discount$conditions>),
    } as const satisfies MdModelClassSpec<Rest_discount$conditions>
}

export type Rest_discount = typeof rest_discount
export class rest_discount extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare gift$: boolean
    declare hide_on_receipt$: boolean
    declare manual_discount$: boolean
    declare markup$: boolean
    declare size$: number
    declare category$: Ref<rest_discount_type>
    declare applicability$: Ref<rest_discount_scope>
    declare rounding$: Ref<rest_rounding>
    declare rounding_method$: Ref<rest_rounding_method>
    declare blocked$: boolean
    declare conditions$: attr_table_wrapper<rest_discount$conditions>
    static spec_$: MdModelClassSpec<Rest_discount> = {
        staticFieldValues$: () => ({code$: 182, description$: "Discount", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.sales_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_discount>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string32},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            gift$: {role: attr_scalar, type: sys_bool, code$: 1, description$: "Gift"},
            hide_on_receipt$: {role: attr_scalar, type: sys_bool, code$: 2, description$: "Hide on receipt"},
            manual_discount$: {role: attr_scalar, type: sys_bool, code$: 3, description$: "Manual discount"},
            markup$: {role: attr_scalar, type: sys_bool, code$: 4, description$: "Markup"},
            size$: {role: attr_scalar, type: rest_amount, code$: 5, description$: "Size"},
            category$: {role: attr_ref, type: rest_discount_type, code$: 6, description$: "Category"},
            applicability$: {role: attr_ref, type: rest_discount_scope, code$: 7, description$: "Applicability"},
            rounding$: {role: attr_ref, type: rest_rounding, code$: 8, description$: "Rounding"},
            rounding_method$: {role: attr_ref, type: rest_rounding_method, code$: 9, description$: "Rounding method"},
            blocked$: {role: attr_scalar, type: sys_bool, code$: 10, description$: "Blocked"},
            conditions$: {role: attr_table, type: rest_discount$conditions, code$: 11, description$: "Conditions"},
        } as const satisfies SpecFields<Rest_discount>),
    } as const satisfies MdModelClassSpec<Rest_discount>
}

export type Rest_warehouse = typeof rest_warehouse
export class rest_warehouse extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_warehouse>
    declare is_group$: boolean
    declare owner$: Ref<rest_enterprise>
    declare comment$: string
    declare department$: Ref<rest_department>
    declare keeper_position$: Ref<rest_position>
    declare keeper$: Ref<rest_person>
    static spec_$: MdModelClassSpec<Rest_warehouse> = {
        static$: () => ({navigation_order_$: -10} as const satisfies SpecStatic<Rest_warehouse>),
        staticFieldValues$: () => ({code$: 183, description$: "Warehouse", route_path$: "-", auto_numbering$: true, check_unique$: true, codes_series$: sys_codes_series.within_owner$, clear_code_on_owner_change$: true, presentation_template$: {description$: {optional$: 1}, code$: {prefix$: " · ", optional$: 1}}, sub_system$: rest_subsystems.enterprise_management$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_warehouse>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_warehouse},
            is_group$: {role: attr_standard, type: sys_bool},
            owner$: {role: attr_standard, type: rest_enterprise},
            comment$: {role: attr_scalar, type: sys_string, code$: 1, description$: "Comment"},
            department$: {role: attr_ref, type: rest_department, code$: 2, description$: "Department"},
            keeper_position$: {role: attr_ref, type: rest_position, code$: 3, description$: "Keeper position"},
            keeper$: {role: attr_ref, type: rest_person, code$: 4, description$: "Keeper"},
        } as const satisfies SpecFields<Rest_warehouse>),
    } as const satisfies MdModelClassSpec<Rest_warehouse>
}

export type Rest_cash_operation = typeof rest_cash_operation
export class rest_cash_operation extends md_ref_union {
    declare static types$: (typeof rest_income_operation | typeof rest_expense_operation)
    static spec_$: MdModelClassSpec<Rest_cash_operation> = {
        staticFieldValues$: () => ({code$: 184, description$: "Cash operation", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_operation>),
        types$: () => ([rest_income_operation, rest_expense_operation] as const satisfies SpecTypes<Rest_cash_operation>),
    } as const satisfies MdModelClassSpec<Rest_cash_operation>
}

export type Rest_cash_flow_item$cash_operations = typeof rest_cash_flow_item$cash_operations
export class rest_cash_flow_item$cash_operations extends md_memory_object {
    declare cash_operation$: RU<typeof rest_cash_operation>
    static spec_$: MdModelClassSpec<Rest_cash_flow_item$cash_operations> = {
        staticFieldValues$: () => ({code$: 185, description$: "Cash flow item cash operations row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_flow_item$cash_operations>),
        instanceFields$: () => ({
            cash_operation$: {role: attr_ref_union, type: rest_cash_operation, code$: 1, description$: "Cash operation"},
        } as const satisfies SpecFields<Rest_cash_flow_item$cash_operations>),
    } as const satisfies MdModelClassSpec<Rest_cash_flow_item$cash_operations>
}

export type Rest_cash_flow_item$expenses = typeof rest_cash_flow_item$expenses
export class rest_cash_flow_item$expenses extends md_memory_object {
    declare expense_item$: Ref<rest_expense_item>
    static spec_$: MdModelClassSpec<Rest_cash_flow_item$expenses> = {
        staticFieldValues$: () => ({code$: 186, description$: "Cash flow item expenses row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_flow_item$expenses>),
        instanceFields$: () => ({
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 1, description$: "Expense item"},
        } as const satisfies SpecFields<Rest_cash_flow_item$expenses>),
    } as const satisfies MdModelClassSpec<Rest_cash_flow_item$expenses>
}

export type Rest_cash_flow_item = typeof rest_cash_flow_item
export class rest_cash_flow_item extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_cash_flow_item>
    declare is_group$: boolean
    declare direction$: Ref<rest_flow_direction>
    declare activity$: Ref<rest_activity>
    declare cash_operations$: attr_table_wrapper<rest_cash_flow_item$cash_operations>
    declare expenses$: attr_table_wrapper<rest_cash_flow_item$expenses>
    declare static readonly correction_out$: rest_cash_flow_item
    declare static readonly correction_in$: rest_cash_flow_item
    declare static readonly exchange_out$: rest_cash_flow_item
    declare static readonly exchange_in$: rest_cash_flow_item
    declare static readonly transfer_out$: rest_cash_flow_item
    declare static readonly transfer_in$: rest_cash_flow_item
    declare static readonly appreciation$: rest_cash_flow_item
    declare static readonly depreciation$: rest_cash_flow_item
    declare static readonly customer_receipts$: rest_cash_flow_item
    static spec_$: MdModelClassSpec<Rest_cash_flow_item> = {
        staticFieldValues$: () => ({code$: 187, description$: "Cash flow item", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.money_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_flow_item>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_cash_flow_item},
            is_group$: {role: attr_standard, type: sys_bool},
            direction$: {role: attr_ref, type: rest_flow_direction, code$: 1, description$: "Direction"},
            activity$: {role: attr_ref, type: rest_activity, code$: 2, description$: "Activity"},
            cash_operations$: {role: attr_table, type: rest_cash_flow_item$cash_operations, code$: 3, description$: "Cash operations"},
            expenses$: {role: attr_table, type: rest_cash_flow_item$expenses, code$: 4, description$: "Expenses"},
        } as const satisfies SpecFields<Rest_cash_flow_item>),
        values$: () => ({
            correction_out$: {ref$: 1, description$: "Correction out", code$: "000000008"},
            correction_in$: {ref$: 2, description$: "Correction in", code$: "000000007"},
            exchange_out$: {ref$: 3, description$: "Exchange out", code$: "000000004"},
            exchange_in$: {ref$: 4, description$: "Exchange in", code$: "000000003"},
            transfer_out$: {ref$: 5, description$: "Transfer out", code$: "000000006"},
            transfer_in$: {ref$: 6, description$: "Transfer in", code$: "000000005"},
            appreciation$: {ref$: 7, description$: "Appreciation", code$: "000000001"},
            depreciation$: {ref$: 8, description$: "Depreciation", code$: "000000002"},
            customer_receipts$: {ref$: 9, description$: "Customer receipts", code$: "000000009"},
        } as const satisfies SpecValues<Rest_cash_flow_item>),
    } as const satisfies MdModelClassSpec<Rest_cash_flow_item>
}

export type Rest_income_item = typeof rest_income_item
export class rest_income_item extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_income_item>
    declare is_group$: boolean
    declare activity$: Ref<rest_activity>
    declare profit_allocation$: Ref<rest_income_item>
    declare static readonly primary_income$: rest_income_item
    static spec_$: MdModelClassSpec<Rest_income_item> = {
        static$: () => ({navigation_order_$: -30} as const satisfies SpecStatic<Rest_income_item>),
        staticFieldValues$: () => ({code$: 188, description$: "Income item", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.enterprise_management$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_income_item>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_income_item},
            is_group$: {role: attr_standard, type: sys_bool},
            activity$: {role: attr_ref, type: rest_activity, code$: 1, description$: "Activity"},
            profit_allocation$: {role: attr_ref, type: rest_income_item, code$: 2, description$: "Profit allocation"},
        } as const satisfies SpecFields<Rest_income_item>),
        values$: () => ({
            primary_income$: {ref$: 1, description$: "Primary income", code$: "000000001"},
        } as const satisfies SpecValues<Rest_income_item>),
    } as const satisfies MdModelClassSpec<Rest_income_item>
}

export type Rest_expense_item_profit_allocation_type = typeof rest_expense_item_profit_allocation_type
export class rest_expense_item_profit_allocation_type extends md_ref_union {
    declare static types$: (typeof rest_income_item | typeof rest_expense_item)
    static spec_$: MdModelClassSpec<Rest_expense_item_profit_allocation_type> = {
        staticFieldValues$: () => ({code$: 189, description$: "Expense item profit allocation type", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_expense_item_profit_allocation_type>),
        types$: () => ([rest_income_item, rest_expense_item] as const satisfies SpecTypes<Rest_expense_item_profit_allocation_type>),
    } as const satisfies MdModelClassSpec<Rest_expense_item_profit_allocation_type>
}

export type Rest_expense_item = typeof rest_expense_item
export class rest_expense_item extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_expense_item>
    declare is_group$: boolean
    declare activity$: Ref<rest_activity>
    declare profit_allocation$: RU<typeof rest_expense_item_profit_allocation_type>
    declare static readonly salary$: rest_expense_item
    declare static readonly surplus$: rest_expense_item
    declare static readonly vat$: rest_expense_item
    declare static readonly sales_vat$: rest_expense_item
    declare static readonly shortage$: rest_expense_item
    declare static readonly cost_variance$: rest_expense_item
    declare static readonly revaluation$: rest_expense_item
    declare static readonly planned_cost$: rest_expense_item
    declare static readonly supplier_return_variance$: rest_expense_item
    static spec_$: MdModelClassSpec<Rest_expense_item> = {
        staticFieldValues$: () => ({code$: 190, description$: "Expense item", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.inventory_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_expense_item>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: rest_text_150},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_expense_item},
            is_group$: {role: attr_standard, type: sys_bool},
            activity$: {role: attr_ref, type: rest_activity, code$: 1, description$: "Activity"},
            profit_allocation$: {role: attr_ref_union, type: rest_expense_item_profit_allocation_type, code$: 2, description$: "Profit allocation"},
        } as const satisfies SpecFields<Rest_expense_item>),
        values$: () => ({
            salary$: {ref$: 1, description$: "Salary", code$: "000000003"},
            surplus$: {ref$: 2, description$: "Surplus", code$: "000000006"},
            vat$: {ref$: 3, description$: "Vat", code$: "000000002"},
            sales_vat$: {ref$: 4, description$: "Sales vat", code$: "000000007"},
            shortage$: {ref$: 5, description$: "Shortage", code$: "000000005"},
            cost_variance$: {ref$: 6, description$: "Cost variance", code$: "000000009"},
            revaluation$: {ref$: 7, description$: "Revaluation", code$: "000000001"},
            planned_cost$: {ref$: 8, description$: "Planned cost", code$: "000000008"},
            supplier_return_variance$: {ref$: 9, description$: "Supplier return variance", code$: "000000004"},
        } as const satisfies SpecValues<Rest_expense_item>),
    } as const satisfies MdModelClassSpec<Rest_expense_item>
}

export type Rest_payment_type = typeof rest_payment_type
export class rest_payment_type extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_payment_type>
    declare is_group$: boolean
    declare payment_method$: Ref<rest_settlement_method>
    declare partner$: Ref<rest_partner>
    declare expense_item$: Ref<rest_expense_item>
    declare exclude_employees$: boolean
    declare comment$: string
    static spec_$: MdModelClassSpec<Rest_payment_type> = {
        staticFieldValues$: () => ({code$: 191, description$: "Payment type", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.sales_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_payment_type>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string32},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_payment_type},
            is_group$: {role: attr_standard, type: sys_bool},
            payment_method$: {role: attr_ref, type: rest_settlement_method, code$: 1, description$: "Payment method"},
            partner$: {role: attr_ref, type: rest_partner, code$: 2, description$: "Partner"},
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 3, description$: "Expense item"},
            exclude_employees$: {role: attr_scalar, type: sys_bool, code$: 4, description$: "Exclude employees"},
            comment$: {role: attr_scalar, type: sys_string, code$: 5, description$: "Comment"},
        } as const satisfies SpecFields<Rest_payment_type>),
    } as const satisfies MdModelClassSpec<Rest_payment_type>
}

export type Rest_preparation_type = typeof rest_preparation_type
export class rest_preparation_type extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    static spec_$: MdModelClassSpec<Rest_preparation_type> = {
        staticFieldValues$: () => ({code$: 192, description$: "Preparation type", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.production_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_preparation_type>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: rest_text_150},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
        } as const satisfies SpecFields<Rest_preparation_type>),
    } as const satisfies MdModelClassSpec<Rest_preparation_type>
}

export type Rest_hours = typeof rest_hours
export class rest_hours extends md_number {
    static spec_$: MdModelClassSpec<Rest_hours> = {
        staticFieldValues$: () => ({code$: 194, description$: "Schedule hours (3,1)", digit_count$: 3, precision$: 1, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_hours>),
    } as const satisfies MdModelClassSpec<Rest_hours>
}

export type Rest_shift_type = typeof rest_shift_type
export class rest_shift_type extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare full_name$: string
    declare start_time$: Date
    declare end_time$: Date
    declare hours$: number
    static spec_$: MdModelClassSpec<Rest_shift_type> = {
        staticFieldValues$: () => ({code$: 195, description$: "Shift type", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.personnel_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_shift_type>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string32},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            full_name$: {role: attr_scalar, type: sys_string100, code$: 1, description$: "Full name"},
            start_time$: {role: attr_scalar, type: rest_time, code$: 2, description$: "Start time"},
            end_time$: {role: attr_scalar, type: rest_time, code$: 3, description$: "End time"},
            hours$: {role: attr_scalar, type: rest_hours, code$: 4, description$: "Hours"},
        } as const satisfies SpecFields<Rest_shift_type>),
    } as const satisfies MdModelClassSpec<Rest_shift_type>
}

export type Rest_legal_profile_owner = typeof rest_legal_profile_owner
export class rest_legal_profile_owner extends md_ref_union {
    static folder_$ = "owners"
    declare static types$: (typeof rest_partner | typeof rest_organization | typeof rest_enterprise)
    static spec_$: MdModelClassSpec<Rest_legal_profile_owner> = {
        staticFieldValues$: () => ({code$: 196, description$: "Legal profile owner", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_legal_profile_owner>),
        types$: () => ([rest_partner, rest_organization, rest_enterprise] as const satisfies SpecTypes<Rest_legal_profile_owner>),
    } as const satisfies MdModelClassSpec<Rest_legal_profile_owner>
}

export type Rest_legal_profile = typeof rest_legal_profile
export class rest_legal_profile extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare owner$: RU<typeof rest_legal_profile_owner>
    declare director$: string
    declare director_position$: string
    declare chief_accountant$: string
    declare cashier$: string
    static spec_$: MdModelClassSpec<Rest_legal_profile> = {
        staticFieldValues$: () => ({code$: 197, description$: "Legal profile", route_path$: "-", auto_numbering$: false, check_unique$: false, sub_system$: rest_subsystems.enterprise_settings$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_legal_profile>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            owner$: {role: attr_standard, type: rest_legal_profile_owner},
            director$: {role: attr_scalar, type: rest_text_150, code$: 3, description$: "Director"},
            director_position$: {role: attr_scalar, type: rest_text_150, code$: 4, description$: "Director position"},
            chief_accountant$: {role: attr_scalar, type: rest_text_150, code$: 5, description$: "Chief accountant"},
            cashier$: {role: attr_scalar, type: rest_text_150, code$: 6, description$: "Cashier"},
        } as const satisfies SpecFields<Rest_legal_profile>),
    } as const satisfies MdModelClassSpec<Rest_legal_profile>
}

export type Rest_cash_location_ref = typeof rest_cash_location_ref
export class rest_cash_location_ref extends md_ref_union {
    declare static types$: (typeof rest_bank_account | typeof rest_till)
    static spec_$: MdModelClassSpec<Rest_cash_location_ref> = {
        staticFieldValues$: () => ({code$: 199, description$: "Bank account or till", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_location_ref>),
        types$: () => ([rest_bank_account, rest_till] as const satisfies SpecTypes<Rest_cash_location_ref>),
    } as const satisfies MdModelClassSpec<Rest_cash_location_ref>
}

export type Rest_transaction_template = typeof rest_transaction_template
export class rest_transaction_template extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_transaction_template>
    declare is_group$: boolean
    declare operation$: RU<typeof rest_cash_operation>
    declare cash_item$: Ref<rest_cash_flow_item>
    declare comment$: string
    declare cash_location$: RU<typeof rest_cash_location_ref>
    declare amount$: number
    declare partner$: Ref<rest_partner>
    declare person$: Ref<rest_person>
    declare enterprise$: Ref<rest_enterprise>
    declare organization$: Ref<rest_organization>
    declare offset_location$: RU<typeof rest_cash_location_ref>
    declare offset_organization$: Ref<rest_organization>
    static spec_$: MdModelClassSpec<Rest_transaction_template> = {
        staticFieldValues$: () => ({code$: 201, description$: "Transaction template", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.money_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_transaction_template>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_transaction_template},
            is_group$: {role: attr_standard, type: sys_bool},
            operation$: {role: attr_ref_union, type: rest_cash_operation, code$: 1, description$: "Operation"},
            cash_item$: {role: attr_ref, type: rest_cash_flow_item, code$: 2, description$: "Cash item"},
            comment$: {role: attr_scalar, type: sys_string, code$: 3, description$: "Comment"},
            cash_location$: {role: attr_ref_union, type: rest_cash_location_ref, code$: 4, description$: "Cash location"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 5, description$: "Amount"},
            partner$: {role: attr_ref, type: rest_partner, code$: 6, description$: "Partner"},
            person$: {role: attr_ref, type: rest_person, code$: 7, description$: "Person"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 8, description$: "Enterprise"},
            organization$: {role: attr_ref, type: rest_organization, code$: 9, description$: "Legal entity"},
            offset_location$: {role: attr_ref_union, type: rest_cash_location_ref, code$: 10, description$: "Offset location"},
            offset_organization$: {role: attr_ref, type: rest_organization, code$: 11, description$: "Offset legal entity"},
        } as const satisfies SpecFields<Rest_transaction_template>),
    } as const satisfies MdModelClassSpec<Rest_transaction_template>
}

export type Rest_text_11 = typeof rest_text_11
export class rest_text_11 extends md_string {
    static spec_$: MdModelClassSpec<Rest_text_11> = {
        staticFieldValues$: () => ({code$: 202, description$: "Document number (11)", length$: 11, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_text_11>),
    } as const satisfies MdModelClassSpec<Rest_text_11>
}

export type Rest_transfer$goods = typeof rest_transfer$goods
export class rest_transfer$goods extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    declare cost$: number
    declare line_key$: string
    static spec_$: MdModelClassSpec<Rest_transfer$goods> = {
        staticFieldValues$: () => ({code$: 203, description$: "Transfer goods row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_transfer$goods>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            uom$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 3, description$: "Quantity"},
            cost$: {role: attr_scalar, type: rest_amount, code$: 4, description$: "Cost"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 5, description$: "Line key"},
        } as const satisfies SpecFields<Rest_transfer$goods>),
    } as const satisfies MdModelClassSpec<Rest_transfer$goods>
}

export type Rest_transfer = typeof rest_transfer
export class rest_transfer extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare external_code$: string
    declare external_system$: Ref<rest_external_system>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare organization$: Ref<rest_organization>
    declare enterprise$: Ref<rest_enterprise>
    declare source_warehouse$: Ref<rest_warehouse>
    declare destination_warehouse$: Ref<rest_warehouse>
    declare specify_cost$: boolean
    declare goods$: attr_table_wrapper<rest_transfer$goods>
    declare allocations$: attr_table_wrapper<rest_allocation>
    declare receipt$: Ref<rest_receipt>
    static spec_$: MdModelClassSpec<Rest_transfer> = {
        staticFieldValues$: () => ({code$: 204, description$: "Transfer", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.inventory_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_transfer>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            receipt$: {role: attr_ref, type: rest_receipt, code$: 14, description$: "Receipt"},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            external_code$: {role: attr_scalar, type: rest_text_10, code$: 3, description$: "External code"},
            external_system$: {role: attr_ref, type: rest_external_system, code$: 4, description$: "External system"},
            editor$: {role: attr_ref, type: rest_user, code$: 5, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 6, description$: "Comment"},
            organization$: {role: attr_ref, type: rest_organization, code$: 7, description$: "Legal entity"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 8, description$: "Enterprise"},
            source_warehouse$: {role: attr_ref, type: rest_warehouse, code$: 9, description$: "Source warehouse"},
            destination_warehouse$: {role: attr_ref, type: rest_warehouse, code$: 10, description$: "Destination warehouse"},
            specify_cost$: {role: attr_scalar, type: sys_bool, code$: 11, description$: "Specify cost"},
            goods$: {role: attr_table, type: rest_transfer$goods, code$: 12, description$: "Goods"},
            allocations$: {role: attr_table, type: rest_allocation, code$: 13, description$: "Allocations"},
        } as const satisfies SpecFields<Rest_transfer>),
    } as const satisfies MdModelClassSpec<Rest_transfer>
}

export type Rest_amount_unsigned = typeof rest_amount_unsigned
export class rest_amount_unsigned extends md_number {
    static folder_$ = "amounts"
    static spec_$: MdModelClassSpec<Rest_amount_unsigned> = {
        staticFieldValues$: () => ({code$: 206, description$: "Nonnegative amount or price (15,2)", digit_count$: 15, precision$: 2, mode$: sys_number_mode.unsigned$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_amount_unsigned>),
    } as const satisfies MdModelClassSpec<Rest_amount_unsigned>
}

export type Rest_banquet$goods = typeof rest_banquet$goods
export class rest_banquet$goods extends md_memory_object {
    declare partner_sku$: Ref<rest_partner_sku>
    declare partner_item_unit$: Ref<rest_uom>
    declare quantity$: number
    declare vat_rate$: Ref<rest_vat_rate>
    declare gross_price$: number
    declare net_price$: number
    declare vat$: number
    declare gross_total$: number
    declare net_total$: number
    declare uom$: Ref<rest_uom>
    declare factor$: number
    declare stock_sku$: Ref<rest_sku>
    declare comment$: string
    static spec_$: MdModelClassSpec<Rest_banquet$goods> = {
        staticFieldValues$: () => ({code$: 207, description$: "Banquet goods row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_banquet$goods>),
        instanceFields$: () => ({
            partner_sku$: {role: attr_ref, type: rest_partner_sku, code$: 1, description$: "Partner sku"},
            partner_item_unit$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Partner item unit"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 3, description$: "Quantity"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 4, description$: "Vat rate"},
            gross_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 5, description$: "Gross price"},
            net_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 6, description$: "Net price"},
            vat$: {role: attr_scalar, type: rest_amount_unsigned, code$: 7, description$: "Vat"},
            gross_total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 8, description$: "Gross total"},
            net_total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 9, description$: "Net total"},
            uom$: {role: attr_ref, type: rest_uom, code$: 10, description$: "Uom"},
            factor$: {role: attr_scalar, type: rest_quantity_unsigned, code$: 11, description$: "Factor"},
            stock_sku$: {role: attr_ref, type: rest_sku, code$: 12, description$: "Stock sku"},
            comment$: {role: attr_scalar, type: sys_string, code$: 13, description$: "Comment"},
        } as const satisfies SpecFields<Rest_banquet$goods>),
    } as const satisfies MdModelClassSpec<Rest_banquet$goods>
}

export type Rest_banquet$inputs = typeof rest_banquet$inputs
export class rest_banquet$inputs extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare quantity$: number
    declare unit_cost$: number
    declare cost$: number
    declare warehouse$: Ref<rest_warehouse>
    static spec_$: MdModelClassSpec<Rest_banquet$inputs> = {
        staticFieldValues$: () => ({code$: 208, description$: "Banquet inputs row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_banquet$inputs>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 2, description$: "Quantity"},
            unit_cost$: {role: attr_scalar, type: rest_amount_unsigned, code$: 3, description$: "Unit cost"},
            cost$: {role: attr_scalar, type: rest_amount_unsigned, code$: 4, description$: "Cost"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 5, description$: "Warehouse"},
        } as const satisfies SpecFields<Rest_banquet$inputs>),
    } as const satisfies MdModelClassSpec<Rest_banquet$inputs>
}

export type Rest_number_15_0 = typeof rest_number_15_0
export class rest_number_15_0 extends md_number {
    static folder_$ = "quantities"
    static spec_$: MdModelClassSpec<Rest_number_15_0> = {
        staticFieldValues$: () => ({code$: 209, description$: "Whole units (15,0)", digit_count$: 15, precision$: 0, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_number_15_0>),
    } as const satisfies MdModelClassSpec<Rest_number_15_0>
}

export type Rest_banquet$equipment = typeof rest_banquet$equipment
export class rest_banquet$equipment extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare quantity$: number
    declare remaining$: number
    declare loss$: number
    static spec_$: MdModelClassSpec<Rest_banquet$equipment> = {
        staticFieldValues$: () => ({code$: 210, description$: "Banquet equipment row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_banquet$equipment>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            quantity$: {role: attr_scalar, type: rest_number_15_0, code$: 2, description$: "Quantity"},
            remaining$: {role: attr_scalar, type: rest_number_15_0, code$: 3, description$: "Remaining"},
            loss$: {role: attr_scalar, type: rest_number_15_0, code$: 4, description$: "Loss"},
        } as const satisfies SpecFields<Rest_banquet$equipment>),
    } as const satisfies MdModelClassSpec<Rest_banquet$equipment>
}

export type Rest_norm_unsigned = typeof rest_norm_unsigned
export class rest_norm_unsigned extends md_number {
    static folder_$ = "norms"
    static spec_$: MdModelClassSpec<Rest_norm_unsigned> = {
        staticFieldValues$: () => ({code$: 211, description$: "Nonnegative norm or rate (10,2)", digit_count$: 10, precision$: 2, mode$: sys_number_mode.unsigned$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_norm_unsigned>),
    } as const satisfies MdModelClassSpec<Rest_norm_unsigned>
}

export type Rest_norm = typeof rest_norm
export class rest_norm extends md_number {
    static folder_$ = "norms"
    static spec_$: MdModelClassSpec<Rest_norm> = {
        staticFieldValues$: () => ({code$: 212, description$: "Norm, percentage or hours (10,2)", digit_count$: 10, precision$: 2, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_norm>),
    } as const satisfies MdModelClassSpec<Rest_norm>
}

export type Rest_banquet$staff = typeof rest_banquet$staff
export class rest_banquet$staff extends md_memory_object {
    declare employee$: Ref<rest_person>
    declare position$: Ref<rest_position>
    declare rate$: number
    declare banquet_percent$: number
    static spec_$: MdModelClassSpec<Rest_banquet$staff> = {
        staticFieldValues$: () => ({code$: 213, description$: "Banquet staff row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_banquet$staff>),
        instanceFields$: () => ({
            employee$: {role: attr_ref, type: rest_person, code$: 1, description$: "Employee"},
            position$: {role: attr_ref, type: rest_position, code$: 2, description$: "Position"},
            rate$: {role: attr_scalar, type: rest_norm_unsigned, code$: 3, description$: "Rate"},
            banquet_percent$: {role: attr_scalar, type: rest_norm, code$: 4, description$: "Banquet percent"},
        } as const satisfies SpecFields<Rest_banquet$staff>),
    } as const satisfies MdModelClassSpec<Rest_banquet$staff>
}

export type Rest_banquet$payments = typeof rest_banquet$payments
export class rest_banquet$payments extends md_memory_object {
    declare payment_document$: Ref<rest_cash_in>
    static spec_$: MdModelClassSpec<Rest_banquet$payments> = {
        staticFieldValues$: () => ({code$: 214, description$: "Banquet payments row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_banquet$payments>),
        instanceFields$: () => ({
            payment_document$: {role: attr_ref, type: rest_cash_in, code$: 1, description$: "Payment document"},
        } as const satisfies SpecFields<Rest_banquet$payments>),
    } as const satisfies MdModelClassSpec<Rest_banquet$payments>
}

export type Rest_banquet = typeof rest_banquet
export class rest_banquet extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare currency$: Ref<rest_currency>
    declare event_date$: Date
    declare editor$: Ref<rest_user>
    declare guests$: number
    declare comment$: string
    declare partner$: Ref<rest_partner>
    declare venue$: Ref<rest_venue>
    declare organization$: Ref<rest_organization>
    declare cost_ratio$: number
    declare department$: Ref<rest_department>
    declare enterprise$: Ref<rest_enterprise>
    declare duration$: Date
    declare partner_input$: boolean
    declare planned_cost$: number
    declare discount$: number
    declare status$: Ref<rest_banquet_status>
    declare includes_vat$: boolean
    declare total$: number
    declare banquet_total$: number
    declare apply_vat$: boolean
    declare goods$: attr_table_wrapper<rest_banquet$goods>
    declare inputs$: attr_table_wrapper<rest_banquet$inputs>
    declare equipment$: attr_table_wrapper<rest_banquet$equipment>
    declare staff$: attr_table_wrapper<rest_banquet$staff>
    declare payments$: attr_table_wrapper<rest_banquet$payments>
    static spec_$: MdModelClassSpec<Rest_banquet> = {
        staticFieldValues$: () => ({code$: 215, description$: "Banquet", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.sales_orders$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_banquet>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            currency$: {role: attr_ref, type: rest_currency, code$: 3, description$: "Currency"},
            event_date$: {role: attr_scalar, type: sys_data_time, code$: 4, description$: "Event date"},
            editor$: {role: attr_ref, type: rest_user, code$: 5, description$: "Editor"},
            guests$: {role: attr_scalar, type: sys_number, code$: 6, description$: "Guests"},
            comment$: {role: attr_scalar, type: sys_string, code$: 7, description$: "Comment"},
            partner$: {role: attr_ref, type: rest_partner, code$: 8, description$: "Partner"},
            venue$: {role: attr_ref, type: rest_venue, code$: 9, description$: "Venue"},
            organization$: {role: attr_ref, type: rest_organization, code$: 10, description$: "Legal entity"},
            cost_ratio$: {role: attr_scalar, type: rest_amount, code$: 11, description$: "Cost ratio"},
            department$: {role: attr_ref, type: rest_department, code$: 12, description$: "Department"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 13, description$: "Enterprise"},
            duration$: {role: attr_scalar, type: rest_time, code$: 14, description$: "Duration"},
            partner_input$: {role: attr_scalar, type: sys_bool, code$: 15, description$: "Partner input"},
            planned_cost$: {role: attr_scalar, type: rest_amount, code$: 16, description$: "Planned cost"},
            discount$: {role: attr_scalar, type: rest_amount, code$: 17, description$: "Discount"},
            status$: {role: attr_ref, type: rest_banquet_status, code$: 18, description$: "Status"},
            includes_vat$: {role: attr_scalar, type: sys_bool, code$: 19, description$: "Includes vat"},
            total$: {role: attr_scalar, type: rest_amount, code$: 20, description$: "Total"},
            banquet_total$: {role: attr_scalar, type: rest_amount, code$: 21, description$: "Banquet total"},
            apply_vat$: {role: attr_scalar, type: sys_bool, code$: 22, description$: "Apply vat"},
            goods$: {role: attr_table, type: rest_banquet$goods, code$: 23, description$: "Goods"},
            inputs$: {role: attr_table, type: rest_banquet$inputs, code$: 24, description$: "Inputs"},
            equipment$: {role: attr_table, type: rest_banquet$equipment, code$: 25, description$: "Equipment"},
            staff$: {role: attr_table, type: rest_banquet$staff, code$: 26, description$: "Staff"},
            payments$: {role: attr_table, type: rest_banquet$payments, code$: 27, description$: "Payments"},
        } as const satisfies SpecFields<Rest_banquet>),
    } as const satisfies MdModelClassSpec<Rest_banquet>
}

export type Rest_menu$list = typeof rest_menu$list
export class rest_menu$list extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare price$: number
    declare vat_rate$: Ref<rest_vat_rate>
    declare departments$: attr_table_wrapper<rest_menu$departments>
    static spec_$: MdModelClassSpec<Rest_menu$list> = {
        staticFieldValues$: () => ({code$: 217, description$: "Menu list row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_menu$list>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            price$: {role: attr_scalar, type: rest_amount, code$: 2, description$: "Price"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 3, description$: "Vat rate"},
            departments$: {role: attr_table, type: rest_menu$departments, code$: 4, description$: "Departments"},
        } as const satisfies SpecFields<Rest_menu$list>),
    } as const satisfies MdModelClassSpec<Rest_menu$list>
}

export type Rest_menu$departments = typeof rest_menu$departments
export class rest_menu$departments extends md_memory_object {
    declare price$: number
    declare vat_rate$: Ref<rest_vat_rate>
    declare department$: Ref<rest_department>
    static spec_$: MdModelClassSpec<Rest_menu$departments> = {
        staticFieldValues$: () => ({code$: 218, description$: "Menu departments row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_menu$departments>),
        instanceFields$: () => ({
            price$: {role: attr_scalar, type: rest_amount, code$: 2, description$: "Price"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 3, description$: "Vat rate"},
            department$: {role: attr_ref, type: rest_department, code$: 4, description$: "Department"},
        } as const satisfies SpecFields<Rest_menu$departments>),
    } as const satisfies MdModelClassSpec<Rest_menu$departments>
}

export type Rest_menu = typeof rest_menu
export class rest_menu extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare editor$: Ref<rest_user>
    declare till$: Ref<rest_till>
    declare comment$: string
    declare partner$: Ref<rest_partner>
    declare enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    declare list$: attr_table_wrapper<rest_menu$list>
    static spec_$: MdModelClassSpec<Rest_menu> = {
        staticFieldValues$: () => ({code$: 219, description$: "Menu", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.sales_catalogs$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_menu>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            editor$: {role: attr_ref, type: rest_user, code$: 3, description$: "Editor"},
            till$: {role: attr_ref, type: rest_till, code$: 4, description$: "Till"},
            comment$: {role: attr_scalar, type: sys_string, code$: 5, description$: "Comment"},
            partner$: {role: attr_ref, type: rest_partner, code$: 6, description$: "Partner"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 7, description$: "Enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 8, description$: "Department"},
            list$: {role: attr_table, type: rest_menu$list, code$: 9, description$: "List"},
        } as const satisfies SpecFields<Rest_menu>),
    } as const satisfies MdModelClassSpec<Rest_menu>
}

export type Rest_cash_plan$income = typeof rest_cash_plan$income
export class rest_cash_plan$income extends md_memory_object {
    declare cash_flow_item$: Ref<rest_cash_flow_item>
    declare amount$: number
    static spec_$: MdModelClassSpec<Rest_cash_plan$income> = {
        staticFieldValues$: () => ({code$: 220, description$: "Cash plan income row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_plan$income>),
        instanceFields$: () => ({
            cash_flow_item$: {role: attr_ref, type: rest_cash_flow_item, code$: 1, description$: "Cash flow item"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 2, description$: "Amount"},
        } as const satisfies SpecFields<Rest_cash_plan$income>),
    } as const satisfies MdModelClassSpec<Rest_cash_plan$income>
}

export type Rest_cash_plan$expenditure = typeof rest_cash_plan$expenditure
export class rest_cash_plan$expenditure extends md_memory_object {
    declare cash_flow_item$: Ref<rest_cash_flow_item>
    declare amount$: number
    static spec_$: MdModelClassSpec<Rest_cash_plan$expenditure> = {
        staticFieldValues$: () => ({code$: 221, description$: "Cash plan expenditure row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_plan$expenditure>),
        instanceFields$: () => ({
            cash_flow_item$: {role: attr_ref, type: rest_cash_flow_item, code$: 1, description$: "Cash flow item"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 2, description$: "Amount"},
        } as const satisfies SpecFields<Rest_cash_plan$expenditure>),
    } as const satisfies MdModelClassSpec<Rest_cash_plan$expenditure>
}

export type Rest_cash_plan = typeof rest_cash_plan
export class rest_cash_plan extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare comment$: string
    declare interval$: Ref<rest_planning_interval>
    declare plan_start$: Date
    declare enterprise$: Ref<rest_enterprise>
    declare author$: Ref<rest_user>
    declare editor$: Ref<rest_user>
    declare total$: number
    declare income$: attr_table_wrapper<rest_cash_plan$income>
    declare expenditure$: attr_table_wrapper<rest_cash_plan$expenditure>
    static spec_$: MdModelClassSpec<Rest_cash_plan> = {
        staticFieldValues$: () => ({code$: 222, description$: "Cash plan", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.finance_documents$, codes_periodicity$: sys_codes_periodicity.non_periodical$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_plan>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_9},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            comment$: {role: attr_scalar, type: sys_string, code$: 2, description$: "Comment"},
            interval$: {role: attr_ref, type: rest_planning_interval, code$: 3, description$: "Interval"},
            plan_start$: {role: attr_scalar, type: rest_date, code$: 4, description$: "Plan start"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 5, description$: "Enterprise"},
            author$: {role: attr_ref, type: rest_user, code$: 6, description$: "Author"},
            editor$: {role: attr_ref, type: rest_user, code$: 7, description$: "Editor"},
            total$: {role: attr_scalar, type: rest_amount, code$: 8, description$: "Total"},
            income$: {role: attr_table, type: rest_cash_plan$income, code$: 9, description$: "Income"},
            expenditure$: {role: attr_table, type: rest_cash_plan$expenditure, code$: 10, description$: "Expenditure"},
        } as const satisfies SpecFields<Rest_cash_plan>),
    } as const satisfies MdModelClassSpec<Rest_cash_plan>
}

export type Rest_profit_plan$income = typeof rest_profit_plan$income
export class rest_profit_plan$income extends md_memory_object {
    declare income_item$: Ref<rest_income_item>
    declare amount$: number
    static spec_$: MdModelClassSpec<Rest_profit_plan$income> = {
        staticFieldValues$: () => ({code$: 223, description$: "Profit plan income row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_profit_plan$income>),
        instanceFields$: () => ({
            income_item$: {role: attr_ref, type: rest_income_item, code$: 1, description$: "Income item"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 2, description$: "Amount"},
        } as const satisfies SpecFields<Rest_profit_plan$income>),
    } as const satisfies MdModelClassSpec<Rest_profit_plan$income>
}

export type Rest_profit_plan$expenditure = typeof rest_profit_plan$expenditure
export class rest_profit_plan$expenditure extends md_memory_object {
    declare expense_item$: Ref<rest_expense_item>
    declare amount$: number
    static spec_$: MdModelClassSpec<Rest_profit_plan$expenditure> = {
        staticFieldValues$: () => ({code$: 224, description$: "Profit plan expenditure row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_profit_plan$expenditure>),
        instanceFields$: () => ({
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 1, description$: "Expense item"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 2, description$: "Amount"},
        } as const satisfies SpecFields<Rest_profit_plan$expenditure>),
    } as const satisfies MdModelClassSpec<Rest_profit_plan$expenditure>
}

export type Rest_profit_plan = typeof rest_profit_plan
export class rest_profit_plan extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare plan_start$: Date
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare interval$: Ref<rest_planning_interval>
    declare department$: Ref<rest_department>
    declare enterprise$: Ref<rest_enterprise>
    declare total$: number
    declare income$: attr_table_wrapper<rest_profit_plan$income>
    declare expenditure$: attr_table_wrapper<rest_profit_plan$expenditure>
    static spec_$: MdModelClassSpec<Rest_profit_plan> = {
        staticFieldValues$: () => ({code$: 225, description$: "Profit plan", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.finance_documents$, codes_periodicity$: sys_codes_periodicity.non_periodical$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_profit_plan>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_9},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            plan_start$: {role: attr_scalar, type: rest_date, code$: 3, description$: "Plan start"},
            editor$: {role: attr_ref, type: rest_user, code$: 4, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 5, description$: "Comment"},
            interval$: {role: attr_ref, type: rest_planning_interval, code$: 6, description$: "Interval"},
            department$: {role: attr_ref, type: rest_department, code$: 7, description$: "Department"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 8, description$: "Enterprise"},
            total$: {role: attr_scalar, type: rest_amount, code$: 9, description$: "Total"},
            income$: {role: attr_table, type: rest_profit_plan$income, code$: 10, description$: "Income"},
            expenditure$: {role: attr_table, type: rest_profit_plan$expenditure, code$: 11, description$: "Expenditure"},
        } as const satisfies SpecFields<Rest_profit_plan>),
    } as const satisfies MdModelClassSpec<Rest_profit_plan>
}

export type Rest_sku_or_partner_sku = typeof rest_sku_or_partner_sku
export class rest_sku_or_partner_sku extends md_ref_union {
    declare static types$: (typeof rest_sku | typeof rest_partner_sku)
    static spec_$: MdModelClassSpec<Rest_sku_or_partner_sku> = {
        staticFieldValues$: () => ({code$: 226, description$: "Item or supplier item", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_sku_or_partner_sku>),
        types$: () => ([rest_sku, rest_partner_sku] as const satisfies SpecTypes<Rest_sku_or_partner_sku>),
    } as const satisfies MdModelClassSpec<Rest_sku_or_partner_sku>
}

export type Rest_supplier_prices$goods = typeof rest_supplier_prices$goods
export class rest_supplier_prices$goods extends md_memory_object {
    declare partner_sku$: RU<typeof rest_sku_or_partner_sku>
    declare partner_unit$: Ref<rest_uom>
    declare gross_price$: number
    declare net_price$: number
    static spec_$: MdModelClassSpec<Rest_supplier_prices$goods> = {
        staticFieldValues$: () => ({code$: 227, description$: "Supplier prices goods row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_supplier_prices$goods>),
        instanceFields$: () => ({
            partner_sku$: {role: attr_ref_union, type: rest_sku_or_partner_sku, code$: 1, description$: "Partner sku"},
            partner_unit$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Partner unit"},
            gross_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 3, description$: "Gross price"},
            net_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 4, description$: "Net price"},
        } as const satisfies SpecFields<Rest_supplier_prices$goods>),
    } as const satisfies MdModelClassSpec<Rest_supplier_prices$goods>
}

export type Rest_supplier_prices = typeof rest_supplier_prices
export class rest_supplier_prices extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare partner$: Ref<rest_partner>
    declare partner_input$: boolean
    declare price_includes_vat$: boolean
    declare goods$: attr_table_wrapper<rest_supplier_prices$goods>
    static spec_$: MdModelClassSpec<Rest_supplier_prices> = {
        staticFieldValues$: () => ({code$: 228, description$: "Supplier prices", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.inventory_catalogs$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_supplier_prices>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            editor$: {role: attr_ref, type: rest_user, code$: 3, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 4, description$: "Comment"},
            partner$: {role: attr_ref, type: rest_partner, code$: 5, description$: "Partner"},
            partner_input$: {role: attr_scalar, type: sys_bool, code$: 6, description$: "Partner input"},
            price_includes_vat$: {role: attr_scalar, type: sys_bool, code$: 7, description$: "Price includes vat"},
            goods$: {role: attr_table, type: rest_supplier_prices$goods, code$: 8, description$: "Goods"},
        } as const satisfies SpecFields<Rest_supplier_prices>),
    } as const satisfies MdModelClassSpec<Rest_supplier_prices>
}

export type Rest_hiring$employees = typeof rest_hiring$employees
export class rest_hiring$employees extends md_memory_object {
    declare person$: Ref<rest_person>
    declare position$: Ref<rest_position>
    declare hourly_rate$: number
    declare salary$: number
    declare employee_number$: string
    declare bonus_scale$: Ref<rest_bonus_scale>
    static spec_$: MdModelClassSpec<Rest_hiring$employees> = {
        staticFieldValues$: () => ({code$: 229, description$: "Hiring employees row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_hiring$employees>),
        instanceFields$: () => ({
            person$: {role: attr_ref, type: rest_person, code$: 1, description$: "Person"},
            position$: {role: attr_ref, type: rest_position, code$: 2, description$: "Position"},
            hourly_rate$: {role: attr_scalar, type: rest_rate, code$: 3, description$: "Hourly rate"},
            salary$: {role: attr_scalar, type: rest_amount, code$: 4, description$: "Salary"},
            employee_number$: {role: attr_scalar, type: rest_text_10, code$: 5, description$: "Employee number"},
            bonus_scale$: {role: attr_ref, type: rest_bonus_scale, code$: 6, description$: "Bonus scale"},
        } as const satisfies SpecFields<Rest_hiring$employees>),
    } as const satisfies MdModelClassSpec<Rest_hiring$employees>
}

export type Rest_hiring = typeof rest_hiring
export class rest_hiring extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare external_staff$: boolean
    declare hire_date$: Date
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare partner$: Ref<rest_partner>
    declare department$: Ref<rest_department>
    declare enterprise$: Ref<rest_enterprise>
    declare person$: Ref<rest_person>
    declare employees$: attr_table_wrapper<rest_hiring$employees>
    static spec_$: MdModelClassSpec<Rest_hiring> = {
        staticFieldValues$: () => ({code$: 230, description$: "Hiring", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.personnel_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_hiring>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            external_staff$: {role: attr_scalar, type: sys_bool, code$: 3, description$: "External staff"},
            hire_date$: {role: attr_scalar, type: rest_date, code$: 4, description$: "Hire date"},
            editor$: {role: attr_ref, type: rest_user, code$: 5, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 6, description$: "Comment"},
            partner$: {role: attr_ref, type: rest_partner, code$: 7, description$: "Partner"},
            department$: {role: attr_ref, type: rest_department, code$: 8, description$: "Department"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 9, description$: "Enterprise"},
            person$: {role: attr_ref, type: rest_person, code$: 10, description$: "Person"},
            employees$: {role: attr_table, type: rest_hiring$employees, code$: 11, description$: "Employees"},
        } as const satisfies SpecFields<Rest_hiring>),
    } as const satisfies MdModelClassSpec<Rest_hiring>
}

export type Rest_inspection$employees = typeof rest_inspection$employees
export class rest_inspection$employees extends md_memory_object {
    declare employee$: Ref<rest_person>
    declare inspection$: Ref<rest_staff_check>
    declare inspection_date$: Date
    declare expiration$: Date
    static spec_$: MdModelClassSpec<Rest_inspection$employees> = {
        staticFieldValues$: () => ({code$: 231, description$: "Inspection employees row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_inspection$employees>),
        instanceFields$: () => ({
            employee$: {role: attr_ref, type: rest_person, code$: 1, description$: "Employee"},
            inspection$: {role: attr_ref, type: rest_staff_check, code$: 2, description$: "Inspection"},
            inspection_date$: {role: attr_scalar, type: rest_date, code$: 3, description$: "Inspection date"},
            expiration$: {role: attr_scalar, type: rest_date, code$: 4, description$: "Expiration"},
        } as const satisfies SpecFields<Rest_inspection$employees>),
    } as const satisfies MdModelClassSpec<Rest_inspection$employees>
}

export type Rest_inspection = typeof rest_inspection
export class rest_inspection extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare enterprise$: Ref<rest_enterprise>
    declare author$: Ref<rest_user>
    declare comment$: string
    declare editor$: Ref<rest_user>
    declare employees$: attr_table_wrapper<rest_inspection$employees>
    static spec_$: MdModelClassSpec<Rest_inspection> = {
        staticFieldValues$: () => ({code$: 232, description$: "Inspection", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.personnel_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_inspection>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"},
            author$: {role: attr_ref, type: rest_user, code$: 3, description$: "Author"},
            comment$: {role: attr_scalar, type: sys_string, code$: 4, description$: "Comment"},
            editor$: {role: attr_ref, type: rest_user, code$: 5, description$: "Editor"},
            employees$: {role: attr_table, type: rest_inspection$employees, code$: 6, description$: "Employees"},
        } as const satisfies SpecFields<Rest_inspection>),
    } as const satisfies MdModelClassSpec<Rest_inspection>
}

export type Rest_timesheet$hours = typeof rest_timesheet$hours
export class rest_timesheet$hours extends md_memory_object {
    declare date$: Date
    declare hours$: number
    static spec_$: MdModelClassSpec<Rest_timesheet$hours> = {
        staticFieldValues$: () => ({code$: 433, description$: "Timesheet hours", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_timesheet$hours>),
        instanceFields$: () => ({
            date$: {role: attr_scalar, type: rest_date, code$: 1},
            hours$: {role: attr_scalar, type: rest_hours, code$: 2, description$: "Hours"},
        } as const satisfies SpecFields<Rest_timesheet$hours>),
    } as const satisfies MdModelClassSpec<Rest_timesheet$hours>
}

export type Rest_timesheet$days = typeof rest_timesheet$days
export class rest_timesheet$days extends md_memory_object {
    declare employee$: Ref<rest_person>
    declare position$: Ref<rest_position>
    declare norm$: number
    declare hours$: attr_table_wrapper<rest_timesheet$hours>
    static spec_$: MdModelClassSpec<Rest_timesheet$days> = {
        staticFieldValues$: () => ({code$: 234, description$: "Timesheet days row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_timesheet$days>),
        instanceFields$: () => ({
            employee$: {role: attr_ref, type: rest_person, code$: 1, description$: "Employee"},
            position$: {role: attr_ref, type: rest_position, code$: 2, description$: "Position"},
            norm$: {role: attr_scalar, type: rest_norm_unsigned, code$: 3, description$: "Norm"},
            hours$: {role: attr_table, type: rest_timesheet$hours, code$: 35, description$: "Hours"},
        } as const satisfies SpecFields<Rest_timesheet$days>),
    } as const satisfies MdModelClassSpec<Rest_timesheet$days>
}

export type Rest_timesheet = typeof rest_timesheet
export class rest_timesheet extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare department$: Ref<rest_department>
    declare enterprise$: Ref<rest_enterprise>
    declare days$: attr_table_wrapper<rest_timesheet$days>
    static spec_$: MdModelClassSpec<Rest_timesheet> = {
        staticFieldValues$: () => ({code$: 235, description$: "Timesheet", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.personnel_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_timesheet>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            editor$: {role: attr_ref, type: rest_user, code$: 4, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 5, description$: "Comment"},
            department$: {role: attr_ref, type: rest_department, code$: 6, description$: "Department"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 7, description$: "Enterprise"},
            days$: {role: attr_table, type: rest_timesheet$days, code$: 8, description$: "Days"},
        } as const satisfies SpecFields<Rest_timesheet>),
    } as const satisfies MdModelClassSpec<Rest_timesheet>
}

export type Rest_recipe$ingredients = typeof rest_recipe$ingredients
export class rest_recipe$ingredients extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    declare processing_one$: number
    declare net_weight$: number
    declare processing_two$: number
    declare yield_quantity$: number
    declare yield_weight$: number
    declare cost_percent$: number
    static spec_$: MdModelClassSpec<Rest_recipe$ingredients> = {
        staticFieldValues$: () => ({code$: 237, description$: "Recipe ingredients row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_recipe$ingredients>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            uom$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 3, description$: "Quantity"},
            processing_one$: {role: attr_scalar, type: rest_norm, code$: 4, description$: "Processing one"},
            net_weight$: {role: attr_scalar, type: rest_quantity, code$: 5, description$: "Net weight"},
            processing_two$: {role: attr_scalar, type: rest_norm, code$: 6, description$: "Processing two"},
            yield_quantity$: {role: attr_scalar, type: rest_quantity, code$: 7, description$: "Yield quantity"},
            yield_weight$: {role: attr_scalar, type: rest_quantity, code$: 8, description$: "Yield weight"},
            cost_percent$: {role: attr_scalar, type: rest_norm, code$: 9, description$: "Cost percent"},
        } as const satisfies SpecFields<Rest_recipe$ingredients>),
    } as const satisfies MdModelClassSpec<Rest_recipe$ingredients>
}

export type Rest_recipe = typeof rest_recipe
export class rest_recipe extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare sku$: Ref<rest_sku>
    declare uom$: Ref<rest_uom>
    declare input_norm$: number
    declare input_weight$: number
    declare method$: string
    declare reverse_conversion$: boolean
    declare disassembly$: boolean
    declare print_enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    declare print_organization$: Ref<rest_organization>
    declare print_warehouse$: Ref<rest_warehouse>
    declare estimator$: Ref<rest_person>
    declare supervisor$: Ref<rest_person>
    declare comment$: string
    declare author$: Ref<rest_user>
    declare editor$: Ref<rest_user>
    declare print_date$: Date
    declare ingredients$: attr_table_wrapper<rest_recipe$ingredients>
    static spec_$: MdModelClassSpec<Rest_recipe> = {
        staticFieldValues$: () => ({code$: 238, description$: "Recipe", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.production_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_recipe>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            sku$: {role: attr_ref, type: rest_sku, code$: 2, description$: "Sku"},
            uom$: {role: attr_ref, type: rest_uom, code$: 3, description$: "Uom"},
            input_norm$: {role: attr_scalar, type: rest_quantity, code$: 4, description$: "Input norm"},
            input_weight$: {role: attr_scalar, type: rest_quantity, code$: 5, description$: "Input weight"},
            method$: {role: attr_scalar, type: sys_string, code$: 6, description$: "Method"},
            reverse_conversion$: {role: attr_scalar, type: sys_bool, code$: 7, description$: "Reverse conversion"},
            disassembly$: {role: attr_scalar, type: sys_bool, code$: 8, description$: "Disassembly"},
            print_enterprise$: {role: attr_ref, type: rest_enterprise, code$: 9, description$: "Print enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 10, description$: "Department"},
            print_organization$: {role: attr_ref, type: rest_organization, code$: 11, description$: "Print legal entity"},
            print_warehouse$: {role: attr_ref, type: rest_warehouse, code$: 12, description$: "Print warehouse"},
            estimator$: {role: attr_ref, type: rest_person, code$: 13, description$: "Estimator"},
            supervisor$: {role: attr_ref, type: rest_person, code$: 14, description$: "Supervisor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 15, description$: "Comment"},
            author$: {role: attr_ref, type: rest_user, code$: 16, description$: "Author"},
            editor$: {role: attr_ref, type: rest_user, code$: 17, description$: "Editor"},
            print_date$: {role: attr_scalar, type: rest_date, code$: 18, description$: "Print date"},
            ingredients$: {role: attr_table, type: rest_recipe$ingredients, code$: 19, description$: "Ingredients"},
        } as const satisfies SpecFields<Rest_recipe>),
    } as const satisfies MdModelClassSpec<Rest_recipe>
}

export type Rest_dismissal$employees = typeof rest_dismissal$employees
export class rest_dismissal$employees extends md_memory_object {
    declare person$: Ref<rest_person>
    declare position$: Ref<rest_position>
    static spec_$: MdModelClassSpec<Rest_dismissal$employees> = {
        staticFieldValues$: () => ({code$: 239, description$: "Dismissal employees row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_dismissal$employees>),
        instanceFields$: () => ({
            position$: {role: attr_ref, type: rest_position, code$: 2, description$: "Position"},
            person$: {role: attr_ref, type: rest_person, code$: 1, description$: "Person"},
        } as const satisfies SpecFields<Rest_dismissal$employees>),
    } as const satisfies MdModelClassSpec<Rest_dismissal$employees>
}

export type Rest_dismissal = typeof rest_dismissal
export class rest_dismissal extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    declare person$: Ref<rest_person>
    declare dismissal_date$: Date
    declare comment$: string
    declare author$: Ref<rest_user>
    declare editor$: Ref<rest_user>
    declare employees$: attr_table_wrapper<rest_dismissal$employees>
    static spec_$: MdModelClassSpec<Rest_dismissal> = {
        staticFieldValues$: () => ({code$: 240, description$: "Dismissal", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.personnel_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_dismissal>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 3, description$: "Department"},
            person$: {role: attr_ref, type: rest_person, code$: 4, description$: "Person"},
            dismissal_date$: {role: attr_scalar, type: rest_date, code$: 5, description$: "Dismissal date"},
            comment$: {role: attr_scalar, type: sys_string, code$: 6, description$: "Comment"},
            author$: {role: attr_ref, type: rest_user, code$: 7, description$: "Author"},
            editor$: {role: attr_ref, type: rest_user, code$: 8, description$: "Editor"},
            employees$: {role: attr_table, type: rest_dismissal$employees, code$: 9, description$: "Employees"},
        } as const satisfies SpecFields<Rest_dismissal>),
    } as const satisfies MdModelClassSpec<Rest_dismissal>
}

export type Rest_active_recipe = typeof rest_active_recipe
export class rest_active_recipe extends md_info_register {
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: Ref<rest_recipe>
    declare recipe$: Ref<rest_recipe>
    declare sku$: Ref<rest_sku>
    static spec_$: MdModelClassSpec<Rest_active_recipe> = {
        staticFieldValues$: () => ({code$: 241, description$: "Active recipe", route_path$: "-", sub_system$: rest_subsystems.production_registers$, periodicity$: sys_info_register_periodicity.day$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_active_recipe>),
        instanceFields$: () => ({
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_recipe},
            recipe$: {role: attr_ref, type: rest_recipe, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Recipe"},
            sku$: {role: attr_ref, type: rest_sku, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Sku"},
        } as const satisfies SpecFields<Rest_active_recipe>),
    } as const satisfies MdModelClassSpec<Rest_active_recipe>
}

export type Rest_customer_bank = typeof rest_customer_bank
export class rest_customer_bank extends md_independent_info_register {
    declare expense_item$: Ref<rest_expense_item>
    declare department$: Ref<rest_department>
    declare commission_rate$: number
    declare enterprise$: Ref<rest_enterprise>
    declare bank_account$: Ref<rest_bank_account>
    static spec_$: MdModelClassSpec<Rest_customer_bank> = {
        staticFieldValues$: () => ({code$: 243, description$: "Customer bank", route_path$: "-", sub_system$: rest_subsystems.money_registers$, periodicity$: sys_info_register_periodicity.nonperiodic$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_customer_bank>),
        instanceFields$: () => ({
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Expense item"},
            department$: {role: attr_ref, type: rest_department, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Department"},
            commission_rate$: {role: attr_scalar, type: rest_norm, code$: 3, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Commission rate"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            bank_account$: {role: attr_ref, type: rest_bank_account, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Bank account"},
        } as const satisfies SpecFields<Rest_customer_bank>),
    } as const satisfies MdModelClassSpec<Rest_customer_bank>
}

export type Rest_expense_bank = typeof rest_expense_bank
export class rest_expense_bank extends md_independent_info_register {
    declare department$: Ref<rest_department>
    declare expense_item$: Ref<rest_expense_item>
    declare cash_item$: Ref<rest_cash_flow_item>
    declare bank_account$: Ref<rest_bank_account>
    static spec_$: MdModelClassSpec<Rest_expense_bank> = {
        staticFieldValues$: () => ({code$: 244, description$: "Expense bank", route_path$: "-", sub_system$: rest_subsystems.money_registers$, periodicity$: sys_info_register_periodicity.nonperiodic$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_expense_bank>),
        instanceFields$: () => ({
            department$: {role: attr_ref, type: rest_department, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Department"},
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Expense item"},
            cash_item$: {role: attr_ref, type: rest_cash_flow_item, code$: 3, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Cash item"},
            bank_account$: {role: attr_ref, type: rest_bank_account, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Bank account"},
        } as const satisfies SpecFields<Rest_expense_bank>),
    } as const satisfies MdModelClassSpec<Rest_expense_bank>
}

export type Rest_advance_bank = typeof rest_advance_bank
export class rest_advance_bank extends md_independent_info_register {
    declare person$: Ref<rest_person>
    declare enterprise$: Ref<rest_enterprise>
    declare bank_account$: Ref<rest_bank_account>
    static spec_$: MdModelClassSpec<Rest_advance_bank> = {
        staticFieldValues$: () => ({code$: 245, description$: "Advance bank", route_path$: "-", sub_system$: rest_subsystems.money_registers$, periodicity$: sys_info_register_periodicity.nonperiodic$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_advance_bank>),
        instanceFields$: () => ({
            person$: {role: attr_ref, type: rest_person, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Person"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            bank_account$: {role: attr_ref, type: rest_bank_account, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Bank account"},
        } as const satisfies SpecFields<Rest_advance_bank>),
    } as const satisfies MdModelClassSpec<Rest_advance_bank>
}

export type Rest_sku_weight = typeof rest_sku_weight
export class rest_sku_weight extends md_info_register {
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: Ref<rest_recipe>
    declare weight$: number
    declare sku$: Ref<rest_sku>
    static spec_$: MdModelClassSpec<Rest_sku_weight> = {
        staticFieldValues$: () => ({code$: 246, description$: "Sku weight", route_path$: "-", sub_system$: rest_subsystems.inventory_registers$, periodicity$: sys_info_register_periodicity.day$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_sku_weight>),
        instanceFields$: () => ({
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_recipe},
            weight$: {role: attr_scalar, type: rest_quantity, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Weight"},
            sku$: {role: attr_ref, type: rest_sku, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Sku"},
        } as const satisfies SpecFields<Rest_sku_weight>),
    } as const satisfies MdModelClassSpec<Rest_sku_weight>
}

export type Rest_import_log = typeof rest_import_log
export class rest_import_log extends md_independent_info_register {
    declare period$: Date
    declare import_date$: Date
    declare message$: string
    declare external_system$: Ref<rest_external_system>
    static spec_$: MdModelClassSpec<Rest_import_log> = {
        staticFieldValues$: () => ({code$: 247, description$: "Import log", route_path$: "-", sub_system$: rest_subsystems.administration_exchange$, periodicity$: sys_info_register_periodicity.second$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_import_log>),
        instanceFields$: () => ({
            period$: {role: attr_standard, type: sys_timestamp},
            import_date$: {role: attr_scalar, type: rest_date, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Import date"},
            message$: {role: attr_scalar, type: sys_string, code$: 2, description$: "Message"},
            external_system$: {role: attr_ref, type: rest_external_system, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "External system"},
        } as const satisfies SpecFields<Rest_import_log>),
    } as const satisfies MdModelClassSpec<Rest_import_log>
}

export type Rest_production_map = typeof rest_production_map
export class rest_production_map extends md_independent_info_register {
    declare warehouse$: Ref<rest_warehouse>
    declare output_method$: Ref<rest_output_operation>
    declare enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    declare preparation_type$: Ref<rest_preparation_type>
    static spec_$: MdModelClassSpec<Rest_production_map> = {
        staticFieldValues$: () => ({code$: 248, description$: "Production map", route_path$: "-", sub_system$: rest_subsystems.production_catalogs$, periodicity$: sys_info_register_periodicity.nonperiodic$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_production_map>),
        instanceFields$: () => ({
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Warehouse"},
            output_method$: {role: attr_ref, type: rest_output_operation, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Output method"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Department"},
            preparation_type$: {role: attr_ref, type: rest_preparation_type, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Preparation type"},
        } as const satisfies SpecFields<Rest_production_map>),
    } as const satisfies MdModelClassSpec<Rest_production_map>
}

export type Rest_employee_card = typeof rest_employee_card
export class rest_employee_card extends md_independent_info_register {
    declare name$: string
    declare employee$: Ref<rest_person>
    declare position$: Ref<rest_position>
    declare enterprise$: Ref<rest_enterprise>
    declare external_code$: string
    static spec_$: MdModelClassSpec<Rest_employee_card> = {
        staticFieldValues$: () => ({code$: 249, description$: "Employee card", route_path$: "-", sub_system$: rest_subsystems.personnel_catalogs$, periodicity$: sys_info_register_periodicity.nonperiodic$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_employee_card>),
        instanceFields$: () => ({
            name$: {role: attr_scalar, type: sys_string100, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Name"},
            employee$: {role: attr_ref, type: rest_person, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Employee"},
            position$: {role: attr_ref, type: rest_position, code$: 3, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Position"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            external_code$: {role: attr_scalar, type: rest_text_20, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "External code"},
        } as const satisfies SpecFields<Rest_employee_card>),
    } as const satisfies MdModelClassSpec<Rest_employee_card>
}

export type Rest_text_200 = typeof rest_text_200
export class rest_text_200 extends md_string {
    static spec_$: MdModelClassSpec<Rest_text_200> = {
        staticFieldValues$: () => ({code$: 250, description$: "Barcode or license number (200)", length$: 200, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_text_200>),
    } as const satisfies MdModelClassSpec<Rest_text_200>
}

export type Rest_alcohol_license = typeof rest_alcohol_license
export class rest_alcohol_license extends md_independent_info_register {
    declare period$: Date
    declare end_date$: Date
    declare issuer$: string
    declare license_series$: string
    declare license_number$: string
    declare supplier$: Ref<rest_partner>
    declare license_type$: Ref<rest_license_type>
    static spec_$: MdModelClassSpec<Rest_alcohol_license> = {
        staticFieldValues$: () => ({code$: 251, description$: "Alcohol license", route_path$: "-", sub_system$: rest_subsystems.inventory_registers$, periodicity$: sys_info_register_periodicity.day$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_alcohol_license>),
        instanceFields$: () => ({
            period$: {role: attr_standard, type: sys_timestamp},
            end_date$: {role: attr_scalar, type: rest_date, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "End date"},
            issuer$: {role: attr_scalar, type: rest_text_255, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Issuer"},
            license_series$: {role: attr_scalar, type: rest_text_10, code$: 3, info_register_kind$: sys_info_register_field_kind.resource$, description$: "License series"},
            license_number$: {role: attr_scalar, type: rest_text_200, code$: 4, info_register_kind$: sys_info_register_field_kind.resource$, description$: "License number"},
            supplier$: {role: attr_ref, type: rest_partner, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Supplier"},
            license_type$: {role: attr_ref, type: rest_license_type, code$: 6, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "License type"},
        } as const satisfies SpecFields<Rest_alcohol_license>),
    } as const satisfies MdModelClassSpec<Rest_alcohol_license>
}

export type Rest_mobile_report = typeof rest_mobile_report
export class rest_mobile_report extends md_independent_info_register {
    declare content$: Ref<rest_report_content>
    declare settings$: string
    declare drilldown$: string
    declare kind$: Ref<rest_report_type>
    declare recipient$: string
    static spec_$: MdModelClassSpec<Rest_mobile_report> = {
        staticFieldValues$: () => ({code$: 252, description$: "Mobile report", route_path$: "-", sub_system$: rest_subsystems.administration_exchange$, periodicity$: sys_info_register_periodicity.nonperiodic$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_mobile_report>),
        instanceFields$: () => ({
            content$: {role: attr_ref, type: rest_report_content, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Content"},
            settings$: {role: attr_scalar, type: sys_string, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Settings"},
            drilldown$: {role: attr_scalar, type: sys_string, code$: 4, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Drilldown"},
            kind$: {role: attr_ref, type: rest_report_type, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Kind"},
            recipient$: {role: attr_scalar, type: sys_string100, code$: 6, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Recipient"},
        } as const satisfies SpecFields<Rest_mobile_report>),
    } as const satisfies MdModelClassSpec<Rest_mobile_report>
}

export type Rest_customer_account = typeof rest_customer_account
export class rest_customer_account extends md_independent_info_register {
    declare expense_item$: Ref<rest_expense_item>
    declare department$: Ref<rest_department>
    declare commission_rate$: number
    declare enterprise$: Ref<rest_enterprise>
    declare account_number$: string
    declare bank_identifier$: string
    static spec_$: MdModelClassSpec<Rest_customer_account> = {
        staticFieldValues$: () => ({code$: 254, description$: "Customer account", route_path$: "-", sub_system$: rest_subsystems.money_registers$, periodicity$: sys_info_register_periodicity.nonperiodic$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_customer_account>),
        instanceFields$: () => ({
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Expense item"},
            department$: {role: attr_ref, type: rest_department, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Department"},
            commission_rate$: {role: attr_scalar, type: rest_amount, code$: 3, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Commission rate"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            account_number$: {role: attr_scalar, type: rest_text_20, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Account number"},
            bank_identifier$: {role: attr_scalar, type: rest_text_9, code$: 6, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Bank identifier"},
        } as const satisfies SpecFields<Rest_customer_account>),
    } as const satisfies MdModelClassSpec<Rest_customer_account>
}

export type Rest_expense_account = typeof rest_expense_account
export class rest_expense_account extends md_independent_info_register {
    declare expense_item$: Ref<rest_expense_item>
    declare department$: Ref<rest_department>
    declare cash_item$: Ref<rest_cash_flow_item>
    declare enterprise$: Ref<rest_enterprise>
    declare account_number$: string
    declare bank_identifier$: string
    static spec_$: MdModelClassSpec<Rest_expense_account> = {
        staticFieldValues$: () => ({code$: 255, description$: "Expense account", route_path$: "-", sub_system$: rest_subsystems.money_registers$, periodicity$: sys_info_register_periodicity.nonperiodic$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_expense_account>),
        instanceFields$: () => ({
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Expense item"},
            department$: {role: attr_ref, type: rest_department, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Department"},
            cash_item$: {role: attr_ref, type: rest_cash_flow_item, code$: 3, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Cash item"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            account_number$: {role: attr_scalar, type: rest_text_20, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Account number"},
            bank_identifier$: {role: attr_scalar, type: rest_text_9, code$: 6, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Bank identifier"},
        } as const satisfies SpecFields<Rest_expense_account>),
    } as const satisfies MdModelClassSpec<Rest_expense_account>
}

export type Rest_labor_norm = typeof rest_labor_norm
export class rest_labor_norm extends md_info_register {
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: Ref<rest_timesheet>
    declare norm$: number
    declare enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    declare employee$: Ref<rest_person>
    declare position$: Ref<rest_position>
    static spec_$: MdModelClassSpec<Rest_labor_norm> = {
        staticFieldValues$: () => ({code$: 257, description$: "Labor norm", route_path$: "-", sub_system$: rest_subsystems.personnel_registers$, periodicity$: sys_info_register_periodicity.month$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_labor_norm>),
        instanceFields$: () => ({
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_timesheet},
            norm$: {role: attr_scalar, type: rest_norm, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Norm"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Department"},
            employee$: {role: attr_ref, type: rest_person, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Employee"},
            position$: {role: attr_ref, type: rest_position, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Position"},
        } as const satisfies SpecFields<Rest_labor_norm>),
    } as const satisfies MdModelClassSpec<Rest_labor_norm>
}

export type Rest_staffing = typeof rest_staffing
export class rest_staffing extends md_independent_info_register {
    declare period$: Date
    declare employee$: Ref<rest_person>
    declare position$: Ref<rest_position>
    declare shift_type$: Ref<rest_shift_type>
    declare enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    static spec_$: MdModelClassSpec<Rest_staffing> = {
        staticFieldValues$: () => ({code$: 258, description$: "Staffing", route_path$: "-", sub_system$: rest_subsystems.personnel_registers$, periodicity$: sys_info_register_periodicity.day$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_staffing>),
        instanceFields$: () => ({
            period$: {role: attr_standard, type: sys_timestamp},
            employee$: {role: attr_ref, type: rest_person, code$: 1, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Employee"},
            position$: {role: attr_ref, type: rest_position, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Position"},
            shift_type$: {role: attr_ref, type: rest_shift_type, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Shift type"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Department"},
        } as const satisfies SpecFields<Rest_staffing>),
    } as const satisfies MdModelClassSpec<Rest_staffing>
}

export type Rest_settlement_item = typeof rest_settlement_item
export class rest_settlement_item extends md_ref_union {
    static folder_$ = "settlement_items"
    declare static types$: (typeof rest_income_item | typeof rest_sku_category | typeof rest_expense_item)
    static spec_$: MdModelClassSpec<Rest_settlement_item> = {
        staticFieldValues$: () => ({code$: 259, description$: "Settlement item", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_settlement_item>),
        types$: () => ([rest_income_item, rest_sku_category, rest_expense_item] as const satisfies SpecTypes<Rest_settlement_item>),
    } as const satisfies MdModelClassSpec<Rest_settlement_item>
}

export type Rest_payment_calendar = typeof rest_payment_calendar
export class rest_payment_calendar extends md_independent_info_register {
    declare period$: Date
    declare amount$: number
    declare direction$: Ref<rest_flow_direction>
    declare enterprise$: Ref<rest_enterprise>
    declare partner$: Ref<rest_partner>
    declare item$: RU<typeof rest_settlement_item>
    declare recurring$: boolean
    static spec_$: MdModelClassSpec<Rest_payment_calendar> = {
        staticFieldValues$: () => ({code$: 260, description$: "Payment calendar", route_path$: "-", sub_system$: rest_subsystems.money_registers$, periodicity$: sys_info_register_periodicity.day$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_payment_calendar>),
        instanceFields$: () => ({
            period$: {role: attr_standard, type: sys_timestamp},
            amount$: {role: attr_scalar, type: rest_amount, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Amount"},
            direction$: {role: attr_ref, type: rest_flow_direction, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Direction"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            partner$: {role: attr_ref, type: rest_partner, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Partner"},
            item$: {role: attr_ref_union, type: rest_settlement_item, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Item"},
            recurring$: {role: attr_scalar, type: sys_bool, code$: 6, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Recurring"},
        } as const satisfies SpecFields<Rest_payment_calendar>),
    } as const satisfies MdModelClassSpec<Rest_payment_calendar>
}

export type Rest_inspection_history = typeof rest_inspection_history
export class rest_inspection_history extends md_info_register {
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: Ref<rest_inspection>
    declare expiration$: Date
    declare inspection$: Ref<rest_staff_check>
    declare employee$: Ref<rest_person>
    static spec_$: MdModelClassSpec<Rest_inspection_history> = {
        staticFieldValues$: () => ({code$: 261, description$: "Inspection history", route_path$: "-", sub_system$: rest_subsystems.personnel_registers$, periodicity$: sys_info_register_periodicity.day$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_inspection_history>),
        instanceFields$: () => ({
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_inspection},
            expiration$: {role: attr_scalar, type: rest_date, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Expiration"},
            inspection$: {role: attr_ref, type: rest_staff_check, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Inspection"},
            employee$: {role: attr_ref, type: rest_person, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Employee"},
        } as const satisfies SpecFields<Rest_inspection_history>),
    } as const satisfies MdModelClassSpec<Rest_inspection_history>
}

export type Rest_employee_recorder = typeof rest_employee_recorder
export class rest_employee_recorder extends md_ref_union {
    static folder_$ = "registarators"
    declare static types$: (typeof rest_hiring | typeof rest_dismissal)
    static spec_$: MdModelClassSpec<Rest_employee_recorder> = {
        staticFieldValues$: () => ({code$: 263, description$: "Employee recorder", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_employee_recorder>),
        types$: () => ([rest_hiring, rest_dismissal] as const satisfies SpecTypes<Rest_employee_recorder>),
    } as const satisfies MdModelClassSpec<Rest_employee_recorder>
}

export type Rest_employee = typeof rest_employee
export class rest_employee extends md_info_register {
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: RU<typeof rest_employee_recorder>
    declare position$: Ref<rest_position>
    declare hourly_rate$: number
    declare salary$: number
    declare department$: Ref<rest_department>
    declare employee_number$: string
    declare bonus_scale$: Ref<rest_bonus_scale>
    declare external_partner$: Ref<rest_partner>
    declare reason$: Ref<rest_change_reason>
    declare enterprise$: Ref<rest_enterprise>
    declare employee$: Ref<rest_person>
    static spec_$: MdModelClassSpec<Rest_employee> = {
        staticFieldValues$: () => ({code$: 264, description$: "Employee", route_path$: "-", sub_system$: rest_subsystems.personnel_registers$, periodicity$: sys_info_register_periodicity.day$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_employee>),
        instanceFields$: () => ({
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_employee_recorder},
            position$: {role: attr_ref, type: rest_position, code$: 1, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Position"},
            hourly_rate$: {role: attr_scalar, type: rest_norm_unsigned, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Hourly rate"},
            salary$: {role: attr_scalar, type: rest_amount_unsigned, code$: 3, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Salary"},
            department$: {role: attr_ref, type: rest_department, code$: 4, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Department"},
            employee_number$: {role: attr_scalar, type: rest_text_10, code$: 5, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Employee number"},
            bonus_scale$: {role: attr_ref, type: rest_bonus_scale, code$: 6, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Bonus scale"},
            external_partner$: {role: attr_ref, type: rest_partner, code$: 7, info_register_kind$: sys_info_register_field_kind.resource$, description$: "External partner"},
            reason$: {role: attr_ref, type: rest_change_reason, code$: 8, description$: "Reason"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 9, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            employee$: {role: attr_ref, type: rest_person, code$: 10, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Employee"},
        } as const satisfies SpecFields<Rest_employee>),
    } as const satisfies MdModelClassSpec<Rest_employee>
}

export type Rest_organization_policy = typeof rest_organization_policy
export class rest_organization_policy extends md_independent_info_register {
    declare period$: Date
    declare vat_payer$: boolean
    declare organization$: Ref<rest_organization>
    static spec_$: MdModelClassSpec<Rest_organization_policy> = {
        static$: () => ({navigation_order_$: -10} as const satisfies SpecStatic<Rest_organization_policy>),
        staticFieldValues$: () => ({code$: 265, description$: "Legal entity policy", route_path$: "-", sub_system$: rest_subsystems.enterprise_accounting$, periodicity$: sys_info_register_periodicity.month$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_organization_policy>),
        instanceFields$: () => ({
            period$: {role: attr_standard, type: sys_timestamp},
            vat_payer$: {role: attr_scalar, type: sys_bool, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Vat payer"},
            organization$: {role: attr_ref, type: rest_organization, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Legal entity"},
        } as const satisfies SpecFields<Rest_organization_policy>),
    } as const satisfies MdModelClassSpec<Rest_organization_policy>
}

export type Rest_enterprise_policy = typeof rest_enterprise_policy
export class rest_enterprise_policy extends md_independent_info_register {
    declare period$: Date
    declare enterprise$: Ref<rest_enterprise>
    static spec_$: MdModelClassSpec<Rest_enterprise_policy> = {
        staticFieldValues$: () => ({code$: 266, description$: "Enterprise policy", route_path$: "-", sub_system$: rest_subsystems.enterprise_management$, periodicity$: sys_info_register_periodicity.month$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_enterprise_policy>),
        instanceFields$: () => ({
            period$: {role: attr_standard, type: sys_timestamp},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 1, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
        } as const satisfies SpecFields<Rest_enterprise_policy>),
    } as const satisfies MdModelClassSpec<Rest_enterprise_policy>
}

export type Rest_supplier_price = typeof rest_supplier_price
export class rest_supplier_price extends md_info_register {
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: Ref<rest_supplier_prices>
    declare price$: number
    declare price_includes_vat$: boolean
    declare gross_price$: number
    declare legacy_supplier_unit$: Ref<rest_uom>
    declare supplier$: Ref<rest_partner>
    declare supplier_sku$: RU<typeof rest_sku_or_partner_sku>
    declare supplier_unit$: Ref<rest_uom>
    static spec_$: MdModelClassSpec<Rest_supplier_price> = {
        staticFieldValues$: () => ({code$: 268, description$: "Supplier price", route_path$: "-", sub_system$: rest_subsystems.inventory_registers$, periodicity$: sys_info_register_periodicity.day$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_supplier_price>),
        instanceFields$: () => ({
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_supplier_prices},
            price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Price"},
            price_includes_vat$: {role: attr_scalar, type: sys_bool, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Price includes vat"},
            gross_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 3, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Gross price"},
            legacy_supplier_unit$: {role: attr_ref, type: rest_uom, code$: 4, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Legacy supplier unit"},
            supplier$: {role: attr_ref, type: rest_partner, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Supplier"},
            supplier_sku$: {role: attr_ref_union, type: rest_sku_or_partner_sku, code$: 6, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Supplier sku"},
            supplier_unit$: {role: attr_ref, type: rest_uom, code$: 7, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Supplier unit"},
        } as const satisfies SpecFields<Rest_supplier_price>),
    } as const satisfies MdModelClassSpec<Rest_supplier_price>
}

export type Rest_menu_price = typeof rest_menu_price
export class rest_menu_price extends md_info_register {
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: Ref<rest_menu>
    declare price$: number
    declare enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    declare sku$: Ref<rest_sku>
    declare vat_rate$: Ref<rest_vat_rate>
    static spec_$: MdModelClassSpec<Rest_menu_price> = {
        staticFieldValues$: () => ({code$: 269, description$: "Menu price", route_path$: "-", sub_system$: rest_subsystems.sales_registers$, periodicity$: sys_info_register_periodicity.day$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_menu_price>),
        instanceFields$: () => ({
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_menu},
            price$: {role: attr_scalar, type: rest_amount, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Price"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Department"},
            sku$: {role: attr_ref, type: rest_sku, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Sku"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Vat rate"},
        } as const satisfies SpecFields<Rest_menu_price>),
    } as const satisfies MdModelClassSpec<Rest_menu_price>
}

export type Rest_alcohol_movement_recorder = typeof rest_alcohol_movement_recorder
export class rest_alcohol_movement_recorder extends md_ref_union {
    static folder_$ = "registarators"
    declare static types$: (typeof rest_output | typeof rest_preparation | typeof rest_disassembly | typeof rest_opening | typeof rest_customer_return | typeof rest_supplier_return | typeof rest_inventory | typeof rest_surplus | typeof rest_receipt | typeof rest_sale | typeof rest_write_off)
    static spec_$: MdModelClassSpec<Rest_alcohol_movement_recorder> = {
        staticFieldValues$: () => ({code$: 270, description$: "Alcohol movement recorder", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_alcohol_movement_recorder>),
        types$: () => ([rest_output, rest_preparation, rest_disassembly, rest_opening, rest_customer_return, rest_supplier_return, rest_inventory, rest_surplus, rest_receipt, rest_sale, rest_write_off] as const satisfies SpecTypes<Rest_alcohol_movement_recorder>),
    } as const satisfies MdModelClassSpec<Rest_alcohol_movement_recorder>
}

export type Rest_alcohol_movement_batch_type = typeof rest_alcohol_movement_batch_type
export class rest_alcohol_movement_batch_type extends md_ref_union {
    declare static types$: (typeof rest_opening | typeof rest_supplier_return | typeof rest_preparation | typeof rest_write_off | typeof rest_sale | typeof rest_receipt | typeof rest_output | typeof rest_inventory | typeof rest_surplus)
    static spec_$: MdModelClassSpec<Rest_alcohol_movement_batch_type> = {
        staticFieldValues$: () => ({code$: 272, description$: "Alcohol movement batch type", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_alcohol_movement_batch_type>),
        types$: () => ([rest_opening, rest_supplier_return, rest_preparation, rest_write_off, rest_sale, rest_receipt, rest_output, rest_inventory, rest_surplus] as const satisfies SpecTypes<Rest_alcohol_movement_batch_type>),
    } as const satisfies MdModelClassSpec<Rest_alcohol_movement_batch_type>
}

export type Rest_alcohol_movement = typeof rest_alcohol_movement
export class rest_alcohol_movement extends md_accumulation_register {
    declare is_debit$: boolean
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: RU<typeof rest_alcohol_movement_recorder>
    declare quantity$: number
    declare customs_number$: string
    declare source_number$: string
    declare enterprise$: Ref<rest_enterprise>
    declare organization$: Ref<rest_organization>
    declare alcohol_type$: Ref<rest_alcohol_type>
    declare batch$: RU<typeof rest_alcohol_movement_batch_type>
    declare supplier$: Ref<rest_partner>
    declare importer$: Ref<rest_partner>
    declare manufacturer$: boolean
    declare sku$: Ref<rest_sku>
    static spec_$: MdModelClassSpec<Rest_alcohol_movement> = {
        staticFieldValues$: () => ({code$: 273, description$: "Alcohol movement", route_path$: "-", sub_system$: rest_subsystems.inventory_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_alcohol_movement>),
        instanceFields$: () => ({
            is_debit$: {role: attr_standard, type: md_boolean},
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_alcohol_movement_recorder},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Quantity"},
            customs_number$: {role: attr_scalar, type: rest_text_20, code$: 2, description$: "Customs number"},
            source_number$: {role: attr_scalar, type: rest_text_20, code$: 3, description$: "Source number"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            organization$: {role: attr_ref, type: rest_organization, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Legal entity"},
            alcohol_type$: {role: attr_ref, type: rest_alcohol_type, code$: 6, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Alcohol type"},
            batch$: {role: attr_ref_union, type: rest_alcohol_movement_batch_type, code$: 7, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Batch"},
            supplier$: {role: attr_ref, type: rest_partner, code$: 8, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Supplier"},
            importer$: {role: attr_ref, type: rest_partner, code$: 9, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Importer"},
            manufacturer$: {role: attr_scalar, type: sys_bool, code$: 10, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Manufacturer"},
            sku$: {role: attr_ref, type: rest_sku, code$: 11, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Sku"},
        } as const satisfies SpecFields<Rest_alcohol_movement>),
    } as const satisfies MdModelClassSpec<Rest_alcohol_movement>
}

export type Rest_funds_recorder = typeof rest_funds_recorder
export class rest_funds_recorder extends md_ref_union {
    static folder_$ = "registarators"
    declare static types$: (typeof rest_opening | typeof rest_cash_out | typeof rest_cash_in)
    static spec_$: MdModelClassSpec<Rest_funds_recorder> = {
        staticFieldValues$: () => ({code$: 274, description$: "Funds recorder", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_funds_recorder>),
        types$: () => ([rest_opening, rest_cash_out, rest_cash_in] as const satisfies SpecTypes<Rest_funds_recorder>),
    } as const satisfies MdModelClassSpec<Rest_funds_recorder>
}

export type Rest_text_255 = typeof rest_text_255
export class rest_text_255 extends md_string {
    static spec_$: MdModelClassSpec<Rest_text_255> = {
        staticFieldValues$: () => ({code$: 275, description$: "Long text or file name (255)", length$: 255, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_text_255>),
    } as const satisfies MdModelClassSpec<Rest_text_255>
}

export type Rest_funds = typeof rest_funds
export class rest_funds extends md_accumulation_register {
    declare is_debit$: boolean
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: RU<typeof rest_funds_recorder>
    declare amount$: number
    declare cash_item$: Ref<rest_cash_flow_item>
    declare memo$: string
    declare enterprise$: Ref<rest_enterprise>
    declare cash_location$: RU<typeof rest_cash_location_ref>
    declare cash$: boolean
    static spec_$: MdModelClassSpec<Rest_funds> = {
        staticFieldValues$: () => ({code$: 277, description$: "Funds", route_path$: "-", sub_system$: rest_subsystems.money_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_funds>),
        instanceFields$: () => ({
            is_debit$: {role: attr_standard, type: md_boolean},
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_funds_recorder},
            amount$: {role: attr_scalar, type: rest_amount, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Amount"},
            cash_item$: {role: attr_ref, type: rest_cash_flow_item, code$: 2, description$: "Cash item"},
            memo$: {role: attr_scalar, type: rest_text_255, code$: 3, description$: "Memo"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            cash_location$: {role: attr_ref_union, type: rest_cash_location_ref, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Cash location"},
            cash$: {role: attr_scalar, type: sys_bool, code$: 6, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Cash"},
        } as const satisfies SpecFields<Rest_funds>),
    } as const satisfies MdModelClassSpec<Rest_funds>
}

export type Rest_currency_funds = typeof rest_currency_funds
export class rest_currency_funds extends md_accumulation_register {
    declare is_debit$: boolean
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: RU<typeof rest_funds_recorder>
    declare amount$: number
    declare currency_amount$: number
    declare cash_item$: Ref<rest_cash_flow_item>
    declare memo$: string
    declare enterprise$: Ref<rest_enterprise>
    declare cash_location$: RU<typeof rest_cash_location_ref>
    declare currency$: Ref<rest_currency>
    declare cash$: boolean
    static spec_$: MdModelClassSpec<Rest_currency_funds> = {
        staticFieldValues$: () => ({code$: 280, description$: "Currency funds", route_path$: "-", sub_system$: rest_subsystems.money_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_currency_funds>),
        instanceFields$: () => ({
            is_debit$: {role: attr_standard, type: md_boolean},
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_funds_recorder},
            amount$: {role: attr_scalar, type: rest_amount, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Amount"},
            currency_amount$: {role: attr_scalar, type: rest_amount, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Currency amount"},
            cash_item$: {role: attr_ref, type: rest_cash_flow_item, code$: 3, description$: "Cash item"},
            memo$: {role: attr_scalar, type: rest_text_255, code$: 4, description$: "Memo"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            cash_location$: {role: attr_ref_union, type: rest_cash_location_ref, code$: 6, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Cash location"},
            currency$: {role: attr_ref, type: rest_currency, code$: 7, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Currency"},
            cash$: {role: attr_scalar, type: sys_bool, code$: 8, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Cash"},
        } as const satisfies SpecFields<Rest_currency_funds>),
    } as const satisfies MdModelClassSpec<Rest_currency_funds>
}

export type Rest_sales_recorder = typeof rest_sales_recorder
export class rest_sales_recorder extends md_ref_union {
    static folder_$ = "registarators"
    declare static types$: (typeof rest_customer_return | typeof rest_shift | typeof rest_sale)
    static spec_$: MdModelClassSpec<Rest_sales_recorder> = {
        staticFieldValues$: () => ({code$: 281, description$: "Sales recorder", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_sales_recorder>),
        types$: () => ([rest_customer_return, rest_shift, rest_sale] as const satisfies SpecTypes<Rest_sales_recorder>),
    } as const satisfies MdModelClassSpec<Rest_sales_recorder>
}

export type Rest_sales = typeof rest_sales
export class rest_sales extends md_turnover_register {
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: RU<typeof rest_sales_recorder>
    declare amount$: number
    declare quantity$: number
    declare cost$: number
    declare discount_amount$: number
    declare enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    declare sku$: Ref<rest_sku>
    declare modified_dish$: Ref<rest_sku>
    declare expense_item$: Ref<rest_expense_item>
    declare discount$: Ref<rest_discount>
    declare income_item$: Ref<rest_income_item>
    static spec_$: MdModelClassSpec<Rest_sales> = {
        staticFieldValues$: () => ({code$: 282, description$: "Sales", route_path$: "-", sub_system$: rest_subsystems.sales_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_sales>),
        instanceFields$: () => ({
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_sales_recorder},
            amount$: {role: attr_scalar, type: rest_amount, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Amount"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Quantity"},
            cost$: {role: attr_scalar, type: rest_amount, code$: 3, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Cost"},
            discount_amount$: {role: attr_scalar, type: rest_amount, code$: 4, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Discount amount"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 6, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Department"},
            sku$: {role: attr_ref, type: rest_sku, code$: 7, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Sku"},
            modified_dish$: {role: attr_ref, type: rest_sku, code$: 8, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Modified dish"},
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 9, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Expense item"},
            discount$: {role: attr_ref, type: rest_discount, code$: 10, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Discount"},
            income_item$: {role: attr_ref, type: rest_income_item, code$: 11, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Income item"},
        } as const satisfies SpecFields<Rest_sales>),
    } as const satisfies MdModelClassSpec<Rest_sales>
}

export type Rest_employee_sales_recorder = typeof rest_employee_sales_recorder
export class rest_employee_sales_recorder extends md_ref_union {
    static folder_$ = "registarators"
    declare static types$: (typeof rest_shift | typeof rest_sale)
    static spec_$: MdModelClassSpec<Rest_employee_sales_recorder> = {
        staticFieldValues$: () => ({code$: 283, description$: "Employee sales recorder", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_employee_sales_recorder>),
        types$: () => ([rest_shift, rest_sale] as const satisfies SpecTypes<Rest_employee_sales_recorder>),
    } as const satisfies MdModelClassSpec<Rest_employee_sales_recorder>
}

export type Rest_employee_sales = typeof rest_employee_sales
export class rest_employee_sales extends md_turnover_register {
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: RU<typeof rest_employee_sales_recorder>
    declare amount$: number
    declare enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    declare employee$: Ref<rest_person>
    static spec_$: MdModelClassSpec<Rest_employee_sales> = {
        staticFieldValues$: () => ({code$: 284, description$: "Employee sales", route_path$: "-", sub_system$: rest_subsystems.sales_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_employee_sales>),
        instanceFields$: () => ({
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_employee_sales_recorder},
            amount$: {role: attr_scalar, type: rest_amount, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Amount"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Department"},
            employee$: {role: attr_ref, type: rest_person, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Employee"},
        } as const satisfies SpecFields<Rest_employee_sales>),
    } as const satisfies MdModelClassSpec<Rest_employee_sales>
}

export type Rest_partner_balance_recorder = typeof rest_partner_balance_recorder
export class rest_partner_balance_recorder extends md_ref_union {
    static folder_$ = "registarators"
    declare static types$: (typeof rest_expense_report | typeof rest_opening | typeof rest_customer_return | typeof rest_supplier_return | typeof rest_cash_out | typeof rest_offset | typeof rest_shift | typeof rest_dividends | typeof rest_payroll | typeof rest_cash_in | typeof rest_receipt | typeof rest_service_receipt | typeof rest_sale)
    static spec_$: MdModelClassSpec<Rest_partner_balance_recorder> = {
        staticFieldValues$: () => ({code$: 285, description$: "Partner balance recorder", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_partner_balance_recorder>),
        types$: () => ([rest_expense_report, rest_opening, rest_customer_return, rest_supplier_return, rest_cash_out, rest_offset, rest_shift, rest_dividends, rest_payroll, rest_cash_in, rest_receipt, rest_service_receipt, rest_sale] as const satisfies SpecTypes<Rest_partner_balance_recorder>),
    } as const satisfies MdModelClassSpec<Rest_partner_balance_recorder>
}

export type Rest_partner_balance = typeof rest_partner_balance
export class rest_partner_balance extends md_accumulation_register {
    declare is_debit$: boolean
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: RU<typeof rest_partner_balance_recorder>
    declare currency_amount$: number
    declare amount$: number
    declare enterprise$: Ref<rest_enterprise>
    declare partner_type$: Ref<rest_partner_type>
    declare partner$: Ref<rest_partner>
    declare basis$: RU<typeof rest_partner_settlement_basis>
    declare item$: RU<typeof rest_settlement_item>
    declare currency$: Ref<rest_currency>
    declare organization$: Ref<rest_organization>
    static spec_$: MdModelClassSpec<Rest_partner_balance> = {
        staticFieldValues$: () => ({code$: 288, description$: "Partner balance", route_path$: "-", sub_system$: rest_subsystems.sales_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_partner_balance>),
        instanceFields$: () => ({
            is_debit$: {role: attr_standard, type: md_boolean},
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_partner_balance_recorder},
            currency_amount$: {role: attr_scalar, type: rest_amount, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Currency amount"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Amount"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            partner_type$: {role: attr_ref, type: rest_partner_type, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Partner type"},
            partner$: {role: attr_ref, type: rest_partner, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Partner"},
            basis$: {role: attr_ref_union, type: rest_partner_settlement_basis, code$: 6, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Basis"},
            item$: {role: attr_ref_union, type: rest_settlement_item, code$: 7, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Item"},
            currency$: {role: attr_ref, type: rest_currency, code$: 8, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Currency"},
            organization$: {role: attr_ref, type: rest_organization, code$: 9, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Legal entity"},
        } as const satisfies SpecFields<Rest_partner_balance>),
    } as const satisfies MdModelClassSpec<Rest_partner_balance>
}

export type Rest_advances_recorder = typeof rest_advances_recorder
export class rest_advances_recorder extends md_ref_union {
    static folder_$ = "registarators"
    declare static types$: (typeof rest_expense_report | typeof rest_opening | typeof rest_cash_out | typeof rest_shift | typeof rest_cash_in)
    static spec_$: MdModelClassSpec<Rest_advances_recorder> = {
        staticFieldValues$: () => ({code$: 289, description$: "Advances recorder", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_advances_recorder>),
        types$: () => ([rest_expense_report, rest_opening, rest_cash_out, rest_shift, rest_cash_in] as const satisfies SpecTypes<Rest_advances_recorder>),
    } as const satisfies MdModelClassSpec<Rest_advances_recorder>
}

export type Rest_advances = typeof rest_advances
export class rest_advances extends md_accumulation_register {
    declare is_debit$: boolean
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: RU<typeof rest_advances_recorder>
    declare amount$: number
    declare memo$: string
    declare enterprise$: Ref<rest_enterprise>
    declare person$: Ref<rest_person>
    static spec_$: MdModelClassSpec<Rest_advances> = {
        staticFieldValues$: () => ({code$: 290, description$: "Advances", route_path$: "-", sub_system$: rest_subsystems.money_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_advances>),
        instanceFields$: () => ({
            is_debit$: {role: attr_standard, type: md_boolean},
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_advances_recorder},
            amount$: {role: attr_scalar, type: rest_amount, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Amount"},
            memo$: {role: attr_scalar, type: rest_text_255, code$: 2, description$: "Memo"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            person$: {role: attr_ref, type: rest_person, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Person"},
        } as const satisfies SpecFields<Rest_advances>),
    } as const satisfies MdModelClassSpec<Rest_advances>
}

export type Rest_payroll_balance_recorder = typeof rest_payroll_balance_recorder
export class rest_payroll_balance_recorder extends md_ref_union {
    static folder_$ = "registarators"
    declare static types$: (typeof rest_expense_report | typeof rest_opening | typeof rest_cash_out | typeof rest_payroll | typeof rest_write_off)
    static spec_$: MdModelClassSpec<Rest_payroll_balance_recorder> = {
        staticFieldValues$: () => ({code$: 291, description$: "Payroll balance recorder", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_payroll_balance_recorder>),
        types$: () => ([rest_expense_report, rest_opening, rest_cash_out, rest_payroll, rest_write_off] as const satisfies SpecTypes<Rest_payroll_balance_recorder>),
    } as const satisfies MdModelClassSpec<Rest_payroll_balance_recorder>
}

export type Rest_payroll_balance = typeof rest_payroll_balance
export class rest_payroll_balance extends md_accumulation_register {
    declare is_debit$: boolean
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: RU<typeof rest_payroll_balance_recorder>
    declare amount$: number
    declare memo$: string
    declare accrual_type$: Ref<rest_accrual_type>
    declare enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    declare employee$: Ref<rest_person>
    declare accrual_period$: Date
    static spec_$: MdModelClassSpec<Rest_payroll_balance> = {
        staticFieldValues$: () => ({code$: 292, description$: "Payroll balance", route_path$: "-", sub_system$: rest_subsystems.money_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_payroll_balance>),
        instanceFields$: () => ({
            is_debit$: {role: attr_standard, type: md_boolean},
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_payroll_balance_recorder},
            amount$: {role: attr_scalar, type: rest_amount, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Amount"},
            memo$: {role: attr_scalar, type: rest_text_255, code$: 2, description$: "Memo"},
            accrual_type$: {role: attr_ref, type: rest_accrual_type, code$: 3, description$: "Accrual type"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Department"},
            employee$: {role: attr_ref, type: rest_person, code$: 6, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Employee"},
            accrual_period$: {role: attr_scalar, type: rest_date, code$: 7, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Accrual period"},
        } as const satisfies SpecFields<Rest_payroll_balance>),
    } as const satisfies MdModelClassSpec<Rest_payroll_balance>
}

export type Rest_sales_cost = typeof rest_sales_cost
export class rest_sales_cost extends md_turnover_register {
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: Ref<rest_output>
    declare cost$: number
    declare quantity$: number
    declare enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    declare sku$: Ref<rest_sku>
    declare modified_dish$: Ref<rest_sku>
    static spec_$: MdModelClassSpec<Rest_sales_cost> = {
        staticFieldValues$: () => ({code$: 293, description$: "Sales cost", route_path$: "-", sub_system$: rest_subsystems.finance_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_sales_cost>),
        instanceFields$: () => ({
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_output},
            cost$: {role: attr_scalar, type: rest_amount, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Cost"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Quantity"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Department"},
            sku$: {role: attr_ref, type: rest_sku, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Sku"},
            modified_dish$: {role: attr_ref, type: rest_sku, code$: 6, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Modified dish"},
        } as const satisfies SpecFields<Rest_sales_cost>),
    } as const satisfies MdModelClassSpec<Rest_sales_cost>
}

export type Rest_stock_cost = typeof rest_stock_cost
export class rest_stock_cost extends md_accumulation_register {
    declare is_debit$: boolean
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: RU<typeof rest_stock_document>
    declare quantity$: number
    declare cost$: number
    declare enterprise$: Ref<rest_enterprise>
    declare warehouse$: Ref<rest_warehouse>
    declare sku$: Ref<rest_sku>
    declare line_key$: string
    static spec_$: MdModelClassSpec<Rest_stock_cost> = {
        staticFieldValues$: () => ({code$: 295, description$: "Stock cost", route_path$: "-", sub_system$: rest_subsystems.inventory_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_stock_cost>),
        instanceFields$: () => ({
            is_debit$: {role: attr_standard, type: md_boolean},
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_stock_document},
            quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Quantity"},
            cost$: {role: attr_scalar, type: rest_amount, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Cost"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Warehouse"},
            sku$: {role: attr_ref, type: rest_sku, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Sku"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 6, info_register_kind$: sys_info_register_field_kind.attribute$, description$: "Stock line"},
        } as const satisfies SpecFields<Rest_stock_cost>),
    } as const satisfies MdModelClassSpec<Rest_stock_cost>
}

export type Rest_work_hours = typeof rest_work_hours
export class rest_work_hours extends md_turnover_register {
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: Ref<rest_timesheet>
    declare hours_worked$: number
    declare enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    declare position$: Ref<rest_position>
    declare employee$: Ref<rest_person>
    static spec_$: MdModelClassSpec<Rest_work_hours> = {
        staticFieldValues$: () => ({code$: 296, description$: "Work hours", route_path$: "-", sub_system$: rest_subsystems.personnel_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_work_hours>),
        instanceFields$: () => ({
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_timesheet},
            hours_worked$: {role: attr_scalar, type: rest_norm, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Hours worked"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Department"},
            position$: {role: attr_ref, type: rest_position, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Position"},
            employee$: {role: attr_ref, type: rest_person, code$: 5, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Employee"},
        } as const satisfies SpecFields<Rest_work_hours>),
    } as const satisfies MdModelClassSpec<Rest_work_hours>
}

export type Rest_payment_sales = typeof rest_payment_sales
export class rest_payment_sales extends md_turnover_register {
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: Ref<rest_shift>
    declare amount$: number
    declare enterprise$: Ref<rest_enterprise>
    declare payment_type$: Ref<rest_payment_type>
    declare income_item$: Ref<rest_income_item>
    static spec_$: MdModelClassSpec<Rest_payment_sales> = {
        staticFieldValues$: () => ({code$: 297, description$: "Payment sales", route_path$: "-", sub_system$: rest_subsystems.sales_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_payment_sales>),
        instanceFields$: () => ({
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_shift},
            amount$: {role: attr_scalar, type: rest_amount, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Amount"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            payment_type$: {role: attr_ref, type: rest_payment_type, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Payment type"},
            income_item$: {role: attr_ref, type: rest_income_item, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Income item"},
        } as const satisfies SpecFields<Rest_payment_sales>),
    } as const satisfies MdModelClassSpec<Rest_payment_sales>
}

export type Rest_supplier_basis = typeof rest_supplier_basis
export class rest_supplier_basis extends md_ref_union {
    static folder_$ = "settlement_bases"
    declare static types$: (typeof rest_receipt | typeof rest_service_receipt | typeof rest_opening | typeof rest_payroll)
    static spec_$: MdModelClassSpec<Rest_supplier_basis> = {
        staticFieldValues$: () => ({code$: 427, description$: "Supplier basis", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_supplier_basis>),
        types$: () => ([rest_receipt, rest_service_receipt, rest_opening, rest_payroll] as const satisfies SpecTypes<Rest_supplier_basis>),
    } as const satisfies MdModelClassSpec<Rest_supplier_basis>
}

export type Rest_incoming_settlement = typeof rest_incoming_settlement
export class rest_incoming_settlement extends md_ref_union {
    static folder_$ = "settlement_bases"
    declare static types$: (typeof rest_opening | typeof rest_receipt | typeof rest_sale | typeof rest_shift | typeof rest_supplier_return)
    static spec_$: MdModelClassSpec<Rest_incoming_settlement> = {
        staticFieldValues$: () => ({code$: 428, description$: "Incoming payment settlement", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_incoming_settlement>),
        types$: () => ([rest_opening, rest_receipt, rest_sale, rest_shift, rest_supplier_return] as const satisfies SpecTypes<Rest_incoming_settlement>),
    } as const satisfies MdModelClassSpec<Rest_incoming_settlement>
}

export type Rest_outgoing_settlement = typeof rest_outgoing_settlement
export class rest_outgoing_settlement extends md_ref_union {
    static folder_$ = "settlement_bases"
    declare static types$: (typeof rest_opening | typeof rest_sale | typeof rest_receipt | typeof rest_service_receipt | typeof rest_customer_return)
    static spec_$: MdModelClassSpec<Rest_outgoing_settlement> = {
        staticFieldValues$: () => ({code$: 429, description$: "Outgoing payment settlement", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_outgoing_settlement>),
        types$: () => ([rest_opening, rest_sale, rest_receipt, rest_service_receipt, rest_customer_return] as const satisfies SpecTypes<Rest_outgoing_settlement>),
    } as const satisfies MdModelClassSpec<Rest_outgoing_settlement>
}

export type Rest_cash_in_basis = typeof rest_cash_in_basis
export class rest_cash_in_basis extends md_ref_union {
    static folder_$ = "settlement_bases"
    declare static types$: (typeof rest_opening | typeof rest_sale | typeof rest_shift | typeof rest_supplier_return | typeof rest_expense_report)
    static spec_$: MdModelClassSpec<Rest_cash_in_basis> = {
        staticFieldValues$: () => ({code$: 430, description$: "Cash receipt basis", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_in_basis>),
        types$: () => ([rest_opening, rest_sale, rest_shift, rest_supplier_return, rest_expense_report] as const satisfies SpecTypes<Rest_cash_in_basis>),
    } as const satisfies MdModelClassSpec<Rest_cash_in_basis>
}

export type Rest_cash_out_basis = typeof rest_cash_out_basis
export class rest_cash_out_basis extends md_ref_union {
    static folder_$ = "settlement_bases"
    declare static types$: (typeof rest_opening | typeof rest_receipt | typeof rest_service_receipt | typeof rest_customer_return | typeof rest_expense_report | typeof rest_payroll | typeof rest_dividends)
    static spec_$: MdModelClassSpec<Rest_cash_out_basis> = {
        staticFieldValues$: () => ({code$: 431, description$: "Cash payment basis", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_out_basis>),
        types$: () => ([rest_opening, rest_receipt, rest_service_receipt, rest_customer_return, rest_expense_report, rest_payroll, rest_dividends] as const satisfies SpecTypes<Rest_cash_out_basis>),
    } as const satisfies MdModelClassSpec<Rest_cash_out_basis>
}

export type Rest_partner_settlement_basis = typeof rest_partner_settlement_basis
export class rest_partner_settlement_basis extends md_ref_union {
    static folder_$ = "settlement_bases"
    declare static types$: (typeof rest_opening | typeof rest_sale | typeof rest_shift | typeof rest_supplier_return | typeof rest_receipt | typeof rest_service_receipt | typeof rest_customer_return | typeof rest_cash_in | typeof rest_cash_out | typeof rest_payroll | typeof rest_dividends)
    static spec_$: MdModelClassSpec<Rest_partner_settlement_basis> = {
        staticFieldValues$: () => ({code$: 432, description$: "Partner balance basis", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_partner_settlement_basis>),
        types$: () => ([rest_opening, rest_sale, rest_shift, rest_supplier_return, rest_receipt, rest_service_receipt, rest_customer_return, rest_cash_in, rest_cash_out, rest_payroll, rest_dividends] as const satisfies SpecTypes<Rest_partner_settlement_basis>),
    } as const satisfies MdModelClassSpec<Rest_partner_settlement_basis>
}

export type Rest_expense_report_operations_row_item_type = typeof rest_expense_report_operations_row_item_type
export class rest_expense_report_operations_row_item_type extends md_ref_union {
    static folder_$ = "settlement_items"
    declare static types$: (typeof rest_sku_category | typeof rest_expense_item)
    static spec_$: MdModelClassSpec<Rest_expense_report_operations_row_item_type> = {
        staticFieldValues$: () => ({code$: 302, description$: "Expense report operations row item type", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_expense_report_operations_row_item_type>),
        types$: () => ([rest_sku_category, rest_expense_item] as const satisfies SpecTypes<Rest_expense_report_operations_row_item_type>),
    } as const satisfies MdModelClassSpec<Rest_expense_report_operations_row_item_type>
}

export type Rest_expense_report$operations = typeof rest_expense_report$operations
export class rest_expense_report$operations extends md_memory_object {
    declare operation$: Ref<rest_advance_operation>
    declare item$: RU<typeof rest_expense_report_operations_row_item_type>
    declare accrual_period$: Date
    declare amount$: number
    declare supplier$: Ref<rest_partner>
    declare basis$: RU<typeof rest_supplier_basis>
    declare payee$: Ref<rest_person>
    static spec_$: MdModelClassSpec<Rest_expense_report$operations> = {
        staticFieldValues$: () => ({code$: 303, description$: "Expense report operations row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_expense_report$operations>),
        instanceFields$: () => ({
            operation$: {role: attr_ref, type: rest_advance_operation, code$: 1, description$: "Operation"},
            item$: {role: attr_ref_union, type: rest_expense_report_operations_row_item_type, code$: 4, description$: "Expense item"},
            accrual_period$: {role: attr_scalar, type: rest_date, code$: 5, description$: "Accrual period"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 6, description$: "Amount"},
            supplier$: {role: attr_ref, type: rest_partner, code$: 7, description$: "Supplier"},
            basis$: {role: attr_ref_union, type: rest_supplier_basis, code$: 8, description$: "Supplier basis"},
            payee$: {role: attr_ref, type: rest_person, code$: 9, description$: "Payroll recipient"},
        } as const satisfies SpecFields<Rest_expense_report$operations>),
    } as const satisfies MdModelClassSpec<Rest_expense_report$operations>
}

export type Rest_expense_report = typeof rest_expense_report
export class rest_expense_report extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    declare author$: Ref<rest_user>
    declare comment$: string
    declare organization$: Ref<rest_organization>
    declare employee$: Ref<rest_person>
    declare editor$: Ref<rest_user>
    declare total$: number
    declare operations$: attr_table_wrapper<rest_expense_report$operations>
    static spec_$: MdModelClassSpec<Rest_expense_report> = {
        staticFieldValues$: () => ({code$: 304, description$: "Expense report", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.money_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_expense_report>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 3, description$: "Department"},
            author$: {role: attr_ref, type: rest_user, code$: 4, description$: "Author"},
            comment$: {role: attr_scalar, type: sys_string, code$: 5, description$: "Comment"},
            organization$: {role: attr_ref, type: rest_organization, code$: 6, description$: "Legal entity"},
            employee$: {role: attr_ref, type: rest_person, code$: 7, description$: "Employee"},
            editor$: {role: attr_ref, type: rest_user, code$: 8, description$: "Editor"},
            total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 9, description$: "Total"},
            operations$: {role: attr_table, type: rest_expense_report$operations, code$: 10, description$: "Operations"},
        } as const satisfies SpecFields<Rest_expense_report>),
    } as const satisfies MdModelClassSpec<Rest_expense_report>
}

export type Rest_production_part = typeof rest_production_part
export class rest_production_part extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    static spec_$: MdModelClassSpec<Rest_production_part> = {
        staticFieldValues$: () => ({code$: 434, description$: "Production part", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_production_part>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            uom$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 3, description$: "Quantity"},
        } as const satisfies SpecFields<Rest_production_part>),
    } as const satisfies MdModelClassSpec<Rest_production_part>
}

export type Rest_output$outputs = typeof rest_output$outputs
export class rest_output$outputs extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    declare cost$: number
    declare recipe$: Ref<rest_recipe>
    declare variance$: boolean
    declare line_key$: string
    declare inputs$: attr_table_wrapper<rest_output$inputs>
    static spec_$: MdModelClassSpec<Rest_output$outputs> = {
        staticFieldValues$: () => ({code$: 306, description$: "Output outputs row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_output$outputs>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            uom$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 3, description$: "Quantity"},
            cost$: {role: attr_scalar, type: rest_amount, code$: 4, description$: "Cost"},
            recipe$: {role: attr_ref, type: rest_recipe, code$: 6, description$: "Recipe"},
            variance$: {role: attr_scalar, type: sys_bool, code$: 7, description$: "Variance"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 8, description$: "Line key"},
            inputs$: {role: attr_table, type: rest_output$inputs, code$: 10, description$: "Inputs"},
        } as const satisfies SpecFields<Rest_output$outputs>),
    } as const satisfies MdModelClassSpec<Rest_output$outputs>
}

export type Rest_output$inputs = typeof rest_output$inputs
export class rest_output$inputs extends md_memory_object {
    declare cost$: number
    declare warehouse$: Ref<rest_warehouse>
    declare line_key$: string
    declare part$: rest_production_part
    static spec_$: MdModelClassSpec<Rest_output$inputs> = {
        staticFieldValues$: () => ({code$: 307, description$: "Output inputs row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_output$inputs>),
        instanceFields$: () => ({
            cost$: {role: attr_scalar, type: rest_amount_unsigned, code$: 4, description$: "Cost"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 6, description$: "Warehouse"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 7, description$: "Line key"},
            part$: {role: attr_memory, type: rest_production_part, code$: 8, description$: "Part"},
        } as const satisfies SpecFields<Rest_output$inputs>),
    } as const satisfies MdModelClassSpec<Rest_output$inputs>
}

export type Rest_output = typeof rest_output
export class rest_output extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare external_code$: string
    declare external_system$: Ref<rest_external_system>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare organization$: Ref<rest_organization>
    declare department$: Ref<rest_department>
    declare enterprise$: Ref<rest_enterprise>
    declare pooled$: boolean
    declare total$: number
    declare specify_cost$: boolean
    declare outputs$: attr_tree_wrapper<rest_output$outputs>
    declare inputs$: attr_table_wrapper<rest_output$inputs>
    declare allocations$: attr_table_wrapper<rest_allocation>
    declare conversions$: attr_table_wrapper<rest_conversion>
    declare warehouse$: Ref<rest_warehouse>
    declare shift$: Ref<rest_shift>
    declare sale$: Ref<rest_sale>
    static spec_$: MdModelClassSpec<Rest_output> = {
        staticFieldValues$: () => ({code$: 308, description$: "Output", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.production_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_output>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            external_code$: {role: attr_scalar, type: rest_text_10, code$: 3, description$: "External code"},
            external_system$: {role: attr_ref, type: rest_external_system, code$: 4, description$: "External system"},
            editor$: {role: attr_ref, type: rest_user, code$: 5, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 6, description$: "Comment"},
            organization$: {role: attr_ref, type: rest_organization, code$: 7, description$: "Legal entity"},
            department$: {role: attr_ref, type: rest_department, code$: 8, description$: "Department"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 9, description$: "Enterprise"},
            pooled$: {role: attr_scalar, type: sys_bool, code$: 10, description$: "Pooled"},
            total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 11, description$: "Total"},
            specify_cost$: {role: attr_scalar, type: sys_bool, code$: 12, description$: "Specify cost"},
            outputs$: {role: attr_tree, type: rest_output$outputs, code$: 13, description$: "Outputs"},
            inputs$: {role: attr_table, type: rest_output$inputs, code$: 14, description$: "Inputs"},
            allocations$: {role: attr_table, type: rest_allocation, code$: 15, description$: "Allocations"},
            conversions$: {role: attr_table, type: rest_conversion, code$: 16, description$: "Conversions"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 17, description$: "Warehouse"},
            shift$: {role: attr_ref, type: rest_shift, code$: 18, description$: "Shift"},
            sale$: {role: attr_ref, type: rest_sale, code$: 19, description$: "Sale"},
        } as const satisfies SpecFields<Rest_output>),
    } as const satisfies MdModelClassSpec<Rest_output>
}

export type Rest_preparation$outputs = typeof rest_preparation$outputs
export class rest_preparation$outputs extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    declare cost$: number
    declare recipe$: Ref<rest_recipe>
    declare line_key$: string
    declare inputs$: attr_table_wrapper<rest_preparation$inputs>
    static spec_$: MdModelClassSpec<Rest_preparation$outputs> = {
        staticFieldValues$: () => ({code$: 309, description$: "Preparation outputs row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_preparation$outputs>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            uom$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 3, description$: "Quantity"},
            cost$: {role: attr_scalar, type: rest_amount, code$: 4, description$: "Cost"},
            recipe$: {role: attr_ref, type: rest_recipe, code$: 5, description$: "Recipe"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 6, description$: "Line key"},
            inputs$: {role: attr_table, type: rest_preparation$inputs, code$: 7, description$: "Inputs"},
        } as const satisfies SpecFields<Rest_preparation$outputs>),
    } as const satisfies MdModelClassSpec<Rest_preparation$outputs>
}

export type Rest_preparation$inputs = typeof rest_preparation$inputs
export class rest_preparation$inputs extends md_memory_object {
    declare cost$: number
    declare line_key$: string
    declare part$: rest_production_part
    static spec_$: MdModelClassSpec<Rest_preparation$inputs> = {
        staticFieldValues$: () => ({code$: 310, description$: "Preparation inputs row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_preparation$inputs>),
        instanceFields$: () => ({
            cost$: {role: attr_scalar, type: rest_amount_unsigned, code$: 4, description$: "Cost"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 6, description$: "Line key"},
            part$: {role: attr_memory, type: rest_production_part, code$: 7, description$: "Part"},
        } as const satisfies SpecFields<Rest_preparation$inputs>),
    } as const satisfies MdModelClassSpec<Rest_preparation$inputs>
}

export type Rest_preparation = typeof rest_preparation
export class rest_preparation extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare external_code$: string
    declare external_system$: Ref<rest_external_system>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare organization$: Ref<rest_organization>
    declare enterprise$: Ref<rest_enterprise>
    declare source_warehouse$: Ref<rest_warehouse>
    declare destination_warehouse$: Ref<rest_warehouse>
    declare pooled$: boolean
    declare total$: number
    declare specify_cost$: boolean
    declare outputs$: attr_table_wrapper<rest_preparation$outputs>
    declare inputs$: attr_table_wrapper<rest_preparation$inputs>
    declare allocations$: attr_table_wrapper<rest_allocation>
    declare conversions$: attr_table_wrapper<rest_conversion>
    static spec_$: MdModelClassSpec<Rest_preparation> = {
        staticFieldValues$: () => ({code$: 311, description$: "Preparation", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.production_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_preparation>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            external_code$: {role: attr_scalar, type: rest_text_10, code$: 3, description$: "External code"},
            external_system$: {role: attr_ref, type: rest_external_system, code$: 4, description$: "External system"},
            editor$: {role: attr_ref, type: rest_user, code$: 5, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 6, description$: "Comment"},
            organization$: {role: attr_ref, type: rest_organization, code$: 7, description$: "Legal entity"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 8, description$: "Enterprise"},
            source_warehouse$: {role: attr_ref, type: rest_warehouse, code$: 9, description$: "Source warehouse"},
            destination_warehouse$: {role: attr_ref, type: rest_warehouse, code$: 10, description$: "Destination warehouse"},
            pooled$: {role: attr_scalar, type: sys_bool, code$: 11, description$: "Pooled"},
            total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 12, description$: "Total"},
            specify_cost$: {role: attr_scalar, type: sys_bool, code$: 13, description$: "Specify cost"},
            outputs$: {role: attr_table, type: rest_preparation$outputs, code$: 14, description$: "Outputs"},
            inputs$: {role: attr_table, type: rest_preparation$inputs, code$: 15, description$: "Inputs"},
            allocations$: {role: attr_table, type: rest_allocation, code$: 16, description$: "Allocations"},
            conversions$: {role: attr_table, type: rest_conversion, code$: 17, description$: "Conversions"},
        } as const satisfies SpecFields<Rest_preparation>),
    } as const satisfies MdModelClassSpec<Rest_preparation>
}

export type Rest_disassembly$outputs = typeof rest_disassembly$outputs
export class rest_disassembly$outputs extends md_memory_object {
    declare cost$: number
    declare cost_percent$: number
    declare line_key$: string
    declare part$: rest_production_part
    static spec_$: MdModelClassSpec<Rest_disassembly$outputs> = {
        staticFieldValues$: () => ({code$: 312, description$: "Disassembly outputs row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_disassembly$outputs>),
        instanceFields$: () => ({
            cost$: {role: attr_scalar, type: rest_amount, code$: 4, description$: "Cost"},
            cost_percent$: {role: attr_scalar, type: rest_norm, code$: 5, description$: "Cost percent"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 7, description$: "Line key"},
            part$: {role: attr_memory, type: rest_production_part, code$: 8, description$: "Part"},
        } as const satisfies SpecFields<Rest_disassembly$outputs>),
    } as const satisfies MdModelClassSpec<Rest_disassembly$outputs>
}

export type Rest_disassembly$inputs = typeof rest_disassembly$inputs
export class rest_disassembly$inputs extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    declare recipe$: Ref<rest_recipe>
    declare cost$: number
    declare line_key$: string
    declare outputs$: attr_table_wrapper<rest_disassembly$outputs>
    static spec_$: MdModelClassSpec<Rest_disassembly$inputs> = {
        staticFieldValues$: () => ({code$: 313, description$: "Disassembly inputs row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_disassembly$inputs>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            uom$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 3, description$: "Quantity"},
            recipe$: {role: attr_ref, type: rest_recipe, code$: 4, description$: "Recipe"},
            cost$: {role: attr_scalar, type: rest_amount, code$: 5, description$: "Cost"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 6, description$: "Line key"},
            outputs$: {role: attr_table, type: rest_disassembly$outputs, code$: 7, description$: "Outputs"},
        } as const satisfies SpecFields<Rest_disassembly$inputs>),
    } as const satisfies MdModelClassSpec<Rest_disassembly$inputs>
}

export type Rest_disassembly = typeof rest_disassembly
export class rest_disassembly extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare organization$: Ref<rest_organization>
    declare enterprise$: Ref<rest_enterprise>
    declare source_warehouse$: Ref<rest_warehouse>
    declare destination_warehouse$: Ref<rest_warehouse>
    declare total$: number
    declare specify_cost$: boolean
    declare inputs$: attr_table_wrapper<rest_disassembly$inputs>
    declare allocations$: attr_table_wrapper<rest_allocation>
    declare conversions$: attr_table_wrapper<rest_conversion>
    static spec_$: MdModelClassSpec<Rest_disassembly> = {
        staticFieldValues$: () => ({code$: 314, description$: "Disassembly", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.production_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_disassembly>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            editor$: {role: attr_ref, type: rest_user, code$: 3, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 4, description$: "Comment"},
            organization$: {role: attr_ref, type: rest_organization, code$: 5, description$: "Legal entity"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 6, description$: "Enterprise"},
            source_warehouse$: {role: attr_ref, type: rest_warehouse, code$: 7, description$: "Source warehouse"},
            destination_warehouse$: {role: attr_ref, type: rest_warehouse, code$: 8, description$: "Destination warehouse"},
            total$: {role: attr_scalar, type: rest_amount, code$: 9, description$: "Total"},
            specify_cost$: {role: attr_scalar, type: sys_bool, code$: 10, description$: "Specify cost"},
            inputs$: {role: attr_table, type: rest_disassembly$inputs, code$: 12, description$: "Inputs"},
            allocations$: {role: attr_table, type: rest_allocation, code$: 13, description$: "Allocations"},
            conversions$: {role: attr_table, type: rest_conversion, code$: 14, description$: "Conversions"},
        } as const satisfies SpecFields<Rest_disassembly>),
    } as const satisfies MdModelClassSpec<Rest_disassembly>
}

export type Rest_opening$goods = typeof rest_opening$goods
export class rest_opening$goods extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare quantity$: number
    declare amount$: number
    declare customs_number$: string
    declare importer$: Ref<rest_partner>
    declare supplier$: Ref<rest_partner>
    declare manufacturer$: boolean
    declare line_key$: string
    declare uom$: Ref<rest_uom>
    static spec_$: MdModelClassSpec<Rest_opening$goods> = {
        staticFieldValues$: () => ({code$: 315, description$: "Opening goods row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_opening$goods>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 2, description$: "Quantity"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 3, description$: "Amount"},
            customs_number$: {role: attr_scalar, type: rest_text_20, code$: 4, description$: "Customs number"},
            importer$: {role: attr_ref, type: rest_partner, code$: 5, description$: "Importer"},
            supplier$: {role: attr_ref, type: rest_partner, code$: 6, description$: "Supplier"},
            manufacturer$: {role: attr_scalar, type: sys_bool, code$: 7, description$: "Manufacturer"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 8, description$: "Line key"},
            uom$: {role: attr_ref, type: rest_uom, code$: 9, description$: "Uom"},
        } as const satisfies SpecFields<Rest_opening$goods>),
    } as const satisfies MdModelClassSpec<Rest_opening$goods>
}

export type Rest_opening$partner_balances = typeof rest_opening$partner_balances
export class rest_opening$partner_balances extends md_memory_object {
    declare partner$: Ref<rest_partner>
    declare amount$: number
    declare item$: RU<typeof rest_settlement_item>
    static spec_$: MdModelClassSpec<Rest_opening$partner_balances> = {
        staticFieldValues$: () => ({code$: 317, description$: "Opening partner balances row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_opening$partner_balances>),
        instanceFields$: () => ({
            partner$: {role: attr_ref, type: rest_partner, code$: 1, description$: "Partner"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 2, description$: "Amount"},
            item$: {role: attr_ref_union, type: rest_settlement_item, code$: 3, description$: "Item"},
        } as const satisfies SpecFields<Rest_opening$partner_balances>),
    } as const satisfies MdModelClassSpec<Rest_opening$partner_balances>
}

export type Rest_opening$cash_balances = typeof rest_opening$cash_balances
export class rest_opening$cash_balances extends md_memory_object {
    declare cash_location$: RU<typeof rest_cash_location_ref>
    declare currency$: Ref<rest_currency>
    declare amount$: number
    declare currency_amount$: number
    static spec_$: MdModelClassSpec<Rest_opening$cash_balances> = {
        staticFieldValues$: () => ({code$: 319, description$: "Opening cash balances row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_opening$cash_balances>),
        instanceFields$: () => ({
            cash_location$: {role: attr_ref_union, type: rest_cash_location_ref, code$: 1, description$: "Cash location"},
            currency$: {role: attr_ref, type: rest_currency, code$: 2, description$: "Currency"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 3, description$: "Amount"},
            currency_amount$: {role: attr_scalar, type: rest_amount, code$: 4, description$: "Currency amount"},
        } as const satisfies SpecFields<Rest_opening$cash_balances>),
    } as const satisfies MdModelClassSpec<Rest_opening$cash_balances>
}

export type Rest_opening$employee_balances = typeof rest_opening$employee_balances
export class rest_opening$employee_balances extends md_memory_object {
    declare employee$: Ref<rest_person>
    declare department$: Ref<rest_department>
    declare amount$: number
    declare accrual_period$: Date
    static spec_$: MdModelClassSpec<Rest_opening$employee_balances> = {
        staticFieldValues$: () => ({code$: 320, description$: "Opening employee balances row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_opening$employee_balances>),
        instanceFields$: () => ({
            employee$: {role: attr_ref, type: rest_person, code$: 1, description$: "Employee"},
            department$: {role: attr_ref, type: rest_department, code$: 2, description$: "Department"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 3, description$: "Amount"},
            accrual_period$: {role: attr_scalar, type: rest_date, code$: 4, description$: "Accrual period"},
        } as const satisfies SpecFields<Rest_opening$employee_balances>),
    } as const satisfies MdModelClassSpec<Rest_opening$employee_balances>
}

export type Rest_opening = typeof rest_opening
export class rest_opening extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare currency$: Ref<rest_currency>
    declare operation$: Ref<rest_opening_operation>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare organization$: Ref<rest_organization>
    declare enterprise$: Ref<rest_enterprise>
    declare warehouse$: Ref<rest_warehouse>
    declare total$: number
    declare partner_type$: Ref<rest_partner_type>
    declare goods$: attr_table_wrapper<rest_opening$goods>
    declare partner_balances$: attr_table_wrapper<rest_opening$partner_balances>
    declare cash_balances$: attr_table_wrapper<rest_opening$cash_balances>
    declare employee_balances$: attr_table_wrapper<rest_opening$employee_balances>
    declare allocations$: attr_table_wrapper<rest_allocation>
    static spec_$: MdModelClassSpec<Rest_opening> = {
        staticFieldValues$: () => ({code$: 321, description$: "Opening", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.enterprise_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_opening>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            currency$: {role: attr_ref, type: rest_currency, code$: 3, description$: "Currency"},
            operation$: {role: attr_ref, type: rest_opening_operation, code$: 4, description$: "Operation"},
            editor$: {role: attr_ref, type: rest_user, code$: 5, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 6, description$: "Comment"},
            organization$: {role: attr_ref, type: rest_organization, code$: 7, description$: "Legal entity"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 8, description$: "Enterprise"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 9, description$: "Warehouse"},
            total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 10, description$: "Total"},
            partner_type$: {role: attr_ref, type: rest_partner_type, code$: 11, description$: "Partner type"},
            goods$: {role: attr_table, type: rest_opening$goods, code$: 12, description$: "Goods"},
            partner_balances$: {role: attr_table, type: rest_opening$partner_balances, code$: 13, description$: "Partner balances"},
            cash_balances$: {role: attr_table, type: rest_opening$cash_balances, code$: 14, description$: "Cash balances"},
            employee_balances$: {role: attr_table, type: rest_opening$employee_balances, code$: 15, description$: "Employee balances"},
            allocations$: {role: attr_table, type: rest_allocation, code$: 16, description$: "Allocations"},
        } as const satisfies SpecFields<Rest_opening>),
    } as const satisfies MdModelClassSpec<Rest_opening>
}

export type Rest_customer_return$goods = typeof rest_customer_return$goods
export class rest_customer_return$goods extends md_memory_object {
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    declare partner_sku$: Ref<rest_partner_sku>
    declare stock_sku$: Ref<rest_sku>
    declare vat_rate$: Ref<rest_vat_rate>
    declare net_total$: number
    declare vat$: number
    declare gross_total$: number
    declare net_price$: number
    declare gross_price$: number
    declare line_key$: string
    static spec_$: MdModelClassSpec<Rest_customer_return$goods> = {
        staticFieldValues$: () => ({code$: 322, description$: "Customer return goods row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_customer_return$goods>),
        instanceFields$: () => ({
            uom$: {role: attr_ref, type: rest_uom, code$: 1, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 2, description$: "Quantity"},
            partner_sku$: {role: attr_ref, type: rest_partner_sku, code$: 3, description$: "Partner sku"},
            stock_sku$: {role: attr_ref, type: rest_sku, code$: 4, description$: "Stock sku"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 5, description$: "Vat rate"},
            net_total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 6, description$: "Net total"},
            vat$: {role: attr_scalar, type: rest_amount_unsigned, code$: 7, description$: "Vat"},
            gross_total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 8, description$: "Gross total"},
            net_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 9, description$: "Net price"},
            gross_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 10, description$: "Gross price"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 11, description$: "Line key"},
        } as const satisfies SpecFields<Rest_customer_return$goods>),
    } as const satisfies MdModelClassSpec<Rest_customer_return$goods>
}

export type Rest_customer_return = typeof rest_customer_return
export class rest_customer_return extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare currency$: Ref<rest_currency>
    declare sale$: Ref<rest_sale>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare partner$: Ref<rest_partner>
    declare organization$: Ref<rest_organization>
    declare department$: Ref<rest_department>
    declare enterprise$: Ref<rest_enterprise>
    declare write_off$: boolean
    declare expense_item$: Ref<rest_expense_item>
    declare includes_vat$: boolean
    declare total$: number
    declare goods$: attr_table_wrapper<rest_customer_return$goods>
    declare allocations$: attr_table_wrapper<rest_allocation>
    declare warehouse$: Ref<rest_warehouse>
    static spec_$: MdModelClassSpec<Rest_customer_return> = {
        static$: () => ({navigation_order_$: -10} as const satisfies SpecStatic<Rest_customer_return>),
        staticFieldValues$: () => ({code$: 323, description$: "Customer return", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.sales_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_customer_return>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            currency$: {role: attr_ref, type: rest_currency, code$: 3, description$: "Currency"},
            sale$: {role: attr_ref, type: rest_sale, code$: 4, description$: "Sale"},
            editor$: {role: attr_ref, type: rest_user, code$: 5, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 6, description$: "Comment"},
            partner$: {role: attr_ref, type: rest_partner, code$: 7, description$: "Partner"},
            organization$: {role: attr_ref, type: rest_organization, code$: 8, description$: "Legal entity"},
            department$: {role: attr_ref, type: rest_department, code$: 9, description$: "Department"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 10, description$: "Enterprise"},
            write_off$: {role: attr_scalar, type: sys_bool, code$: 11, description$: "Write off"},
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 12, description$: "Expense item"},
            includes_vat$: {role: attr_scalar, type: sys_bool, code$: 13, description$: "Includes vat"},
            total$: {role: attr_scalar, type: rest_amount, code$: 14, description$: "Total"},
            goods$: {role: attr_table, type: rest_customer_return$goods, code$: 15, description$: "Goods"},
            allocations$: {role: attr_table, type: rest_allocation, code$: 16, description$: "Allocations"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 17, description$: "Warehouse"},
        } as const satisfies SpecFields<Rest_customer_return>),
    } as const satisfies MdModelClassSpec<Rest_customer_return>
}

export type Rest_supplier_return$goods = typeof rest_supplier_return$goods
export class rest_supplier_return$goods extends md_memory_object {
    declare partner_sku$: RU<typeof rest_sku_or_partner_sku>
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    declare vat_rate$: Ref<rest_vat_rate>
    declare gross_price$: number
    declare net_price$: number
    declare vat$: number
    declare gross_total$: number
    declare net_total$: number
    declare stock_sku$: Ref<rest_sku>
    declare book_quantity$: number
    declare book_gross_price$: number
    declare book_net_price$: number
    declare receipt$: Ref<rest_receipt>
    declare cost$: number
    declare line_key$: string
    static spec_$: MdModelClassSpec<Rest_supplier_return$goods> = {
        staticFieldValues$: () => ({code$: 325, description$: "Supplier return goods row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_supplier_return$goods>),
        instanceFields$: () => ({
            partner_sku$: {role: attr_ref_union, type: rest_sku_or_partner_sku, code$: 1, description$: "Partner sku"},
            uom$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 3, description$: "Quantity"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 4, description$: "Vat rate"},
            gross_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 5, description$: "Gross price"},
            net_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 6, description$: "Net price"},
            vat$: {role: attr_scalar, type: rest_amount_unsigned, code$: 7, description$: "Vat"},
            gross_total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 8, description$: "Gross total"},
            net_total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 9, description$: "Net total"},
            stock_sku$: {role: attr_ref, type: rest_sku, code$: 10, description$: "Stock sku"},
            book_quantity$: {role: attr_scalar, type: rest_quantity_unsigned, code$: 11, description$: "Book quantity"},
            book_gross_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 12, description$: "Book gross price"},
            book_net_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 13, description$: "Book net price"},
            receipt$: {role: attr_ref, type: rest_receipt, code$: 14, description$: "Receipt"},
            cost$: {role: attr_scalar, type: rest_amount_unsigned, code$: 15, description$: "Cost"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 16, description$: "Line key"},
        } as const satisfies SpecFields<Rest_supplier_return$goods>),
    } as const satisfies MdModelClassSpec<Rest_supplier_return$goods>
}

export type Rest_supplier_return = typeof rest_supplier_return
export class rest_supplier_return extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare currency$: Ref<rest_currency>
    declare external_code$: string
    declare external_system$: Ref<rest_external_system>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare partner$: Ref<rest_partner>
    declare organization$: Ref<rest_organization>
    declare enterprise$: Ref<rest_enterprise>
    declare partner_input$: boolean
    declare warehouse$: Ref<rest_warehouse>
    declare includes_vat$: boolean
    declare total$: number
    declare specify_cost$: boolean
    declare apply_vat$: boolean
    declare goods$: attr_table_wrapper<rest_supplier_return$goods>
    declare allocations$: attr_table_wrapper<rest_allocation>
    static spec_$: MdModelClassSpec<Rest_supplier_return> = {
        staticFieldValues$: () => ({code$: 326, description$: "Supplier return", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.inventory_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_supplier_return>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            currency$: {role: attr_ref, type: rest_currency, code$: 3, description$: "Currency"},
            external_code$: {role: attr_scalar, type: rest_text_10, code$: 4, description$: "External code"},
            external_system$: {role: attr_ref, type: rest_external_system, code$: 5, description$: "External system"},
            editor$: {role: attr_ref, type: rest_user, code$: 6, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 7, description$: "Comment"},
            partner$: {role: attr_ref, type: rest_partner, code$: 8, description$: "Partner"},
            organization$: {role: attr_ref, type: rest_organization, code$: 9, description$: "Legal entity"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 10, description$: "Enterprise"},
            partner_input$: {role: attr_scalar, type: sys_bool, code$: 11, description$: "Partner input"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 12, description$: "Warehouse"},
            includes_vat$: {role: attr_scalar, type: sys_bool, code$: 13, description$: "Includes vat"},
            total$: {role: attr_scalar, type: rest_amount, code$: 14, description$: "Total"},
            specify_cost$: {role: attr_scalar, type: sys_bool, code$: 15, description$: "Specify cost"},
            apply_vat$: {role: attr_scalar, type: sys_bool, code$: 16, description$: "Apply vat"},
            goods$: {role: attr_table, type: rest_supplier_return$goods, code$: 17, description$: "Goods"},
            allocations$: {role: attr_table, type: rest_allocation, code$: 18, description$: "Allocations"},
        } as const satisfies SpecFields<Rest_supplier_return>),
    } as const satisfies MdModelClassSpec<Rest_supplier_return>
}

export type Rest_rate_unsigned = typeof rest_rate_unsigned
export class rest_rate_unsigned extends md_number {
    static folder_$ = "rates"
    static spec_$: MdModelClassSpec<Rest_rate_unsigned> = {
        staticFieldValues$: () => ({code$: 328, description$: "Nonnegative rate or conversion (15,4)", digit_count$: 15, precision$: 4, mode$: sys_number_mode.unsigned$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_rate_unsigned>),
    } as const satisfies MdModelClassSpec<Rest_rate_unsigned>
}

export type Rest_cash_out$payroll = typeof rest_cash_out$payroll
export class rest_cash_out$payroll extends md_memory_object {
    declare employee$: Ref<rest_person>
    declare department$: Ref<rest_department>
    declare accrual_period$: Date
    declare amount$: number
    static spec_$: MdModelClassSpec<Rest_cash_out$payroll> = {
        staticFieldValues$: () => ({code$: 330, description$: "Cash out payroll row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_out$payroll>),
        instanceFields$: () => ({
            employee$: {role: attr_ref, type: rest_person, code$: 1, description$: "Employee"},
            department$: {role: attr_ref, type: rest_department, code$: 2, description$: "Department"},
            accrual_period$: {role: attr_scalar, type: rest_date, code$: 3, description$: "Accrual period"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 4, description$: "Amount"},
        } as const satisfies SpecFields<Rest_cash_out$payroll>),
    } as const satisfies MdModelClassSpec<Rest_cash_out$payroll>
}

export type Rest_cash_out$payment_details = typeof rest_cash_out$payment_details
export class rest_cash_out$payment_details extends md_memory_object {
    declare settlement_document$: RU<typeof rest_outgoing_settlement>
    declare multiplier$: number
    declare exchange_rate$: number
    declare vat_rate$: Ref<rest_vat_rate>
    declare vat$: number
    declare payment_amount$: number
    declare item$: RU<typeof rest_settlement_item>
    static spec_$: MdModelClassSpec<Rest_cash_out$payment_details> = {
        staticFieldValues$: () => ({code$: 334, description$: "Cash out payment details row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_out$payment_details>),
        instanceFields$: () => ({
            settlement_document$: {role: attr_ref_union, type: rest_outgoing_settlement, code$: 1, description$: "Settlement document"},
            multiplier$: {role: attr_scalar, type: sys_number, code$: 2, description$: "Multiplier"},
            exchange_rate$: {role: attr_scalar, type: rest_rate_unsigned, code$: 3, description$: "Exchange rate"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 4, description$: "Vat rate"},
            vat$: {role: attr_scalar, type: rest_amount_unsigned, code$: 5, description$: "Vat"},
            payment_amount$: {role: attr_scalar, type: rest_amount_unsigned, code$: 6, description$: "Payment amount"},
            item$: {role: attr_ref_union, type: rest_settlement_item, code$: 7, description$: "Item"},
        } as const satisfies SpecFields<Rest_cash_out$payment_details>),
    } as const satisfies MdModelClassSpec<Rest_cash_out$payment_details>
}

export type Rest_cash_out$other_expenses = typeof rest_cash_out$other_expenses
export class rest_cash_out$other_expenses extends md_memory_object {
    declare memo$: string
    declare amount$: number
    static spec_$: MdModelClassSpec<Rest_cash_out$other_expenses> = {
        staticFieldValues$: () => ({code$: 335, description$: "Cash out other expenses row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_out$other_expenses>),
        instanceFields$: () => ({
            memo$: {role: attr_scalar, type: sys_string100, code$: 1, description$: "Memo"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 2, description$: "Amount"},
        } as const satisfies SpecFields<Rest_cash_out$other_expenses>),
    } as const satisfies MdModelClassSpec<Rest_cash_out$other_expenses>
}

export type Rest_cash_out = typeof rest_cash_out
export class rest_cash_out extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare currency$: Ref<rest_currency>
    declare purchase_currency$: Ref<rest_currency>
    declare operation$: Ref<rest_expense_operation>
    declare basis$: RU<typeof rest_cash_out_basis>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare partner$: Ref<rest_partner>
    declare offset_location$: RU<typeof rest_cash_location_ref>
    declare offset_cash$: boolean
    declare offset_organization$: Ref<rest_organization>
    declare exchange_rate$: number
    declare purchase_rate$: number
    declare cash_location$: RU<typeof rest_cash_location_ref>
    declare cash$: boolean
    declare organization$: Ref<rest_organization>
    declare department$: Ref<rest_department>
    declare enterprise$: Ref<rest_enterprise>
    declare cash_item$: Ref<rest_cash_flow_item>
    declare total$: number
    declare purchase_amount$: number
    declare person$: Ref<rest_person>
    declare payroll$: attr_table_wrapper<rest_cash_out$payroll>
    declare payment_details$: attr_table_wrapper<rest_cash_out$payment_details>
    declare other_expenses$: attr_table_wrapper<rest_cash_out$other_expenses>
    declare transfer_from$: Ref<rest_cash_in>
    static spec_$: MdModelClassSpec<Rest_cash_out> = {
        static$: () => ({navigation_order_$: -10} as const satisfies SpecStatic<Rest_cash_out>),
        staticFieldValues$: () => ({code$: 336, description$: "Cash out", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.money_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_out>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            transfer_from$: {role: attr_ref, type: rest_cash_in, code$: 27, description$: "Transfer from"},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            currency$: {role: attr_ref, type: rest_currency, code$: 3, description$: "Currency"},
            purchase_currency$: {role: attr_ref, type: rest_currency, code$: 4, description$: "Purchase currency"},
            operation$: {role: attr_ref, type: rest_expense_operation, code$: 5, description$: "Operation"},
            basis$: {role: attr_ref_union, type: rest_cash_out_basis, code$: 6, description$: "Basis"},
            editor$: {role: attr_ref, type: rest_user, code$: 7, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 8, description$: "Comment"},
            partner$: {role: attr_ref, type: rest_partner, code$: 9, description$: "Partner"},
            offset_location$: {role: attr_ref_union, type: rest_cash_location_ref, code$: 10, description$: "Offset location"},
            offset_cash$: {role: attr_scalar, type: sys_bool, code$: 11, description$: "Offset cash"},
            offset_organization$: {role: attr_ref, type: rest_organization, code$: 12, description$: "Offset legal entity"},
            exchange_rate$: {role: attr_scalar, type: rest_rate_unsigned, code$: 13, description$: "Exchange rate"},
            purchase_rate$: {role: attr_scalar, type: rest_rate_unsigned, code$: 14, description$: "Purchase rate"},
            cash_location$: {role: attr_ref_union, type: rest_cash_location_ref, code$: 15, description$: "Cash location"},
            cash$: {role: attr_scalar, type: sys_bool, code$: 16, description$: "Cash"},
            organization$: {role: attr_ref, type: rest_organization, code$: 17, description$: "Legal entity"},
            department$: {role: attr_ref, type: rest_department, code$: 18, description$: "Department"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 19, description$: "Enterprise"},
            cash_item$: {role: attr_ref, type: rest_cash_flow_item, code$: 20, description$: "Cash item"},
            total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 21, description$: "Total"},
            purchase_amount$: {role: attr_scalar, type: rest_rate_unsigned, code$: 22, description$: "Purchase amount"},
            person$: {role: attr_ref, type: rest_person, code$: 23, description$: "Person"},
            payroll$: {role: attr_table, type: rest_cash_out$payroll, code$: 24, description$: "Payroll"},
            payment_details$: {role: attr_table, type: rest_cash_out$payment_details, code$: 25, description$: "Payment details"},
            other_expenses$: {role: attr_table, type: rest_cash_out$other_expenses, code$: 26, description$: "Other expenses"},
        } as const satisfies SpecFields<Rest_cash_out>),
    } as const satisfies MdModelClassSpec<Rest_cash_out>
}

export type Rest_offset_partners_row_basis_type = typeof rest_offset_partners_row_basis_type
export class rest_offset_partners_row_basis_type extends md_ref_union {
    static folder_$ = "settlement_bases"
    declare static types$: (typeof rest_opening | typeof rest_sale | typeof rest_receipt | typeof rest_service_receipt)
    static spec_$: MdModelClassSpec<Rest_offset_partners_row_basis_type> = {
        staticFieldValues$: () => ({code$: 339, description$: "Offset partners row basis type", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_offset_partners_row_basis_type>),
        types$: () => ([rest_opening, rest_sale, rest_receipt, rest_service_receipt] as const satisfies SpecTypes<Rest_offset_partners_row_basis_type>),
    } as const satisfies MdModelClassSpec<Rest_offset_partners_row_basis_type>
}

export type Rest_offset$partners = typeof rest_offset$partners
export class rest_offset$partners extends md_memory_object {
    declare partner$: Ref<rest_partner>
    declare partner_type$: Ref<rest_partner_type>
    declare amount$: number
    declare item$: RU<typeof rest_settlement_item>
    declare basis$: RU<typeof rest_offset_partners_row_basis_type>
    static spec_$: MdModelClassSpec<Rest_offset$partners> = {
        staticFieldValues$: () => ({code$: 340, description$: "Offset partners row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_offset$partners>),
        instanceFields$: () => ({
            partner$: {role: attr_ref, type: rest_partner, code$: 1, description$: "Partner"},
            partner_type$: {role: attr_ref, type: rest_partner_type, code$: 2, description$: "Partner type"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 3, description$: "Amount"},
            item$: {role: attr_ref_union, type: rest_settlement_item, code$: 4, description$: "Item"},
            basis$: {role: attr_ref_union, type: rest_offset_partners_row_basis_type, code$: 5, description$: "Basis"},
        } as const satisfies SpecFields<Rest_offset$partners>),
    } as const satisfies MdModelClassSpec<Rest_offset$partners>
}

export type Rest_offset$costs = typeof rest_offset$costs
export class rest_offset$costs extends md_memory_object {
    declare expense_item$: Ref<rest_expense_item>
    declare department$: Ref<rest_department>
    declare amount$: number
    static spec_$: MdModelClassSpec<Rest_offset$costs> = {
        staticFieldValues$: () => ({code$: 341, description$: "Offset costs row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_offset$costs>),
        instanceFields$: () => ({
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 1, description$: "Expense item"},
            department$: {role: attr_ref, type: rest_department, code$: 2, description$: "Department"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 3, description$: "Amount"},
        } as const satisfies SpecFields<Rest_offset$costs>),
    } as const satisfies MdModelClassSpec<Rest_offset$costs>
}

export type Rest_offset = typeof rest_offset
export class rest_offset extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare enterprise$: Ref<rest_enterprise>
    declare organization$: Ref<rest_organization>
    declare partner$: Ref<rest_partner>
    declare partner_type$: Ref<rest_partner_type>
    declare item$: RU<typeof rest_settlement_item>
    declare basis$: RU<typeof rest_offset_partners_row_basis_type>
    declare total$: number
    declare partners$: attr_table_wrapper<rest_offset$partners>
    declare costs$: attr_table_wrapper<rest_offset$costs>
    static spec_$: MdModelClassSpec<Rest_offset> = {
        staticFieldValues$: () => ({code$: 342, description$: "Offset", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.finance_documents$, codes_periodicity$: sys_codes_periodicity.non_periodical$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_offset>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_9},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            editor$: {role: attr_ref, type: rest_user, code$: 3, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 4, description$: "Comment"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 5, description$: "Enterprise"},
            organization$: {role: attr_ref, type: rest_organization, code$: 6, description$: "Legal entity"},
            partner$: {role: attr_ref, type: rest_partner, code$: 7, description$: "Partner"},
            partner_type$: {role: attr_ref, type: rest_partner_type, code$: 8, description$: "Partner type"},
            item$: {role: attr_ref_union, type: rest_settlement_item, code$: 9, description$: "Item"},
            basis$: {role: attr_ref_union, type: rest_offset_partners_row_basis_type, code$: 10, description$: "Basis"},
            total$: {role: attr_scalar, type: rest_amount, code$: 11, description$: "Total"},
            partners$: {role: attr_table, type: rest_offset$partners, code$: 12, description$: "Partners"},
            costs$: {role: attr_table, type: rest_offset$costs, code$: 13, description$: "Costs"},
        } as const satisfies SpecFields<Rest_offset>),
    } as const satisfies MdModelClassSpec<Rest_offset>
}

export type Rest_inventory$stock = typeof rest_inventory$stock
export class rest_inventory$stock extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    declare write_off$: boolean
    declare reconciled$: boolean
    declare line_key$: string
    declare book_quantity$: number
    declare actual_quantity$: number
    static spec_$: MdModelClassSpec<Rest_inventory$stock> = {
        staticFieldValues$: () => ({code$: 343, description$: "Inventory stock row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_inventory$stock>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            uom$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 3, description$: "Quantity"},
            write_off$: {role: attr_scalar, type: sys_bool, code$: 5, description$: "Write off"},
            reconciled$: {role: attr_scalar, type: sys_bool, code$: 6, description$: "Reconciled"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 7, description$: "Line key"},
            book_quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 8, description$: "Book quantity"},
            actual_quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 9, description$: "Actual quantity"},
        } as const satisfies SpecFields<Rest_inventory$stock>),
    } as const satisfies MdModelClassSpec<Rest_inventory$stock>
}

export type Rest_inventory$components = typeof rest_inventory$components
export class rest_inventory$components extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare actual_quantity$: number
    declare cost$: number
    declare line_key$: string
    declare uom$: Ref<rest_uom>
    declare book_quantity$: number
    static spec_$: MdModelClassSpec<Rest_inventory$components> = {
        staticFieldValues$: () => ({code$: 344, description$: "Inventory components row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_inventory$components>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            actual_quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 2, description$: "Actual quantity"},
            cost$: {role: attr_scalar, type: rest_amount, code$: 3, description$: "Cost"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 4, description$: "Line key"},
            uom$: {role: attr_ref, type: rest_uom, code$: 5, description$: "Uom"},
            book_quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 6, description$: "Book quantity"},
        } as const satisfies SpecFields<Rest_inventory$components>),
    } as const satisfies MdModelClassSpec<Rest_inventory$components>
}

export type Rest_inventory = typeof rest_inventory
export class rest_inventory extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare external_code$: string
    declare external_system$: Ref<rest_external_system>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare organization$: Ref<rest_organization>
    declare enterprise$: Ref<rest_enterprise>
    declare warehouse$: Ref<rest_warehouse>
    declare gain_item$: Ref<rest_expense_item>
    declare loss_item$: Ref<rest_expense_item>
    declare total$: number
    declare specify_cost$: boolean
    declare stock$: attr_tree_wrapper<rest_inventory$stock>
    declare components$: attr_table_wrapper<rest_inventory$components>
    declare allocations$: attr_table_wrapper<rest_inventory$allocations>
    declare separate_acts$: boolean
    static spec_$: MdModelClassSpec<Rest_inventory> = {
        staticFieldValues$: () => ({code$: 345, description$: "Inventory", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.inventory_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_inventory>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            separate_acts$: {role: attr_scalar, type: sys_bool, code$: 17, description$: "Separate acts"},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            external_code$: {role: attr_scalar, type: rest_text_10, code$: 3, description$: "External code"},
            external_system$: {role: attr_ref, type: rest_external_system, code$: 4, description$: "External system"},
            editor$: {role: attr_ref, type: rest_user, code$: 5, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 6, description$: "Comment"},
            organization$: {role: attr_ref, type: rest_organization, code$: 7, description$: "Legal entity"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 8, description$: "Enterprise"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 9, description$: "Warehouse"},
            gain_item$: {role: attr_ref, type: rest_expense_item, code$: 10, description$: "Gain item"},
            loss_item$: {role: attr_ref, type: rest_expense_item, code$: 11, description$: "Loss item"},
            total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 12, description$: "Total"},
            specify_cost$: {role: attr_scalar, type: sys_bool, code$: 13, description$: "Specify cost"},
            stock$: {role: attr_tree, type: rest_inventory$stock, code$: 14, description$: "Stock"},
            components$: {role: attr_table, type: rest_inventory$components, code$: 15, description$: "Components"},
            allocations$: {role: attr_table, type: rest_inventory$allocations, code$: 16, description$: "Allocations"},
        } as const satisfies SpecFields<Rest_inventory>),
    } as const satisfies MdModelClassSpec<Rest_inventory>
}

export type Rest_text_13 = typeof rest_text_13
export class rest_text_13 extends md_string {
    static spec_$: MdModelClassSpec<Rest_text_13> = {
        staticFieldValues$: () => ({code$: 346, description$: "Operation number (13)", length$: 13, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_text_13>),
    } as const satisfies MdModelClassSpec<Rest_text_13>
}

export type Rest_shift$operations = typeof rest_shift$operations
export class rest_shift$operations extends md_memory_object {
    declare operation_end$: Date
    declare operation_start$: Date
    declare cashier$: Ref<rest_person>
    declare operation_number$: string
    declare waiter$: Ref<rest_person>
    declare department$: Ref<rest_department>
    declare expense_item$: Ref<rest_expense_item>
    declare error_text$: string
    declare lines$: attr_tree_wrapper<rest_shift$lines>
    declare payment_types$: attr_table_wrapper<rest_shift$payment_types>
    static spec_$: MdModelClassSpec<Rest_shift$operations> = {
        staticFieldValues$: () => ({code$: 347, description$: "Shift operations row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_shift$operations>),
        instanceFields$: () => ({
            operation_end$: {role: attr_scalar, type: sys_data_time, code$: 1, description$: "Operation end"},
            operation_start$: {role: attr_scalar, type: sys_data_time, code$: 2, description$: "Operation start"},
            cashier$: {role: attr_ref, type: rest_person, code$: 3, description$: "Cashier"},
            operation_number$: {role: attr_scalar, type: rest_text_13, code$: 4, description$: "Operation number"},
            waiter$: {role: attr_ref, type: rest_person, code$: 5, description$: "Waiter"},
            department$: {role: attr_ref, type: rest_department, code$: 6, description$: "Department"},
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 7, description$: "Expense item"},
            error_text$: {role: attr_scalar, type: sys_string, code$: 8, description$: "Error text"},
            lines$: {role: attr_tree, type: rest_shift$lines, code$: 10, description$: "Lines"},
            payment_types$: {role: attr_table, type: rest_shift$payment_types, code$: 11, description$: "Payment types"},
        } as const satisfies SpecFields<Rest_shift$operations>),
    } as const satisfies MdModelClassSpec<Rest_shift$operations>
}

export type Rest_shift$lines = typeof rest_shift$lines
export class rest_shift$lines extends md_memory_object {
    declare quantity$: number
    declare sku$: Ref<rest_sku>
    declare department$: Ref<rest_department>
    declare discount$: Ref<rest_discount>
    declare vat_rate$: Ref<rest_vat_rate>
    declare vat$: number
    declare discount_amount$: number
    declare gross_total$: number
    declare gross_price$: number
    declare line_key$: string
    declare uom$: Ref<rest_uom>
    declare component_of$: string
    static spec_$: MdModelClassSpec<Rest_shift$lines> = {
        staticFieldValues$: () => ({code$: 348, description$: "Shift lines row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_shift$lines>),
        instanceFields$: () => ({
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 2, description$: "Quantity"},
            sku$: {role: attr_ref, type: rest_sku, code$: 3, description$: "Sku"},
            department$: {role: attr_ref, type: rest_department, code$: 5, description$: "Department"},
            discount$: {role: attr_ref, type: rest_discount, code$: 6, description$: "Discount"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 7, description$: "Vat rate"},
            vat$: {role: attr_scalar, type: rest_amount_unsigned, code$: 8, description$: "Vat"},
            discount_amount$: {role: attr_scalar, type: rest_amount, code$: 9, description$: "Discount amount"},
            gross_total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 10, description$: "Gross total"},
            gross_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 11, description$: "Gross price"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 12, description$: "Line key"},
            uom$: {role: attr_ref, type: rest_uom, code$: 13, description$: "Uom"},
            component_of$: {role: attr_scalar, type: sys_uuid, code$: 15, description$: "Component of"},
        } as const satisfies SpecFields<Rest_shift$lines>),
    } as const satisfies MdModelClassSpec<Rest_shift$lines>
}

export type Rest_shift$payment_types = typeof rest_shift$payment_types
export class rest_shift$payment_types extends md_memory_object {
    declare payment_type$: Ref<rest_payment_type>
    declare amount$: number
    declare partner$: Ref<rest_partner>
    static spec_$: MdModelClassSpec<Rest_shift$payment_types> = {
        staticFieldValues$: () => ({code$: 349, description$: "Shift payment types row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_shift$payment_types>),
        instanceFields$: () => ({
            payment_type$: {role: attr_ref, type: rest_payment_type, code$: 2, description$: "Payment type"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 3, description$: "Amount"},
            partner$: {role: attr_ref, type: rest_partner, code$: 4, description$: "Partner"},
        } as const satisfies SpecFields<Rest_shift$payment_types>),
    } as const satisfies MdModelClassSpec<Rest_shift$payment_types>
}

export type Rest_shift$discounts = typeof rest_shift$discounts
export class rest_shift$discounts extends md_memory_object {
    declare discount$: Ref<rest_discount>
    static spec_$: MdModelClassSpec<Rest_shift$discounts> = {
        staticFieldValues$: () => ({code$: 350, description$: "Shift discounts row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_shift$discounts>),
        instanceFields$: () => ({
            discount$: {role: attr_ref, type: rest_discount, code$: 1, description$: "Discount"},
        } as const satisfies SpecFields<Rest_shift$discounts>),
    } as const satisfies MdModelClassSpec<Rest_shift$discounts>
}

export type Rest_shift = typeof rest_shift
export class rest_shift extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare cash_receipt$: Ref<rest_cash_in>
    declare supervisor$: Ref<rest_person>
    declare editor$: Ref<rest_user>
    declare till$: Ref<rest_till>
    declare comment$: string
    declare machine_model$: string
    declare organization$: Ref<rest_organization>
    declare responsible$: Ref<rest_person>
    declare management_enabled$: boolean
    declare enterprise$: Ref<rest_enterprise>
    declare accepted_by$: Ref<rest_user>
    declare partner_input$: boolean
    declare card_received$: number
    declare unpaid_received$: number
    declare credit_received$: number
    declare cash_received$: number
    declare accepted$: boolean
    declare head_cashier$: Ref<rest_person>
    declare income_item$: Ref<rest_income_item>
    declare card_total$: number
    declare credit_total$: number
    declare revenue$: number
    declare total$: number
    declare payable$: number
    declare cash_total$: number
    declare unpaid$: number
    declare discount_total$: number
    declare apply_vat$: boolean
    declare operations$: attr_table_wrapper<rest_shift$operations>
    declare lines$: attr_tree_wrapper<rest_shift$lines>
    declare payment_types$: attr_table_wrapper<rest_shift$payment_types>
    declare discounts$: attr_table_wrapper<rest_shift$discounts>
    declare allocations$: attr_table_wrapper<rest_allocation>
    declare warehouse$: Ref<rest_warehouse>
    declare customer$: Ref<rest_partner>
    static spec_$: MdModelClassSpec<Rest_shift> = {
        staticFieldValues$: () => ({code$: 351, description$: "Shift", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.sales_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_shift>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            cash_receipt$: {role: attr_ref, type: rest_cash_in, code$: 3, description$: "Cash receipt"},
            supervisor$: {role: attr_ref, type: rest_person, code$: 4, description$: "Supervisor"},
            editor$: {role: attr_ref, type: rest_user, code$: 5, description$: "Editor"},
            till$: {role: attr_ref, type: rest_till, code$: 6, description$: "Till"},
            comment$: {role: attr_scalar, type: sys_string, code$: 7, description$: "Comment"},
            machine_model$: {role: attr_scalar, type: sys_string100, code$: 8, description$: "Machine model"},
            organization$: {role: attr_ref, type: rest_organization, code$: 9, description$: "Legal entity"},
            responsible$: {role: attr_ref, type: rest_person, code$: 10, description$: "Responsible"},
            management_enabled$: {role: attr_scalar, type: sys_bool, code$: 11, description$: "Management enabled"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 12, description$: "Enterprise"},
            accepted_by$: {role: attr_ref, type: rest_user, code$: 13, description$: "Accepted by"},
            partner_input$: {role: attr_scalar, type: sys_bool, code$: 14, description$: "Partner input"},
            card_received$: {role: attr_scalar, type: rest_amount, code$: 15, description$: "Card received"},
            unpaid_received$: {role: attr_scalar, type: rest_amount, code$: 16, description$: "Unpaid received"},
            credit_received$: {role: attr_scalar, type: rest_amount, code$: 17, description$: "Credit received"},
            cash_received$: {role: attr_scalar, type: rest_amount, code$: 18, description$: "Cash received"},
            accepted$: {role: attr_scalar, type: sys_bool, code$: 19, description$: "Accepted"},
            head_cashier$: {role: attr_ref, type: rest_person, code$: 20, description$: "Head cashier"},
            income_item$: {role: attr_ref, type: rest_income_item, code$: 21, description$: "Income item"},
            card_total$: {role: attr_scalar, type: rest_amount, code$: 22, description$: "Card total"},
            credit_total$: {role: attr_scalar, type: rest_amount, code$: 23, description$: "Credit total"},
            revenue$: {role: attr_scalar, type: rest_amount, code$: 24, description$: "Revenue"},
            total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 25, description$: "Total"},
            payable$: {role: attr_scalar, type: rest_amount, code$: 26, description$: "Payable"},
            cash_total$: {role: attr_scalar, type: rest_amount, code$: 27, description$: "Cash total"},
            unpaid$: {role: attr_scalar, type: rest_amount, code$: 28, description$: "Unpaid"},
            discount_total$: {role: attr_scalar, type: rest_amount, code$: 29, description$: "Discount total"},
            apply_vat$: {role: attr_scalar, type: sys_bool, code$: 30, description$: "Apply vat"},
            operations$: {role: attr_table, type: rest_shift$operations, code$: 31, description$: "Operations"},
            lines$: {role: attr_tree, type: rest_shift$lines, code$: 32, description$: "Lines"},
            payment_types$: {role: attr_table, type: rest_shift$payment_types, code$: 33, description$: "Payment types"},
            discounts$: {role: attr_table, type: rest_shift$discounts, code$: 34, description$: "Discounts"},
            allocations$: {role: attr_table, type: rest_allocation, code$: 35, description$: "Allocations"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 36, description$: "Warehouse"},
            customer$: {role: attr_ref, type: rest_partner, code$: 37, description$: "Customer"},
        } as const satisfies SpecFields<Rest_shift>),
    } as const satisfies MdModelClassSpec<Rest_shift>
}

export type Rest_dividends$accruals = typeof rest_dividends$accruals
export class rest_dividends$accruals extends md_memory_object {
    declare founder$: Ref<rest_partner>
    declare amount$: number
    static spec_$: MdModelClassSpec<Rest_dividends$accruals> = {
        staticFieldValues$: () => ({code$: 352, description$: "Dividends accruals row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_dividends$accruals>),
        instanceFields$: () => ({
            founder$: {role: attr_ref, type: rest_partner, code$: 1, description$: "Founder"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 2, description$: "Amount"},
        } as const satisfies SpecFields<Rest_dividends$accruals>),
    } as const satisfies MdModelClassSpec<Rest_dividends$accruals>
}

export type Rest_dividends = typeof rest_dividends
export class rest_dividends extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare payment_date$: Date
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare organization$: Ref<rest_organization>
    declare management_enabled$: boolean
    declare enterprise$: Ref<rest_enterprise>
    declare total$: number
    declare accruals$: attr_table_wrapper<rest_dividends$accruals>
    static spec_$: MdModelClassSpec<Rest_dividends> = {
        staticFieldValues$: () => ({code$: 353, description$: "Dividends", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.finance_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_dividends>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            payment_date$: {role: attr_scalar, type: rest_date, code$: 3, description$: "Payment date"},
            editor$: {role: attr_ref, type: rest_user, code$: 4, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 5, description$: "Comment"},
            organization$: {role: attr_ref, type: rest_organization, code$: 6, description$: "Legal entity"},
            management_enabled$: {role: attr_scalar, type: sys_bool, code$: 7, description$: "Management enabled"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 8, description$: "Enterprise"},
            total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 9, description$: "Total"},
            accruals$: {role: attr_table, type: rest_dividends$accruals, code$: 10, description$: "Accruals"},
        } as const satisfies SpecFields<Rest_dividends>),
    } as const satisfies MdModelClassSpec<Rest_dividends>
}

export type Rest_payroll_basis_type = typeof rest_payroll_basis_type
export class rest_payroll_basis_type extends md_ref_union {
    declare static types$: (typeof rest_timesheet | typeof rest_banquet)
    static spec_$: MdModelClassSpec<Rest_payroll_basis_type> = {
        staticFieldValues$: () => ({code$: 354, description$: "Payroll basis type", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_payroll_basis_type>),
        types$: () => ([rest_timesheet, rest_banquet] as const satisfies SpecTypes<Rest_payroll_basis_type>),
    } as const satisfies MdModelClassSpec<Rest_payroll_basis_type>
}

export type Rest_payroll$employees = typeof rest_payroll$employees
export class rest_payroll$employees extends md_memory_object {
    declare person$: Ref<rest_person>
    declare accrual_type$: Ref<rest_accrual_type>
    declare quantity$: number
    declare rate$: number
    declare amount$: number
    declare position$: Ref<rest_position>
    static spec_$: MdModelClassSpec<Rest_payroll$employees> = {
        staticFieldValues$: () => ({code$: 356, description$: "Payroll employees row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_payroll$employees>),
        instanceFields$: () => ({
            person$: {role: attr_ref, type: rest_person, code$: 1, description$: "Person"},
            accrual_type$: {role: attr_ref, type: rest_accrual_type, code$: 2, description$: "Accrual type"},
            quantity$: {role: attr_scalar, type: rest_norm, code$: 3, description$: "Quantity"},
            rate$: {role: attr_scalar, type: rest_decimal_6, code$: 4, description$: "Rate"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 5, description$: "Amount"},
            position$: {role: attr_ref, type: rest_position, code$: 6, description$: "Position"},
        } as const satisfies SpecFields<Rest_payroll$employees>),
    } as const satisfies MdModelClassSpec<Rest_payroll$employees>
}

export type Rest_payroll$commissions = typeof rest_payroll$commissions
export class rest_payroll$commissions extends md_memory_object {
    declare expense_item$: Ref<rest_expense_item>
    declare amount$: number
    static spec_$: MdModelClassSpec<Rest_payroll$commissions> = {
        staticFieldValues$: () => ({code$: 357, description$: "Payroll commissions row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_payroll$commissions>),
        instanceFields$: () => ({
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 1, description$: "Expense item"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 2, description$: "Amount"},
        } as const satisfies SpecFields<Rest_payroll$commissions>),
    } as const satisfies MdModelClassSpec<Rest_payroll$commissions>
}

export type Rest_payroll = typeof rest_payroll
export class rest_payroll extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare enterprise$: Ref<rest_enterprise>
    declare accrual_period$: Date
    declare comment$: string
    declare author$: Ref<rest_user>
    declare basis$: RU<typeof rest_payroll_basis_type>
    declare department$: Ref<rest_department>
    declare editor$: Ref<rest_user>
    declare total$: number
    declare external_payment$: boolean
    declare partner$: Ref<rest_partner>
    declare expense_item$: Ref<rest_expense_item>
    declare employees$: attr_table_wrapper<rest_payroll$employees>
    declare commissions$: attr_table_wrapper<rest_payroll$commissions>
    static spec_$: MdModelClassSpec<Rest_payroll> = {
        static$: () => ({navigation_order_$: -10} as const satisfies SpecStatic<Rest_payroll>),
        staticFieldValues$: () => ({code$: 358, description$: "Payroll", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.personnel_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_payroll>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 2, description$: "Enterprise"},
            accrual_period$: {role: attr_scalar, type: rest_date, code$: 3, description$: "Accrual period"},
            comment$: {role: attr_scalar, type: sys_string, code$: 4, description$: "Comment"},
            author$: {role: attr_ref, type: rest_user, code$: 5, description$: "Author"},
            basis$: {role: attr_ref_union, type: rest_payroll_basis_type, code$: 6, description$: "Basis"},
            department$: {role: attr_ref, type: rest_department, code$: 7, description$: "Department"},
            editor$: {role: attr_ref, type: rest_user, code$: 8, description$: "Editor"},
            total$: {role: attr_scalar, type: rest_amount, code$: 9, description$: "Total"},
            external_payment$: {role: attr_scalar, type: sys_bool, code$: 10, description$: "External payment"},
            partner$: {role: attr_ref, type: rest_partner, code$: 11, description$: "Partner"},
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 12, description$: "Expense item"},
            employees$: {role: attr_table, type: rest_payroll$employees, code$: 13, description$: "Employees"},
            commissions$: {role: attr_table, type: rest_payroll$commissions, code$: 14, description$: "Commissions"},
        } as const satisfies SpecFields<Rest_payroll>),
    } as const satisfies MdModelClassSpec<Rest_payroll>
}

export type Rest_surplus$goods = typeof rest_surplus$goods
export class rest_surplus$goods extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    declare cost$: number
    declare line_key$: string
    static spec_$: MdModelClassSpec<Rest_surplus$goods> = {
        staticFieldValues$: () => ({code$: 359, description$: "Surplus goods row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_surplus$goods>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            uom$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 3, description$: "Quantity"},
            cost$: {role: attr_scalar, type: rest_amount, code$: 4, description$: "Cost"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 5, description$: "Line key"},
        } as const satisfies SpecFields<Rest_surplus$goods>),
    } as const satisfies MdModelClassSpec<Rest_surplus$goods>
}

export type Rest_surplus = typeof rest_surplus
export class rest_surplus extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare external_code$: string
    declare external_system$: Ref<rest_external_system>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare source_number$: string
    declare organization$: Ref<rest_organization>
    declare enterprise$: Ref<rest_enterprise>
    declare warehouse$: Ref<rest_warehouse>
    declare expense_item$: Ref<rest_expense_item>
    declare total$: number
    declare specify_cost$: boolean
    declare goods$: attr_table_wrapper<rest_surplus$goods>
    declare allocations$: attr_table_wrapper<rest_allocation>
    declare inventory$: Ref<rest_inventory>
    static spec_$: MdModelClassSpec<Rest_surplus> = {
        staticFieldValues$: () => ({code$: 360, description$: "Surplus", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.inventory_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_surplus>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            inventory$: {role: attr_ref, type: rest_inventory, code$: 16, description$: "Inventory"},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            external_code$: {role: attr_scalar, type: rest_text_10, code$: 3, description$: "External code"},
            external_system$: {role: attr_ref, type: rest_external_system, code$: 4, description$: "External system"},
            editor$: {role: attr_ref, type: rest_user, code$: 5, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 6, description$: "Comment"},
            source_number$: {role: attr_scalar, type: rest_text_20, code$: 7, description$: "Source number"},
            organization$: {role: attr_ref, type: rest_organization, code$: 8, description$: "Legal entity"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 9, description$: "Enterprise"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 10, description$: "Warehouse"},
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 11, description$: "Expense item"},
            total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 12, description$: "Total"},
            specify_cost$: {role: attr_scalar, type: sys_bool, code$: 13, description$: "Specify cost"},
            goods$: {role: attr_table, type: rest_surplus$goods, code$: 14, description$: "Goods"},
            allocations$: {role: attr_table, type: rest_allocation, code$: 15, description$: "Allocations"},
        } as const satisfies SpecFields<Rest_surplus>),
    } as const satisfies MdModelClassSpec<Rest_surplus>
}

export type Rest_cash_in$commissions = typeof rest_cash_in$commissions
export class rest_cash_in$commissions extends md_memory_object {
    declare amount$: number
    static spec_$: MdModelClassSpec<Rest_cash_in$commissions> = {
        staticFieldValues$: () => ({code$: 363, description$: "Cash in commissions row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_in$commissions>),
        instanceFields$: () => ({
            amount$: {role: attr_scalar, type: rest_amount, code$: 1, description$: "Amount"},
        } as const satisfies SpecFields<Rest_cash_in$commissions>),
    } as const satisfies MdModelClassSpec<Rest_cash_in$commissions>
}

export type Rest_cash_in$other_income = typeof rest_cash_in$other_income
export class rest_cash_in$other_income extends md_memory_object {
    declare amount$: number
    declare memo$: string
    static spec_$: MdModelClassSpec<Rest_cash_in$other_income> = {
        staticFieldValues$: () => ({code$: 364, description$: "Cash in other income row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_in$other_income>),
        instanceFields$: () => ({
            amount$: {role: attr_scalar, type: rest_amount, code$: 1, description$: "Amount"},
            memo$: {role: attr_scalar, type: sys_string100, code$: 2, description$: "Memo"},
        } as const satisfies SpecFields<Rest_cash_in$other_income>),
    } as const satisfies MdModelClassSpec<Rest_cash_in$other_income>
}

export type Rest_cash_in$payment_details = typeof rest_cash_in$payment_details
export class rest_cash_in$payment_details extends md_memory_object {
    declare settlement_document$: RU<typeof rest_incoming_settlement>
    declare exchange_rate$: number
    declare multiplier$: number
    declare payment_amount$: number
    declare vat_rate$: Ref<rest_vat_rate>
    declare vat$: number
    declare item$: RU<typeof rest_settlement_item>
    static spec_$: MdModelClassSpec<Rest_cash_in$payment_details> = {
        staticFieldValues$: () => ({code$: 366, description$: "Cash in payment details row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_in$payment_details>),
        instanceFields$: () => ({
            settlement_document$: {role: attr_ref_union, type: rest_incoming_settlement, code$: 1, description$: "Settlement document"},
            exchange_rate$: {role: attr_scalar, type: rest_rate_unsigned, code$: 2, description$: "Exchange rate"},
            multiplier$: {role: attr_scalar, type: sys_number, code$: 3, description$: "Multiplier"},
            payment_amount$: {role: attr_scalar, type: rest_amount, code$: 4, description$: "Payment amount"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 5, description$: "Vat rate"},
            vat$: {role: attr_scalar, type: rest_amount, code$: 6, description$: "Vat"},
            item$: {role: attr_ref_union, type: rest_settlement_item, code$: 7, description$: "Item"},
        } as const satisfies SpecFields<Rest_cash_in$payment_details>),
    } as const satisfies MdModelClassSpec<Rest_cash_in$payment_details>
}

export type Rest_cash_in = typeof rest_cash_in
export class rest_cash_in extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare currency$: Ref<rest_currency>
    declare purchase_currency$: Ref<rest_currency>
    declare operation$: Ref<rest_income_operation>
    declare basis$: RU<typeof rest_cash_in_basis>
    declare editor$: Ref<rest_user>
    declare commission$: boolean
    declare comment$: string
    declare partner$: Ref<rest_partner>
    declare offset_location$: RU<typeof rest_cash_location_ref>
    declare offset_cash$: boolean
    declare offset_organization$: Ref<rest_organization>
    declare exchange_rate$: number
    declare purchase_rate$: number
    declare cash_location$: RU<typeof rest_cash_location_ref>
    declare cash$: boolean
    declare organization$: Ref<rest_organization>
    declare enterprise$: Ref<rest_enterprise>
    declare cash_item$: Ref<rest_cash_flow_item>
    declare total$: number
    declare purchase_amount$: number
    declare person$: Ref<rest_person>
    declare commissions$: attr_table_wrapper<rest_cash_in$commissions>
    declare other_income$: attr_table_wrapper<rest_cash_in$other_income>
    declare payment_details$: attr_table_wrapper<rest_cash_in$payment_details>
    declare transfer_from$: Ref<rest_cash_out>
    static spec_$: MdModelClassSpec<Rest_cash_in> = {
        static$: () => ({navigation_order_$: -20} as const satisfies SpecStatic<Rest_cash_in>),
        staticFieldValues$: () => ({code$: 367, description$: "Cash in", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.money_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_cash_in>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            transfer_from$: {role: attr_ref, type: rest_cash_out, code$: 27, description$: "Transfer from"},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            currency$: {role: attr_ref, type: rest_currency, code$: 3, description$: "Currency"},
            purchase_currency$: {role: attr_ref, type: rest_currency, code$: 4, description$: "Purchase currency"},
            operation$: {role: attr_ref, type: rest_income_operation, code$: 5, description$: "Operation"},
            basis$: {role: attr_ref_union, type: rest_cash_in_basis, code$: 6, description$: "Basis"},
            editor$: {role: attr_ref, type: rest_user, code$: 7, description$: "Editor"},
            commission$: {role: attr_scalar, type: sys_bool, code$: 8, description$: "Commission"},
            comment$: {role: attr_scalar, type: sys_string, code$: 9, description$: "Comment"},
            partner$: {role: attr_ref, type: rest_partner, code$: 10, description$: "Partner"},
            offset_location$: {role: attr_ref_union, type: rest_cash_location_ref, code$: 11, description$: "Offset location"},
            offset_cash$: {role: attr_scalar, type: sys_bool, code$: 12, description$: "Offset cash"},
            offset_organization$: {role: attr_ref, type: rest_organization, code$: 13, description$: "Offset legal entity"},
            exchange_rate$: {role: attr_scalar, type: rest_rate_unsigned, code$: 14, description$: "Exchange rate"},
            purchase_rate$: {role: attr_scalar, type: rest_rate_unsigned, code$: 15, description$: "Purchase rate"},
            cash_location$: {role: attr_ref_union, type: rest_cash_location_ref, code$: 16, description$: "Cash location"},
            cash$: {role: attr_scalar, type: sys_bool, code$: 17, description$: "Cash"},
            organization$: {role: attr_ref, type: rest_organization, code$: 18, description$: "Legal entity"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 19, description$: "Enterprise"},
            cash_item$: {role: attr_ref, type: rest_cash_flow_item, code$: 20, description$: "Cash item"},
            total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 21, description$: "Total"},
            purchase_amount$: {role: attr_scalar, type: rest_amount_unsigned, code$: 22, description$: "Purchase amount"},
            person$: {role: attr_ref, type: rest_person, code$: 23, description$: "Person"},
            commissions$: {role: attr_table, type: rest_cash_in$commissions, code$: 24, description$: "Commissions"},
            other_income$: {role: attr_table, type: rest_cash_in$other_income, code$: 25, description$: "Other income"},
            payment_details$: {role: attr_table, type: rest_cash_in$payment_details, code$: 26, description$: "Payment details"},
        } as const satisfies SpecFields<Rest_cash_in>),
    } as const satisfies MdModelClassSpec<Rest_cash_in>
}

export type Rest_receipt$goods = typeof rest_receipt$goods
export class rest_receipt$goods extends md_memory_object {
    declare extra_costs$: number
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    declare book_quantity$: number
    declare partner_sku$: RU<typeof rest_sku_or_partner_sku>
    declare stock_sku$: Ref<rest_sku>
    declare cost_department$: Ref<rest_department>
    declare book_cost$: number
    declare immediate_write_off$: boolean
    declare vat_rate$: Ref<rest_vat_rate>
    declare expense_item$: Ref<rest_expense_item>
    declare net_total$: number
    declare vat$: number
    declare gross_total$: number
    declare net_price$: number
    declare gross_price$: number
    declare customs_number$: string
    declare importer$: Ref<rest_partner>
    declare supplier$: Ref<rest_partner>
    declare manufacturer$: boolean
    declare line_key$: string
    static spec_$: MdModelClassSpec<Rest_receipt$goods> = {
        staticFieldValues$: () => ({code$: 369, description$: "Receipt goods row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_receipt$goods>),
        instanceFields$: () => ({
            extra_costs$: {role: attr_scalar, type: rest_amount, code$: 1, description$: "Extra costs"},
            uom$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 3, description$: "Quantity"},
            book_quantity$: {role: attr_scalar, type: rest_quantity_unsigned, code$: 4, description$: "Book quantity"},
            partner_sku$: {role: attr_ref_union, type: rest_sku_or_partner_sku, code$: 5, description$: "Partner sku"},
            stock_sku$: {role: attr_ref, type: rest_sku, code$: 6, description$: "Stock sku"},
            cost_department$: {role: attr_ref, type: rest_department, code$: 7, description$: "Cost department"},
            book_cost$: {role: attr_scalar, type: rest_amount_unsigned, code$: 8, description$: "Book cost"},
            immediate_write_off$: {role: attr_scalar, type: sys_bool, code$: 9, description$: "Immediate write off"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 10, description$: "Vat rate"},
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 11, description$: "Expense item"},
            net_total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 12, description$: "Net total"},
            vat$: {role: attr_scalar, type: rest_amount_unsigned, code$: 13, description$: "Vat"},
            gross_total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 14, description$: "Gross total"},
            net_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 15, description$: "Net price"},
            gross_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 16, description$: "Gross price"},
            customs_number$: {role: attr_scalar, type: rest_text_20, code$: 17, description$: "Customs number"},
            importer$: {role: attr_ref, type: rest_partner, code$: 18, description$: "Importer"},
            supplier$: {role: attr_ref, type: rest_partner, code$: 19, description$: "Supplier"},
            manufacturer$: {role: attr_scalar, type: sys_bool, code$: 20, description$: "Manufacturer"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 21, description$: "Line key"},
        } as const satisfies SpecFields<Rest_receipt$goods>),
    } as const satisfies MdModelClassSpec<Rest_receipt$goods>
}

export type Rest_receipt$extra_costs = typeof rest_receipt$extra_costs
export class rest_receipt$extra_costs extends md_memory_object {
    declare details$: string
    declare vat_rate$: Ref<rest_vat_rate>
    declare vat$: number
    declare gross_total$: number
    declare net_total$: number
    static spec_$: MdModelClassSpec<Rest_receipt$extra_costs> = {
        staticFieldValues$: () => ({code$: 370, description$: "Receipt extra costs row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_receipt$extra_costs>),
        instanceFields$: () => ({
            details$: {role: attr_scalar, type: sys_string, code$: 1, description$: "Details"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 2, description$: "Vat rate"},
            vat$: {role: attr_scalar, type: rest_amount, code$: 3, description$: "Vat"},
            gross_total$: {role: attr_scalar, type: rest_amount, code$: 4, description$: "Gross total"},
            net_total$: {role: attr_scalar, type: rest_amount, code$: 5, description$: "Net total"},
        } as const satisfies SpecFields<Rest_receipt$extra_costs>),
    } as const satisfies MdModelClassSpec<Rest_receipt$extra_costs>
}

export type Rest_receipt = typeof rest_receipt
export class rest_receipt extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare currency$: Ref<rest_currency>
    declare external_code$: string
    declare external_system$: Ref<rest_external_system>
    declare incoming_number$: string
    declare use_expense_items$: boolean
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare partner$: Ref<rest_partner>
    declare capitalize_vat$: boolean
    declare source_number$: string
    declare organization$: Ref<rest_organization>
    declare due_date$: Date
    declare enterprise$: Ref<rest_enterprise>
    declare partner_input$: boolean
    declare warehouse$: Ref<rest_warehouse>
    declare debt_item$: Ref<rest_expense_item>
    declare includes_vat$: boolean
    declare total$: number
    declare apply_vat$: boolean
    declare goods$: attr_table_wrapper<rest_receipt$goods>
    declare extra_costs$: attr_table_wrapper<rest_receipt$extra_costs>
    declare allocations$: attr_table_wrapper<rest_allocation>
    static spec_$: MdModelClassSpec<Rest_receipt> = {
        static$: () => ({navigation_order_$: -10} as const satisfies SpecStatic<Rest_receipt>),
        staticFieldValues$: () => ({code$: 371, description$: "Receipt", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.inventory_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_receipt>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            currency$: {role: attr_ref, type: rest_currency, code$: 3, description$: "Currency"},
            external_code$: {role: attr_scalar, type: rest_text_10, code$: 4, description$: "External code"},
            external_system$: {role: attr_ref, type: rest_external_system, code$: 5, description$: "External system"},
            incoming_number$: {role: attr_scalar, type: sys_string100, code$: 6, description$: "Incoming number"},
            use_expense_items$: {role: attr_scalar, type: sys_bool, code$: 7, description$: "Use expense items"},
            editor$: {role: attr_ref, type: rest_user, code$: 8, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 9, description$: "Comment"},
            partner$: {role: attr_ref, type: rest_partner, code$: 10, description$: "Partner"},
            capitalize_vat$: {role: attr_scalar, type: sys_bool, code$: 11, description$: "Capitalize vat"},
            source_number$: {role: attr_scalar, type: rest_text_20, code$: 12, description$: "Source number"},
            organization$: {role: attr_ref, type: rest_organization, code$: 13, description$: "Legal entity"},
            due_date$: {role: attr_scalar, type: rest_date, code$: 14, description$: "Due date"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 15, description$: "Enterprise"},
            partner_input$: {role: attr_scalar, type: sys_bool, code$: 16, description$: "Partner input"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 17, description$: "Warehouse"},
            debt_item$: {role: attr_ref, type: rest_expense_item, code$: 18, description$: "Debt item"},
            includes_vat$: {role: attr_scalar, type: sys_bool, code$: 19, description$: "Includes vat"},
            total$: {role: attr_scalar, type: rest_amount, code$: 20, description$: "Total"},
            apply_vat$: {role: attr_scalar, type: sys_bool, code$: 21, description$: "Apply vat"},
            goods$: {role: attr_table, type: rest_receipt$goods, code$: 22, description$: "Goods"},
            extra_costs$: {role: attr_table, type: rest_receipt$extra_costs, code$: 23, description$: "Extra costs"},
            allocations$: {role: attr_table, type: rest_allocation, code$: 24, description$: "Allocations"},
        } as const satisfies SpecFields<Rest_receipt>),
    } as const satisfies MdModelClassSpec<Rest_receipt>
}

export type Rest_service_receipt$services = typeof rest_service_receipt$services
export class rest_service_receipt$services extends md_memory_object {
    declare expense_item$: Ref<rest_expense_item>
    declare cost_department$: Ref<rest_department>
    declare amount$: number
    declare vat_rate$: Ref<rest_vat_rate>
    declare vat$: number
    static spec_$: MdModelClassSpec<Rest_service_receipt$services> = {
        staticFieldValues$: () => ({code$: 372, description$: "Service receipt services row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_service_receipt$services>),
        instanceFields$: () => ({
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 1, description$: "Expense item"},
            cost_department$: {role: attr_ref, type: rest_department, code$: 2, description$: "Cost department"},
            amount$: {role: attr_scalar, type: rest_amount, code$: 3, description$: "Amount"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 4, description$: "Vat rate"},
            vat$: {role: attr_scalar, type: rest_amount, code$: 5, description$: "Vat"},
        } as const satisfies SpecFields<Rest_service_receipt$services>),
    } as const satisfies MdModelClassSpec<Rest_service_receipt$services>
}

export type Rest_service_receipt = typeof rest_service_receipt
export class rest_service_receipt extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare incoming_number$: string
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare partner$: Ref<rest_partner>
    declare organization$: Ref<rest_organization>
    declare management_enabled$: boolean
    declare due_date$: Date
    declare enterprise$: Ref<rest_enterprise>
    declare total$: number
    declare apply_vat$: boolean
    declare services$: attr_table_wrapper<rest_service_receipt$services>
    declare payment$: Ref<rest_cash_out>
    static spec_$: MdModelClassSpec<Rest_service_receipt> = {
        staticFieldValues$: () => ({code$: 373, description$: "Service receipt", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.finance_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_service_receipt>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            payment$: {role: attr_ref, type: rest_cash_out, code$: 14, description$: "Payment"},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            incoming_number$: {role: attr_scalar, type: rest_text_50, code$: 3, description$: "Incoming number"},
            editor$: {role: attr_ref, type: rest_user, code$: 4, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 5, description$: "Comment"},
            partner$: {role: attr_ref, type: rest_partner, code$: 6, description$: "Partner"},
            organization$: {role: attr_ref, type: rest_organization, code$: 7, description$: "Legal entity"},
            management_enabled$: {role: attr_scalar, type: sys_bool, code$: 8, description$: "Management enabled"},
            due_date$: {role: attr_scalar, type: rest_date, code$: 9, description$: "Due date"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 10, description$: "Enterprise"},
            total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 11, description$: "Total"},
            apply_vat$: {role: attr_scalar, type: sys_bool, code$: 12, description$: "Apply vat"},
            services$: {role: attr_table, type: rest_service_receipt$services, code$: 13, description$: "Services"},
        } as const satisfies SpecFields<Rest_service_receipt>),
    } as const satisfies MdModelClassSpec<Rest_service_receipt>
}

export type Rest_sale$goods = typeof rest_sale$goods
export class rest_sale$goods extends md_memory_object {
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    declare partner_sku$: Ref<rest_partner_sku>
    declare stock_sku$: Ref<rest_sku>
    declare cost$: number
    declare discount$: Ref<rest_discount>
    declare vat_rate$: Ref<rest_vat_rate>
    declare net_total$: number
    declare vat$: number
    declare discount_amount$: number
    declare gross_total$: number
    declare net_price$: number
    declare gross_price$: number
    declare discounted_price$: number
    declare line_key$: string
    declare component_of$: string
    static spec_$: MdModelClassSpec<Rest_sale$goods> = {
        staticFieldValues$: () => ({code$: 374, description$: "Sale goods row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_sale$goods>),
        instanceFields$: () => ({
            component_of$: {role: attr_scalar, type: sys_uuid, code$: 17, description$: "Bundle line"},
            uom$: {role: attr_ref, type: rest_uom, code$: 1, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_quantity, code$: 2, description$: "Quantity"},
            partner_sku$: {role: attr_ref, type: rest_partner_sku, code$: 3, description$: "Partner sku"},
            stock_sku$: {role: attr_ref, type: rest_sku, code$: 4, description$: "Stock sku"},
            cost$: {role: attr_scalar, type: rest_amount, code$: 6, description$: "Cost"},
            discount$: {role: attr_ref, type: rest_discount, code$: 7, description$: "Discount"},
            vat_rate$: {role: attr_ref, type: rest_vat_rate, code$: 8, description$: "Vat rate"},
            net_total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 9, description$: "Net total"},
            vat$: {role: attr_scalar, type: rest_amount_unsigned, code$: 10, description$: "Vat"},
            discount_amount$: {role: attr_scalar, type: rest_amount, code$: 11, description$: "Discount amount"},
            gross_total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 12, description$: "Gross total"},
            net_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 13, description$: "Net price"},
            gross_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 14, description$: "Gross price"},
            discounted_price$: {role: attr_scalar, type: rest_amount_unsigned, code$: 15, description$: "Discounted price"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 16, description$: "Line key"},
        } as const satisfies SpecFields<Rest_sale$goods>),
    } as const satisfies MdModelClassSpec<Rest_sale$goods>
}

export type Rest_sale$discounts = typeof rest_sale$discounts
export class rest_sale$discounts extends md_memory_object {
    declare discount$: Ref<rest_discount>
    static spec_$: MdModelClassSpec<Rest_sale$discounts> = {
        staticFieldValues$: () => ({code$: 375, description$: "Sale discounts row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_sale$discounts>),
        instanceFields$: () => ({
            discount$: {role: attr_ref, type: rest_discount, code$: 1, description$: "Discount"},
        } as const satisfies SpecFields<Rest_sale$discounts>),
    } as const satisfies MdModelClassSpec<Rest_sale$discounts>
}

export type Rest_sale = typeof rest_sale
export class rest_sale extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare currency$: Ref<rest_currency>
    declare operation$: Ref<rest_sale_operation>
    declare external_code$: string
    declare external_system$: Ref<rest_external_system>
    declare supervisor$: Ref<rest_person>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare partner$: Ref<rest_partner>
    declare organization$: Ref<rest_organization>
    declare due_date$: Date
    declare department$: Ref<rest_department>
    declare enterprise$: Ref<rest_enterprise>
    declare seller$: Ref<rest_person>
    declare partner_input$: boolean
    declare dish_discounts$: boolean
    declare income_item$: Ref<rest_income_item>
    declare expense_item$: Ref<rest_expense_item>
    declare includes_vat$: boolean
    declare total$: number
    declare payable$: number
    declare discount_total$: number
    declare specify_cost$: boolean
    declare specify_discounts$: boolean
    declare apply_vat$: boolean
    declare goods$: attr_tree_wrapper<rest_sale$goods>
    declare discounts$: attr_table_wrapper<rest_sale$discounts>
    declare allocations$: attr_table_wrapper<rest_allocation>
    declare warehouse$: Ref<rest_warehouse>
    declare banquet$: Ref<rest_banquet>
    static spec_$: MdModelClassSpec<Rest_sale> = {
        static$: () => ({navigation_order_$: -20} as const satisfies SpecStatic<Rest_sale>),
        staticFieldValues$: () => ({code$: 376, description$: "Sale", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.sales_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_sale>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            banquet$: {role: attr_ref, type: rest_banquet, code$: 31, description$: "Banquet"},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            currency$: {role: attr_ref, type: rest_currency, code$: 3, description$: "Currency"},
            operation$: {role: attr_ref, type: rest_sale_operation, code$: 4, description$: "Operation"},
            external_code$: {role: attr_scalar, type: rest_text_10, code$: 5, description$: "External code"},
            external_system$: {role: attr_ref, type: rest_external_system, code$: 6, description$: "External system"},
            supervisor$: {role: attr_ref, type: rest_person, code$: 7, description$: "Supervisor"},
            editor$: {role: attr_ref, type: rest_user, code$: 8, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 9, description$: "Comment"},
            partner$: {role: attr_ref, type: rest_partner, code$: 10, description$: "Partner"},
            organization$: {role: attr_ref, type: rest_organization, code$: 11, description$: "Legal entity"},
            due_date$: {role: attr_scalar, type: rest_date, code$: 12, description$: "Due date"},
            department$: {role: attr_ref, type: rest_department, code$: 13, description$: "Department"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 14, description$: "Enterprise"},
            seller$: {role: attr_ref, type: rest_person, code$: 15, description$: "Seller"},
            partner_input$: {role: attr_scalar, type: sys_bool, code$: 16, description$: "Partner input"},
            dish_discounts$: {role: attr_scalar, type: sys_bool, code$: 17, description$: "Dish discounts"},
            income_item$: {role: attr_ref, type: rest_income_item, code$: 18, description$: "Income item"},
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 19, description$: "Expense item"},
            includes_vat$: {role: attr_scalar, type: sys_bool, code$: 20, description$: "Includes vat"},
            total$: {role: attr_scalar, type: rest_amount, code$: 21, description$: "Total"},
            payable$: {role: attr_scalar, type: rest_amount, code$: 22, description$: "Payable"},
            discount_total$: {role: attr_scalar, type: rest_amount, code$: 23, description$: "Discount total"},
            specify_cost$: {role: attr_scalar, type: sys_bool, code$: 24, description$: "Specify cost"},
            specify_discounts$: {role: attr_scalar, type: sys_bool, code$: 25, description$: "Specify discounts"},
            apply_vat$: {role: attr_scalar, type: sys_bool, code$: 26, description$: "Apply vat"},
            goods$: {role: attr_tree, type: rest_sale$goods, code$: 27, description$: "Goods"},
            discounts$: {role: attr_table, type: rest_sale$discounts, code$: 28, description$: "Discounts"},
            allocations$: {role: attr_table, type: rest_allocation, code$: 29, description$: "Allocations"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 30, description$: "Warehouse"},
        } as const satisfies SpecFields<Rest_sale>),
    } as const satisfies MdModelClassSpec<Rest_sale>
}

export type Rest_write_off$goods = typeof rest_write_off$goods
export class rest_write_off$goods extends md_memory_object {
    declare sku$: Ref<rest_sku>
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    declare cost$: number
    declare line_key$: string
    static spec_$: MdModelClassSpec<Rest_write_off$goods> = {
        staticFieldValues$: () => ({code$: 377, description$: "Write off goods row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_write_off$goods>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, description$: "Sku"},
            uom$: {role: attr_ref, type: rest_uom, code$: 2, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 3, description$: "Quantity"},
            cost$: {role: attr_scalar, type: rest_amount_unsigned, code$: 4, description$: "Cost"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 6, description$: "Line key"},
        } as const satisfies SpecFields<Rest_write_off$goods>),
    } as const satisfies MdModelClassSpec<Rest_write_off$goods>
}

export type Rest_write_off = typeof rest_write_off
export class rest_write_off extends md_document {
    declare code$: string
    declare date$: Date
    declare is_deleted$: boolean
    declare posted$: boolean
    declare author$: Ref<rest_user>
    declare editor$: Ref<rest_user>
    declare comment$: string
    declare organization$: Ref<rest_organization>
    declare accrual_period$: Date
    declare department$: Ref<rest_department>
    declare enterprise$: Ref<rest_enterprise>
    declare warehouse$: Ref<rest_warehouse>
    declare employee$: Ref<rest_person>
    declare charge_employee$: boolean
    declare expense_item$: Ref<rest_expense_item>
    declare total$: number
    declare specify_cost$: boolean
    declare goods$: attr_tree_wrapper<rest_write_off$goods>
    declare allocations$: attr_table_wrapper<rest_allocation>
    declare receipt$: Ref<rest_receipt>
    declare inventory$: Ref<rest_inventory>
    declare banquet$: Ref<rest_banquet>
    static spec_$: MdModelClassSpec<Rest_write_off> = {
        staticFieldValues$: () => ({code$: 378, description$: "Write off", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.inventory_documents$, codes_periodicity$: sys_codes_periodicity.year$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_write_off>),
        instanceFields$: () => ({
            code$: {role: attr_standard, type: rest_text_11},
            date$: {role: attr_standard, type: sys_data_time},
            is_deleted$: {role: attr_standard, type: sys_bool},
            receipt$: {role: attr_ref, type: rest_receipt, code$: 18, description$: "Receipt"},
            inventory$: {role: attr_ref, type: rest_inventory, code$: 19, description$: "Inventory"},
            banquet$: {role: attr_ref, type: rest_banquet, code$: 20, description$: "Banquet"},
            posted$: {role: attr_scalar, type: sys_bool, code$: 1},
            author$: {role: attr_ref, type: rest_user, code$: 2, description$: "Author"},
            editor$: {role: attr_ref, type: rest_user, code$: 4, description$: "Editor"},
            comment$: {role: attr_scalar, type: sys_string, code$: 5, description$: "Comment"},
            organization$: {role: attr_ref, type: rest_organization, code$: 6, description$: "Legal entity"},
            accrual_period$: {role: attr_scalar, type: rest_date, code$: 7, description$: "Accrual period"},
            department$: {role: attr_ref, type: rest_department, code$: 8, description$: "Department"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 9, description$: "Enterprise"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 10, description$: "Warehouse"},
            employee$: {role: attr_ref, type: rest_person, code$: 11, description$: "Employee"},
            charge_employee$: {role: attr_scalar, type: sys_bool, code$: 12, description$: "Charge employee"},
            expense_item$: {role: attr_ref, type: rest_expense_item, code$: 13, description$: "Expense item"},
            total$: {role: attr_scalar, type: rest_amount_unsigned, code$: 14, description$: "Total"},
            specify_cost$: {role: attr_scalar, type: sys_bool, code$: 15, description$: "Specify cost"},
            goods$: {role: attr_tree, type: rest_write_off$goods, code$: 16, description$: "Goods"},
            allocations$: {role: attr_table, type: rest_allocation, code$: 17, description$: "Allocations"},
        } as const satisfies SpecFields<Rest_write_off>),
    } as const satisfies MdModelClassSpec<Rest_write_off>
}

export type Rest_currency = typeof rest_currency
export class rest_currency extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare online$: boolean
    declare full_name$: string
    declare markup$: number
    declare base_currency$: Ref<rest_currency>
    declare wording$: string
    static spec_$: MdModelClassSpec<Rest_currency> = {
        staticFieldValues$: () => ({code$: 379, description$: "Currency", route_path$: "-", auto_numbering$: false, check_unique$: true, sub_system$: rest_subsystems.money_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_currency>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string32},
            code$: {role: attr_standard, type: rest_text_3},
            is_deleted$: {role: attr_standard, type: sys_bool},
            online$: {role: attr_scalar, type: sys_bool, code$: 1, description$: "Online"},
            full_name$: {role: attr_scalar, type: sys_string100, code$: 2, description$: "Full name"},
            markup$: {role: attr_scalar, type: rest_norm, code$: 3, description$: "Markup"},
            base_currency$: {role: attr_ref, type: rest_currency, code$: 4, description$: "Base currency"},
            wording$: {role: attr_scalar, type: rest_text_255, code$: 5, description$: "Wording"},
        } as const satisfies SpecFields<Rest_currency>),
    } as const satisfies MdModelClassSpec<Rest_currency>
}

export type Rest_bank = typeof rest_bank
export class rest_bank extends md_catalog {
    declare description$: string
    declare code$: number
    declare is_deleted$: boolean
    declare correspondent_account$: string
    declare city$: string
    declare address$: string
    declare phones$: string
    declare identifier$: string
    static spec_$: MdModelClassSpec<Rest_bank> = {
        staticFieldValues$: () => ({code$: 106, description$: "Bank", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.money_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_bank>),
        instanceFields$: () => ({
            identifier$: {role: attr_scalar, type: sys_string100, code$: 5, description$: "Optional bank identifier"},
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: sys_integer},
            is_deleted$: {role: attr_standard, type: sys_bool},
            correspondent_account$: {role: attr_scalar, type: rest_text_20, code$: 1, description$: "Correspondent account"},
            city$: {role: attr_scalar, type: sys_string100, code$: 2, description$: "City"},
            address$: {role: attr_scalar, type: sys_string1000, code$: 3, description$: "Address"},
            phones$: {role: attr_scalar, type: rest_text_255, code$: 4, description$: "Phones"},
        } as const satisfies SpecFields<Rest_bank>),
    } as const satisfies MdModelClassSpec<Rest_bank>
}

export type Rest_contact_field = typeof rest_contact_field
export class rest_contact_field extends md_memory_object {
    declare name$: string
    declare value$: string
    static spec_$: MdModelClassSpec<Rest_contact_field> = {
        staticFieldValues$: () => ({code$: 435, description$: "Contact field", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_contact_field>),
        instanceFields$: () => ({
            name$: {role: attr_scalar, type: sys_string, code$: 1, description$: "Name"},
            value$: {role: attr_scalar, type: sys_string, code$: 2, description$: "Value"},
        } as const satisfies SpecFields<Rest_contact_field>),
    } as const satisfies MdModelClassSpec<Rest_contact_field>
}

export type Rest_organization$contacts = typeof rest_organization$contacts
export class rest_organization$contacts extends md_memory_object {
    declare category$: Ref<rest_contact_type>
    declare kind$: Ref<rest_contact_kind>
    declare representation$: string
    declare country$: string
    declare region$: string
    declare city$: string
    declare email$: string
    declare domain$: string
    declare phone_number$: string
    declare local_phone$: string
    declare fields$: attr_table_wrapper<rest_contact_field>
    static spec_$: MdModelClassSpec<Rest_organization$contacts> = {
        staticFieldValues$: () => ({code$: 381, description$: "Legal entity contacts row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_organization$contacts>),
        instanceFields$: () => ({
            category$: {role: attr_ref, type: rest_contact_type, code$: 1, description$: "Category"},
            kind$: {role: attr_ref, type: rest_contact_kind, code$: 2, description$: "Kind"},
            representation$: {role: attr_scalar, type: sys_string1000, code$: 3, description$: "Representation"},
            country$: {role: attr_scalar, type: sys_string100, code$: 5, description$: "Country"},
            region$: {role: attr_scalar, type: sys_string100, code$: 6, description$: "Region"},
            city$: {role: attr_scalar, type: sys_string100, code$: 7, description$: "City"},
            email$: {role: attr_scalar, type: sys_string100, code$: 8, description$: "Email"},
            domain$: {role: attr_scalar, type: sys_string100, code$: 9, description$: "Domain"},
            phone_number$: {role: attr_scalar, type: sys_string32, code$: 10, description$: "Phone number"},
            local_phone$: {role: attr_scalar, type: sys_string32, code$: 11, description$: "Local phone"},
            fields$: {role: attr_table, type: rest_contact_field, code$: 12, description$: "Fields"},
        } as const satisfies SpecFields<Rest_organization$contacts>),
    } as const satisfies MdModelClassSpec<Rest_organization$contacts>
}

export type Rest_organization = typeof rest_organization
export class rest_organization extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare prefix$: string
    declare tax_id$: string
    declare registration_code$: string
    declare phone$: string
    declare fax$: string
    declare address$: string
    declare legal_address$: string
    declare statistics_code$: string
    declare contacts$: attr_table_wrapper<rest_organization$contacts>
    static spec_$: MdModelClassSpec<Rest_organization> = {
        static$: () => ({navigation_order_$: -30} as const satisfies SpecStatic<Rest_organization>),
        staticFieldValues$: () => ({code$: 382, description$: "Legal entity", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.enterprise_accounting$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_organization>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: rest_text_150},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            prefix$: {role: attr_scalar, type: rest_text_2, code$: 1, description$: "Prefix"},
            tax_id$: {role: attr_scalar, type: rest_text_20, code$: 2, description$: "Tax id"},
            registration_code$: {role: attr_scalar, type: rest_text_10, code$: 3, description$: "Registration code"},
            phone$: {role: attr_scalar, type: sys_string100, code$: 4, description$: "Phone"},
            fax$: {role: attr_scalar, type: sys_string100, code$: 5, description$: "Fax"},
            address$: {role: attr_scalar, type: rest_text_255, code$: 6, description$: "Address"},
            legal_address$: {role: attr_scalar, type: rest_text_255, code$: 7, description$: "Legal address"},
            statistics_code$: {role: attr_scalar, type: rest_text_12, code$: 8, description$: "Statistics code"},
            contacts$: {role: attr_table, type: rest_organization$contacts, code$: 9, description$: "Contacts"},
        } as const satisfies SpecFields<Rest_organization>),
    } as const satisfies MdModelClassSpec<Rest_organization>
}

export type Rest_user$contacts = typeof rest_user$contacts
export class rest_user$contacts extends md_memory_object {
    declare category$: Ref<rest_contact_type>
    declare kind$: Ref<rest_contact_kind>
    declare representation$: string
    declare country$: string
    declare region$: string
    declare city$: string
    declare email$: string
    declare domain$: string
    declare phone_number$: string
    declare local_phone$: string
    declare fields$: attr_table_wrapper<rest_contact_field>
    static spec_$: MdModelClassSpec<Rest_user$contacts> = {
        staticFieldValues$: () => ({code$: 383, description$: "User contacts row", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_user$contacts>),
        instanceFields$: () => ({
            category$: {role: attr_ref, type: rest_contact_type, code$: 1, description$: "Category"},
            kind$: {role: attr_ref, type: rest_contact_kind, code$: 2, description$: "Kind"},
            representation$: {role: attr_scalar, type: sys_string1000, code$: 3, description$: "Representation"},
            country$: {role: attr_scalar, type: sys_string100, code$: 5, description$: "Country"},
            region$: {role: attr_scalar, type: sys_string100, code$: 6, description$: "Region"},
            city$: {role: attr_scalar, type: sys_string100, code$: 7, description$: "City"},
            email$: {role: attr_scalar, type: sys_string100, code$: 8, description$: "Email"},
            domain$: {role: attr_scalar, type: sys_string100, code$: 9, description$: "Domain"},
            phone_number$: {role: attr_scalar, type: sys_string32, code$: 10, description$: "Phone number"},
            local_phone$: {role: attr_scalar, type: sys_string32, code$: 11, description$: "Local phone"},
            fields$: {role: attr_table, type: rest_contact_field, code$: 12, description$: "Fields"},
        } as const satisfies SpecFields<Rest_user$contacts>),
    } as const satisfies MdModelClassSpec<Rest_user$contacts>
}

export type Rest_user = typeof rest_user
export class rest_user extends md_catalog {
    declare description$: string
    declare is_deleted$: boolean
    declare database_user$: string
    declare service_user$: string
    declare invalid$: boolean
    declare service$: boolean
    declare contacts$: attr_table_wrapper<rest_user$contacts>
    declare default_enterprise$: Ref<rest_enterprise>
    declare default_organization$: Ref<rest_organization>
    declare default_department$: Ref<rest_department>
    declare default_warehouse$: Ref<rest_warehouse>
    static spec_$: MdModelClassSpec<Rest_user> = {
        static$: () => ({navigation_order_$: -10} as const satisfies SpecStatic<Rest_user>),
        staticFieldValues$: () => ({code$: 103, description$: "User", route_path$: "-", sub_system$: rest_subsystems.administration_access$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_user>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            is_deleted$: {role: attr_standard, type: sys_bool},
            database_user$: {role: attr_scalar, type: sys_uuid, code$: 1, description$: "Database user"},
            service_user$: {role: attr_scalar, type: sys_uuid, code$: 2, description$: "Service user"},
            invalid$: {role: attr_scalar, type: sys_bool, code$: 3, description$: "Invalid"},
            service$: {role: attr_scalar, type: sys_bool, code$: 4, description$: "Service"},
            contacts$: {role: attr_table, type: rest_user$contacts, code$: 5, description$: "Contacts"},
            default_enterprise$: {role: attr_ref, type: rest_enterprise, code$: 6, description$: "Default enterprise"},
            default_organization$: {role: attr_ref, type: rest_organization, code$: 7, description$: "Default legal entity"},
            default_department$: {role: attr_ref, type: rest_department, code$: 8, description$: "Default department"},
            default_warehouse$: {role: attr_ref, type: rest_warehouse, code$: 9, description$: "Default warehouse"},
        } as const satisfies SpecFields<Rest_user>),
    } as const satisfies MdModelClassSpec<Rest_user>
}

export type Rest_person = typeof rest_person
export class rest_person extends md_catalog {
    declare description$: string
    declare code$: string
    declare is_deleted$: boolean
    declare parent$: Ref<rest_person>
    declare is_group$: boolean
    declare birth_date$: Date
    declare gender$: Ref<rest_gender>
    static spec_$: MdModelClassSpec<Rest_person> = {
        static$: () => ({navigation_order_$: -10} as const satisfies SpecStatic<Rest_person>),
        staticFieldValues$: () => ({code$: 384, description$: "Person", route_path$: "-", auto_numbering$: true, check_unique$: true, sub_system$: rest_subsystems.personnel_catalogs$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_person>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            code$: {role: attr_standard, type: rest_text_9},
            is_deleted$: {role: attr_standard, type: sys_bool},
            parent$: {role: attr_standard, type: rest_person},
            is_group$: {role: attr_standard, type: sys_bool},
            birth_date$: {role: attr_scalar, type: rest_date, code$: 1, description$: "Birth date"},
            gender$: {role: attr_ref, type: rest_gender, code$: 2, description$: "Gender"},
        } as const satisfies SpecFields<Rest_person>),
    } as const satisfies MdModelClassSpec<Rest_person>
}

export type Rest_exchange_rate = typeof rest_exchange_rate
export class rest_exchange_rate extends md_independent_info_register {
    declare period$: Date
    declare exchange_rate$: number
    declare multiplier$: number
    declare currency$: Ref<rest_currency>
    static spec_$: MdModelClassSpec<Rest_exchange_rate> = {
        staticFieldValues$: () => ({code$: 385, description$: "Exchange rate", route_path$: "-", sub_system$: rest_subsystems.money_registers$, periodicity$: sys_info_register_periodicity.day$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_exchange_rate>),
        instanceFields$: () => ({
            period$: {role: attr_standard, type: sys_timestamp},
            exchange_rate$: {role: attr_scalar, type: rest_rate_unsigned, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Exchange rate"},
            multiplier$: {role: attr_scalar, type: sys_number, code$: 2, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Multiplier"},
            currency$: {role: attr_ref, type: rest_currency, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Currency"},
        } as const satisfies SpecFields<Rest_exchange_rate>),
    } as const satisfies MdModelClassSpec<Rest_exchange_rate>
}

export type Rest_barcode = typeof rest_barcode
export class rest_barcode extends md_independent_info_register {
    declare sku$: Ref<rest_sku>
    declare barcode$: string
    static spec_$: MdModelClassSpec<Rest_barcode> = {
        staticFieldValues$: () => ({code$: 386, description$: "Barcode", route_path$: "-", sub_system$: rest_subsystems.inventory_registers$, periodicity$: sys_info_register_periodicity.nonperiodic$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_barcode>),
        instanceFields$: () => ({
            sku$: {role: attr_ref, type: rest_sku, code$: 1, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Sku"},
            barcode$: {role: attr_scalar, type: rest_text_200, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Barcode"},
        } as const satisfies SpecFields<Rest_barcode>),
    } as const satisfies MdModelClassSpec<Rest_barcode>
}

export type Rest_opening_operation = typeof rest_opening_operation
export class rest_opening_operation extends md_enum {
    static folder_$ = "operations"
    declare description$: string
    declare static readonly goods$: rest_opening_operation
    declare static readonly partner_balances$: rest_opening_operation
    declare static readonly cash_balances$: rest_opening_operation
    declare static readonly employee_balances$: rest_opening_operation
    declare static readonly advance_balances$: rest_opening_operation
    static spec_$: MdModelClassSpec<Rest_opening_operation> = {
        staticFieldValues$: () => ({code$: 387, description$: "Opening operation", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_opening_operation>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_opening_operation>),
        values$: () => ({
            goods$: {ref$: 1, description$: "Goods"},
            partner_balances$: {ref$: 2, description$: "Partner balances"},
            cash_balances$: {ref$: 3, description$: "Cash balances"},
            employee_balances$: {ref$: 4, description$: "Employee balances"},
            advance_balances$: {ref$: 5, description$: "Advance balances"},
        } as const satisfies SpecValues<Rest_opening_operation>),
    } as const satisfies MdModelClassSpec<Rest_opening_operation>
}

export type Rest_sale_operation = typeof rest_sale_operation
export class rest_sale_operation extends md_enum {
    static folder_$ = "operations"
    declare description$: string
    declare static readonly customer_sale$: rest_sale_operation
    declare static readonly complimentary$: rest_sale_operation
    declare static readonly unpaid$: rest_sale_operation
    static spec_$: MdModelClassSpec<Rest_sale_operation> = {
        staticFieldValues$: () => ({code$: 388, description$: "Sale operation", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_sale_operation>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_sale_operation>),
        values$: () => ({
            customer_sale$: {ref$: 1, description$: "Customer sale"},
            complimentary$: {ref$: 2, description$: "Complimentary"},
            unpaid$: {ref$: 3, description$: "Unpaid"},
        } as const satisfies SpecValues<Rest_sale_operation>),
    } as const satisfies MdModelClassSpec<Rest_sale_operation>
}

export type Rest_activity = typeof rest_activity
export class rest_activity extends md_enum {
    declare description$: string
    declare static readonly operating$: rest_activity
    declare static readonly investing$: rest_activity
    declare static readonly financing$: rest_activity
    static spec_$: MdModelClassSpec<Rest_activity> = {
        staticFieldValues$: () => ({code$: 389, description$: "Activity", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_activity>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_activity>),
        values$: () => ({
            operating$: {ref$: 1, description$: "Operating"},
            investing$: {ref$: 2, description$: "Investing"},
            financing$: {ref$: 3, description$: "Financing"},
        } as const satisfies SpecValues<Rest_activity>),
    } as const satisfies MdModelClassSpec<Rest_activity>
}

export type Rest_license_type = typeof rest_license_type
export class rest_license_type extends md_enum {
    declare description$: string
    declare static readonly beer$: rest_license_type
    declare static readonly alcohol$: rest_license_type
    declare static readonly alcoholic_food$: rest_license_type
    declare static readonly non_food_alcohol$: rest_license_type
    static spec_$: MdModelClassSpec<Rest_license_type> = {
        staticFieldValues$: () => ({code$: 390, description$: "License type", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_license_type>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_license_type>),
        values$: () => ({
            beer$: {ref$: 1, description$: "Beer"},
            alcohol$: {ref$: 2, description$: "Alcohol"},
            alcoholic_food$: {ref$: 3, description$: "Alcoholic food"},
            non_food_alcohol$: {ref$: 4, description$: "Non food alcohol"},
        } as const satisfies SpecValues<Rest_license_type>),
    } as const satisfies MdModelClassSpec<Rest_license_type>
}

export type Rest_advance_operation = typeof rest_advance_operation
export class rest_advance_operation extends md_enum {
    static folder_$ = "operations"
    declare description$: string
    declare static readonly supplier_payment$: rest_advance_operation
    declare static readonly receipt$: rest_advance_operation
    declare static readonly expense$: rest_advance_operation
    declare static readonly payroll$: rest_advance_operation
    static spec_$: MdModelClassSpec<Rest_advance_operation> = {
        staticFieldValues$: () => ({code$: 392, description$: "Advance operation", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_advance_operation>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_advance_operation>),
        values$: () => ({
            supplier_payment$: {ref$: 1, description$: "Supplier payment"},
            receipt$: {ref$: 2, description$: "Receipt"},
            expense$: {ref$: 3, description$: "Expense"},
            payroll$: {ref$: 4, description$: "Payroll"},
        } as const satisfies SpecValues<Rest_advance_operation>),
    } as const satisfies MdModelClassSpec<Rest_advance_operation>
}

export type Rest_output_operation = typeof rest_output_operation
export class rest_output_operation extends md_enum {
    declare description$: string
    declare static readonly standard$: rest_output_operation
    declare static readonly semi_finished$: rest_output_operation
    declare static readonly pooled$: rest_output_operation
    static spec_$: MdModelClassSpec<Rest_output_operation> = {
        staticFieldValues$: () => ({code$: 393, description$: "Output operation", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_output_operation>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_output_operation>),
        values$: () => ({
            standard$: {ref$: 1, description$: "Standard"},
            semi_finished$: {ref$: 2, description$: "Semi finished"},
            pooled$: {ref$: 3, description$: "Pooled"},
        } as const satisfies SpecValues<Rest_output_operation>),
    } as const satisfies MdModelClassSpec<Rest_output_operation>
}

export type Rest_income_operation = typeof rest_income_operation
export class rest_income_operation extends md_enum {
    static folder_$ = "operations"
    declare description$: string
    declare static readonly customer_receipt$: rest_income_operation
    declare static readonly supplier_refund$: rest_income_operation
    declare static readonly advance_refund$: rest_income_operation
    declare static readonly investment$: rest_income_operation
    declare static readonly transfer$: rest_income_operation
    declare static readonly currency_sale$: rest_income_operation
    declare static readonly other$: rest_income_operation
    static spec_$: MdModelClassSpec<Rest_income_operation> = {
        staticFieldValues$: () => ({code$: 394, description$: "Income operation", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_income_operation>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_income_operation>),
        values$: () => ({
            customer_receipt$: {ref$: 1, description$: "Customer receipt"},
            supplier_refund$: {ref$: 2, description$: "Supplier refund"},
            advance_refund$: {ref$: 3, description$: "Advance refund"},
            investment$: {ref$: 4, description$: "Investment"},
            transfer$: {ref$: 5, description$: "Transfer"},
            currency_sale$: {ref$: 6, description$: "Currency sale"},
            other$: {ref$: 7, description$: "Other"},
        } as const satisfies SpecValues<Rest_income_operation>),
    } as const satisfies MdModelClassSpec<Rest_income_operation>
}

export type Rest_expense_operation = typeof rest_expense_operation
export class rest_expense_operation extends md_enum {
    static folder_$ = "operations"
    declare description$: string
    declare static readonly pay_supplier$: rest_expense_operation
    declare static readonly customer_refund$: rest_expense_operation
    declare static readonly advance$: rest_expense_operation
    declare static readonly payroll$: rest_expense_operation
    declare static readonly dividends$: rest_expense_operation
    declare static readonly transfer$: rest_expense_operation
    declare static readonly currency_purchase$: rest_expense_operation
    declare static readonly other$: rest_expense_operation
    static spec_$: MdModelClassSpec<Rest_expense_operation> = {
        staticFieldValues$: () => ({code$: 395, description$: "Expense operation", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_expense_operation>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_expense_operation>),
        values$: () => ({
            pay_supplier$: {ref$: 1, description$: "Pay supplier"},
            customer_refund$: {ref$: 2, description$: "Customer refund"},
            advance$: {ref$: 3, description$: "Advance"},
            payroll$: {ref$: 4, description$: "Payroll"},
            dividends$: {ref$: 5, description$: "Dividends"},
            transfer$: {ref$: 6, description$: "Transfer"},
            currency_purchase$: {ref$: 7, description$: "Currency purchase"},
            other$: {ref$: 8, description$: "Other"},
        } as const satisfies SpecValues<Rest_expense_operation>),
    } as const satisfies MdModelClassSpec<Rest_expense_operation>
}

export type Rest_sku_scope = typeof rest_sku_scope
export class rest_sku_scope extends md_enum {
    declare description$: string
    declare static readonly all$: rest_sku_scope
    declare static readonly selected$: rest_sku_scope
    static spec_$: MdModelClassSpec<Rest_sku_scope> = {
        staticFieldValues$: () => ({code$: 397, description$: "Sku scope", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_sku_scope>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_sku_scope>),
        values$: () => ({
            all$: {ref$: 1, description$: "All"},
            selected$: {ref$: 2, description$: "Selected"},
        } as const satisfies SpecValues<Rest_sku_scope>),
    } as const satisfies MdModelClassSpec<Rest_sku_scope>
}

export type Rest_flow_direction = typeof rest_flow_direction
export class rest_flow_direction extends md_enum {
    declare description$: string
    declare static readonly inflow$: rest_flow_direction
    declare static readonly outflow$: rest_flow_direction
    static spec_$: MdModelClassSpec<Rest_flow_direction> = {
        staticFieldValues$: () => ({code$: 398, description$: "Flow direction", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_flow_direction>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_flow_direction>),
        values$: () => ({
            inflow$: {ref$: 1, description$: "Inflow"},
            outflow$: {ref$: 2, description$: "Outflow"},
        } as const satisfies SpecValues<Rest_flow_direction>),
    } as const satisfies MdModelClassSpec<Rest_flow_direction>
}

export type Rest_planning_interval = typeof rest_planning_interval
export class rest_planning_interval extends md_enum {
    declare description$: string
    declare static readonly month$: rest_planning_interval
    declare static readonly quarter$: rest_planning_interval
    declare static readonly year$: rest_planning_interval
    static spec_$: MdModelClassSpec<Rest_planning_interval> = {
        staticFieldValues$: () => ({code$: 399, description$: "Planning interval", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_planning_interval>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_planning_interval>),
        values$: () => ({
            month$: {ref$: 1, description$: "Month"},
            quarter$: {ref$: 2, description$: "Quarter"},
            year$: {ref$: 3, description$: "Year"},
        } as const satisfies SpecValues<Rest_planning_interval>),
    } as const satisfies MdModelClassSpec<Rest_planning_interval>
}

export type Rest_rounding = typeof rest_rounding
export class rest_rounding extends md_enum {
    static folder_$ = "rounding"
    declare description$: string
    declare static readonly none$: rest_rounding
    declare static readonly step_001$: rest_rounding
    declare static readonly step_005$: rest_rounding
    declare static readonly step_01$: rest_rounding
    declare static readonly step_05$: rest_rounding
    declare static readonly step_1$: rest_rounding
    declare static readonly step_10$: rest_rounding
    declare static readonly step_100$: rest_rounding
    declare static readonly step_5$: rest_rounding
    declare static readonly step_50$: rest_rounding
    static spec_$: MdModelClassSpec<Rest_rounding> = {
        staticFieldValues$: () => ({code$: 400, description$: "Rounding", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_rounding>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_rounding>),
        values$: () => ({
            none$: {ref$: 1, description$: "None"},
            step_001$: {ref$: 2, description$: "Step 001"},
            step_005$: {ref$: 3, description$: "Step 005"},
            step_01$: {ref$: 4, description$: "Step 01"},
            step_05$: {ref$: 5, description$: "Step 05"},
            step_1$: {ref$: 6, description$: "Step 1"},
            step_10$: {ref$: 7, description$: "Step 10"},
            step_100$: {ref$: 8, description$: "Step 100"},
            step_5$: {ref$: 9, description$: "Step 5"},
            step_50$: {ref$: 10, description$: "Step 50"},
        } as const satisfies SpecValues<Rest_rounding>),
    } as const satisfies MdModelClassSpec<Rest_rounding>
}

export type Rest_discount_scope = typeof rest_discount_scope
export class rest_discount_scope extends md_enum {
    declare description$: string
    declare static readonly item$: rest_discount_scope
    declare static readonly receipt$: rest_discount_scope
    static spec_$: MdModelClassSpec<Rest_discount_scope> = {
        staticFieldValues$: () => ({code$: 401, description$: "Discount scope", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_discount_scope>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_discount_scope>),
        values$: () => ({
            item$: {ref$: 1, description$: "Item"},
            receipt$: {ref$: 2, description$: "Receipt"},
        } as const satisfies SpecValues<Rest_discount_scope>),
    } as const satisfies MdModelClassSpec<Rest_discount_scope>
}

export type Rest_change_reason = typeof rest_change_reason
export class rest_change_reason extends md_enum {
    declare description$: string
    declare static readonly hiring$: rest_change_reason
    declare static readonly dismissal$: rest_change_reason
    static spec_$: MdModelClassSpec<Rest_change_reason> = {
        staticFieldValues$: () => ({code$: 402, description$: "Change reason", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_change_reason>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_change_reason>),
        values$: () => ({
            hiring$: {ref$: 1, description$: "Hiring"},
            dismissal$: {ref$: 2, description$: "Dismissal"},
        } as const satisfies SpecValues<Rest_change_reason>),
    } as const satisfies MdModelClassSpec<Rest_change_reason>
}

export type Rest_settlement_method = typeof rest_settlement_method
export class rest_settlement_method extends md_enum {
    declare description$: string
    declare static readonly cash_payment$: rest_settlement_method
    declare static readonly card_payment$: rest_settlement_method
    declare static readonly credit$: rest_settlement_method
    declare static readonly complimentary$: rest_settlement_method
    static spec_$: MdModelClassSpec<Rest_settlement_method> = {
        staticFieldValues$: () => ({code$: 404, description$: "Settlement method", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_settlement_method>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_settlement_method>),
        values$: () => ({
            cash_payment$: {ref$: 1, description$: "Cash payment"},
            card_payment$: {ref$: 2, description$: "Card payment"},
            credit$: {ref$: 3, description$: "Credit"},
            complimentary$: {ref$: 4, description$: "Complimentary"},
        } as const satisfies SpecValues<Rest_settlement_method>),
    } as const satisfies MdModelClassSpec<Rest_settlement_method>
}

export type Rest_rounding_method = typeof rest_rounding_method
export class rest_rounding_method extends md_enum {
    static folder_$ = "rounding"
    declare description$: string
    declare static readonly standard$: rest_rounding_method
    declare static readonly bankers$: rest_rounding_method
    declare static readonly up$: rest_rounding_method
    declare static readonly down$: rest_rounding_method
    static spec_$: MdModelClassSpec<Rest_rounding_method> = {
        staticFieldValues$: () => ({code$: 405, description$: "Rounding method", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_rounding_method>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_rounding_method>),
        values$: () => ({
            standard$: {ref$: 1, description$: "Standard"},
            bankers$: {ref$: 2, description$: "Bankers"},
            up$: {ref$: 3, description$: "Up"},
            down$: {ref$: 4, description$: "Down"},
        } as const satisfies SpecValues<Rest_rounding_method>),
    } as const satisfies MdModelClassSpec<Rest_rounding_method>
}

export type Rest_vat_rate = typeof rest_vat_rate
export class rest_vat_rate extends md_enum {
    declare description$: string
    declare static readonly vat_18$: rest_vat_rate
    declare static readonly vat_18_118$: rest_vat_rate
    declare static readonly vat_10$: rest_vat_rate
    declare static readonly vat_10_110$: rest_vat_rate
    declare static readonly vat_0$: rest_vat_rate
    declare static readonly exempt$: rest_vat_rate
    declare static readonly vat_20$: rest_vat_rate
    declare static readonly vat_20_120$: rest_vat_rate
    static spec_$: MdModelClassSpec<Rest_vat_rate> = {
        staticFieldValues$: () => ({code$: 406, description$: "Vat rate", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_vat_rate>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_vat_rate>),
        values$: () => ({
            vat_18$: {ref$: 1, description$: "Vat 18"},
            vat_18_118$: {ref$: 2, description$: "Vat 18 118"},
            vat_10$: {ref$: 3, description$: "Vat 10"},
            vat_10_110$: {ref$: 4, description$: "Vat 10 110"},
            vat_0$: {ref$: 5, description$: "Vat 0"},
            exempt$: {ref$: 6, description$: "Exempt"},
            vat_20$: {ref$: 7, description$: "Vat 20"},
            vat_20_120$: {ref$: 8, description$: "Vat 20 120"},
        } as const satisfies SpecValues<Rest_vat_rate>),
    } as const satisfies MdModelClassSpec<Rest_vat_rate>
}

export type Rest_banquet_status = typeof rest_banquet_status
export class rest_banquet_status extends md_enum {
    declare description$: string
    declare static readonly new_order$: rest_banquet_status
    declare static readonly approved$: rest_banquet_status
    declare static readonly posted$: rest_banquet_status
    declare static readonly cancelled$: rest_banquet_status
    static spec_$: MdModelClassSpec<Rest_banquet_status> = {
        staticFieldValues$: () => ({code$: 407, description$: "Banquet status", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_banquet_status>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_banquet_status>),
        values$: () => ({
            new_order$: {ref$: 1, description$: "New order"},
            approved$: {ref$: 2, description$: "Approved"},
            posted$: {ref$: 3, description$: "Posted"},
            cancelled$: {ref$: 4, description$: "Cancelled"},
        } as const satisfies SpecValues<Rest_banquet_status>),
    } as const satisfies MdModelClassSpec<Rest_banquet_status>
}

export type Rest_partner_type = typeof rest_partner_type
export class rest_partner_type extends md_enum {
    declare description$: string
    declare static readonly supplier$: rest_partner_type
    declare static readonly customer$: rest_partner_type
    declare static readonly founder$: rest_partner_type
    declare static readonly tax_office$: rest_partner_type
    declare static readonly other$: rest_partner_type
    static spec_$: MdModelClassSpec<Rest_partner_type> = {
        staticFieldValues$: () => ({code$: 409, description$: "Partner type", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_partner_type>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_partner_type>),
        values$: () => ({
            supplier$: {ref$: 1, description$: "Supplier"},
            customer$: {ref$: 2, description$: "Customer"},
            founder$: {ref$: 3, description$: "Founder"},
            tax_office$: {ref$: 4, description$: "Tax office"},
            other$: {ref$: 5, description$: "Other"},
        } as const satisfies SpecValues<Rest_partner_type>),
    } as const satisfies MdModelClassSpec<Rest_partner_type>
}

export type Rest_sku_type = typeof rest_sku_type
export class rest_sku_type extends md_enum {
    declare description$: string
    declare static readonly ingredient$: rest_sku_type
    declare static readonly intermediate$: rest_sku_type
    declare static readonly bundle$: rest_sku_type
    declare static readonly service$: rest_sku_type
    declare static readonly supplies$: rest_sku_type
    declare static readonly tools$: rest_sku_type
    declare static readonly dishes$: rest_sku_type
    declare static readonly furniture$: rest_sku_type
    declare static readonly equipment$: rest_sku_type
    declare static readonly non_sales$: rest_sku_type
    declare static readonly transport$: rest_sku_type
    declare static readonly real_estate$: rest_sku_type
    declare static readonly land$: rest_sku_type
    declare static readonly intangibles$: rest_sku_type
    declare static readonly fixed_assets$: rest_sku_type
    static spec_$: MdModelClassSpec<Rest_sku_type> = {
        staticFieldValues$: () => ({code$: 411, description$: "Sku type", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_sku_type>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_sku_type>),
        values$: () => ({
            ingredient$: {ref$: 1, description$: "Ingredient"},
            intermediate$: {ref$: 2, description$: "Intermediate"},
            bundle$: {ref$: 3, description$: "Bundle"},
            service$: {ref$: 4, description$: "Service"},
            supplies$: {ref$: 5, description$: "Supplies"},
            tools$: {ref$: 6, description$: "Tools"},
            dishes$: {ref$: 7, description$: "Dishes"},
            furniture$: {ref$: 8, description$: "Furniture"},
            equipment$: {ref$: 9, description$: "Equipment"},
            non_sales$: {ref$: 10, description$: "Non sales"},
            transport$: {ref$: 11, description$: "Transport"},
            real_estate$: {ref$: 12, description$: "Real estate"},
            land$: {ref$: 13, description$: "Land"},
            intangibles$: {ref$: 14, description$: "Intangibles"},
            fixed_assets$: {ref$: 15, description$: "Fixed assets"},
        } as const satisfies SpecValues<Rest_sku_type>),
    } as const satisfies MdModelClassSpec<Rest_sku_type>
}

export type Rest_discount_type = typeof rest_discount_type
export class rest_discount_type extends md_enum {
    declare description$: string
    declare static readonly percent$: rest_discount_type
    declare static readonly fixed$: rest_discount_type
    static spec_$: MdModelClassSpec<Rest_discount_type> = {
        staticFieldValues$: () => ({code$: 413, description$: "Discount type", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_discount_type>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_discount_type>),
        values$: () => ({
            percent$: {ref$: 1, description$: "Percent"},
            fixed$: {ref$: 2, description$: "Fixed"},
        } as const satisfies SpecValues<Rest_discount_type>),
    } as const satisfies MdModelClassSpec<Rest_discount_type>
}

export type Rest_gender = typeof rest_gender
export class rest_gender extends md_enum {
    declare description$: string
    declare static readonly male$: rest_gender
    declare static readonly female$: rest_gender
    static spec_$: MdModelClassSpec<Rest_gender> = {
        staticFieldValues$: () => ({code$: 414, description$: "Gender", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_gender>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_gender>),
        values$: () => ({
            male$: {ref$: 1, description$: "Male"},
            female$: {ref$: 2, description$: "Female"},
        } as const satisfies SpecValues<Rest_gender>),
    } as const satisfies MdModelClassSpec<Rest_gender>
}

export type Rest_contact_type = typeof rest_contact_type
export class rest_contact_type extends md_enum {
    declare description$: string
    declare static readonly address$: rest_contact_type
    declare static readonly phone$: rest_contact_type
    declare static readonly email_address$: rest_contact_type
    declare static readonly website$: rest_contact_type
    declare static readonly fax$: rest_contact_type
    declare static readonly other$: rest_contact_type
    static spec_$: MdModelClassSpec<Rest_contact_type> = {
        staticFieldValues$: () => ({code$: 415, description$: "Contact type", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_contact_type>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_contact_type>),
        values$: () => ({
            address$: {ref$: 1, description$: "Address"},
            phone$: {ref$: 2, description$: "Phone"},
            email_address$: {ref$: 3, description$: "Email address"},
            website$: {ref$: 4, description$: "Website"},
            fax$: {ref$: 5, description$: "Fax"},
            other$: {ref$: 6, description$: "Other"},
        } as const satisfies SpecValues<Rest_contact_type>),
    } as const satisfies MdModelClassSpec<Rest_contact_type>
}

export type Rest_report_type = typeof rest_report_type
export class rest_report_type extends md_enum {
    declare description$: string
    declare static readonly cash_flow_report$: rest_report_type
    declare static readonly sales_analysis$: rest_report_type
    static spec_$: MdModelClassSpec<Rest_report_type> = {
        staticFieldValues$: () => ({code$: 416, description$: "Report type", route_path$: "-", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_report_type>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
        } as const satisfies SpecFields<Rest_report_type>),
        values$: () => ({
            cash_flow_report$: {ref$: 1, description$: "Cash flow report"},
            sales_analysis$: {ref$: 2, description$: "Sales analysis"},
        } as const satisfies SpecValues<Rest_report_type>),
    } as const satisfies MdModelClassSpec<Rest_report_type>
}

export type Rest_settings = typeof rest_settings
export class rest_settings extends md_settings {
    declare alcohol_declaration$: boolean
    declare payroll_expense$: boolean
    declare prevent_negative_stock$: boolean
    declare partner_items$: boolean
    declare currencies$: boolean
    declare payroll_period$: boolean
    declare departments$: boolean
    declare organization_departments$: boolean
    declare cash_items$: boolean
    declare debt_items$: boolean
    declare consumption_days$: number
    declare average_price_variance$: number
    declare list_price_variance$: number
    declare hide_charts$: boolean
    declare base_currency$: Ref<rest_currency>
    declare alcohol_by_sku$: boolean
    declare static readonly value$: rest_settings
    static spec_$: MdModelClassSpec<Rest_settings> = {
        staticFieldValues$: () => ({code$: 419, description$: "Settings", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_settings>),
        instanceFields$: () => ({
            alcohol_declaration$: {role: attr_scalar, type: sys_bool, code$: 1, description$: "Alcohol declaration"},
            payroll_expense$: {role: attr_scalar, type: sys_bool, code$: 3, description$: "Payroll expense"},
            prevent_negative_stock$: {role: attr_scalar, type: sys_bool, code$: 4, description$: "Prevent negative stock"},
            partner_items$: {role: attr_scalar, type: sys_bool, code$: 5, description$: "Partner items"},
            currencies$: {role: attr_scalar, type: sys_bool, code$: 6, description$: "Currencies"},
            payroll_period$: {role: attr_scalar, type: sys_bool, code$: 7, description$: "Payroll period"},
            departments$: {role: attr_scalar, type: sys_bool, code$: 8, description$: "Departments"},
            organization_departments$: {role: attr_scalar, type: sys_bool, code$: 9, description$: "Legal entity departments"},
            cash_items$: {role: attr_scalar, type: sys_bool, code$: 10, description$: "Cash items"},
            debt_items$: {role: attr_scalar, type: sys_bool, code$: 11, description$: "Debt items"},
            consumption_days$: {role: attr_scalar, type: sys_number, code$: 12, description$: "Consumption days"},
            average_price_variance$: {role: attr_scalar, type: rest_number_10_0, code$: 13, description$: "Average price variance"},
            list_price_variance$: {role: attr_scalar, type: rest_number_10_0, code$: 14, description$: "List price variance"},
            hide_charts$: {role: attr_scalar, type: sys_bool, code$: 15, description$: "Hide charts"},
            base_currency$: {role: attr_ref, type: rest_currency, code$: 16, description$: "Base currency"},
            alcohol_by_sku$: {role: attr_scalar, type: sys_bool, code$: 18, description$: "Alcohol by sku"},
        } as const satisfies SpecFields<Rest_settings>),
        values$: () => ({
            value$: {},
        } as const satisfies SpecValues<Rest_settings>),
    } as const satisfies MdModelClassSpec<Rest_settings>
}

export type Rest_attachment_owner = typeof rest_attachment_owner
export class rest_attachment_owner extends md_ref_union {
    static folder_$ = "owners"
    declare static types$: (typeof rest_transfer | typeof rest_banquet | typeof rest_menu | typeof rest_cash_plan | typeof rest_profit_plan | typeof rest_supplier_prices | typeof rest_hiring | typeof rest_inspection | typeof rest_timesheet | typeof rest_recipe | typeof rest_dismissal | typeof rest_expense_report | typeof rest_output | typeof rest_preparation | typeof rest_disassembly | typeof rest_opening | typeof rest_customer_return | typeof rest_supplier_return | typeof rest_cash_out | typeof rest_offset | typeof rest_inventory | typeof rest_shift | typeof rest_dividends | typeof rest_payroll | typeof rest_surplus | typeof rest_cash_in | typeof rest_receipt | typeof rest_service_receipt | typeof rest_sale | typeof rest_write_off | typeof rest_sku)
    static spec_$: MdModelClassSpec<Rest_attachment_owner> = {
        staticFieldValues$: () => ({code$: 420, description$: "Attachment owner", sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_attachment_owner>),
        types$: () => ([rest_transfer, rest_banquet, rest_menu, rest_cash_plan, rest_profit_plan, rest_supplier_prices, rest_hiring, rest_inspection, rest_timesheet, rest_recipe, rest_dismissal, rest_expense_report, rest_output, rest_preparation, rest_disassembly, rest_opening, rest_customer_return, rest_supplier_return, rest_cash_out, rest_offset, rest_inventory, rest_shift, rest_dividends, rest_payroll, rest_surplus, rest_cash_in, rest_receipt, rest_service_receipt, rest_sale, rest_write_off, rest_sku] as const satisfies SpecTypes<Rest_attachment_owner>),
    } as const satisfies MdModelClassSpec<Rest_attachment_owner>
}

export type Rest_attachment = typeof rest_attachment
export class rest_attachment extends md_catalog {
    static folder_$ = "file_storage"
    declare description$: string
    declare owner$: RU<typeof rest_attachment_owner>
    declare file$: BL
    declare file_name$: string
    declare created_by$: Ref<rest_user>
    declare created_at$: Date
    declare updated_by$: Ref<rest_user>
    declare updated_at$: Date
    static spec_$: MdModelClassSpec<Rest_attachment> = {
        staticFieldValues$: () => ({code$: 421, description$: "Attachment", route_path$: "-", sub_system$: rest_subsystems.administration_content$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_attachment>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            owner$: {role: attr_standard, type: rest_attachment_owner},
            file$: {role: attr_scalar, type: rest_file, code$: 1, description$: "File"},
            file_name$: {role: attr_scalar, type: rest_text_255, code$: 2, description$: "File name"},
            created_by$: {role: attr_ref, type: rest_user, code$: 3, description$: "Created by"},
            created_at$: {role: attr_scalar, type: sys_timestamp, code$: 4, description$: "Created at"},
            updated_by$: {role: attr_ref, type: rest_user, code$: 5, description$: "Updated by"},
            updated_at$: {role: attr_scalar, type: sys_timestamp, code$: 6, description$: "Updated at"},
        } as const satisfies SpecFields<Rest_attachment>),
    } as const satisfies MdModelClassSpec<Rest_attachment>
}

export type Rest_series_stock = typeof rest_series_stock
export class rest_series_stock extends md_accumulation_register {
    declare is_debit$: boolean
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: RU<typeof rest_stock_document>
    declare enterprise$: Ref<rest_enterprise>
    declare warehouse$: Ref<rest_warehouse>
    declare sku$: Ref<rest_sku>
    declare series$: Ref<rest_series>
    declare section$: Ref<rest_stock_section>
    declare line_key$: string
    declare recipient$: Ref<rest_partner>
    declare uom$: Ref<rest_uom>
    declare quantity$: number
    declare source_document$: RU<typeof rest_stock_document>
    declare source_section$: Ref<rest_stock_section>
    declare source_line$: string
    declare source_series$: Ref<rest_series>
    static spec_$: MdModelClassSpec<Rest_series_stock> = {
        staticFieldValues$: () => ({code$: 422, description$: "Series stock", route_path$: "-", sub_system$: rest_subsystems.inventory_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_series_stock>),
        instanceFields$: () => ({
            source_series$: {role: attr_ref, type: rest_series, code$: 10, description$: "Source series"},
            source_line$: {role: attr_scalar, type: sys_uuid, code$: 11, description$: "Source line"},
            source_section$: {role: attr_ref, type: rest_stock_section, code$: 12, description$: "Source section"},
            source_document$: {role: attr_ref_union, type: rest_stock_document, code$: 13, description$: "Source document"},
            is_debit$: {role: attr_standard, type: md_boolean},
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_stock_document},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 1, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Warehouse"},
            sku$: {role: attr_ref, type: rest_sku, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Sku"},
            series$: {role: attr_ref, type: rest_series, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Series"},
            section$: {role: attr_ref, type: rest_stock_section, code$: 5, description$: "Section"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 6, description$: "Line key"},
            recipient$: {role: attr_ref, type: rest_partner, code$: 7, description$: "Recipient"},
            uom$: {role: attr_ref, type: rest_uom, code$: 8, description$: "Uom"},
            quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 9, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Quantity"},
        } as const satisfies SpecFields<Rest_series_stock>),
    } as const satisfies MdModelClassSpec<Rest_series_stock>
}

export type Rest_series_cost = typeof rest_series_cost
export class rest_series_cost extends md_accumulation_register {
    declare is_debit$: boolean
    declare active$: boolean
    declare rn$: number
    declare period$: Date
    declare recorder$: RU<typeof rest_stock_document>
    declare enterprise$: Ref<rest_enterprise>
    declare warehouse$: Ref<rest_warehouse>
    declare sku$: Ref<rest_sku>
    declare series$: Ref<rest_series>
    declare section$: Ref<rest_stock_section>
    declare line_key$: string
    declare recipient$: Ref<rest_partner>
    declare uom$: Ref<rest_uom>
    declare source_document$: RU<typeof rest_stock_document>
    declare source_section$: Ref<rest_stock_section>
    declare source_line$: string
    declare source_series$: Ref<rest_series>
    declare allocated_quantity$: number
    declare cost$: number
    static spec_$: MdModelClassSpec<Rest_series_cost> = {
        staticFieldValues$: () => ({code$: 424, description$: "Series cost", route_path$: "-", sub_system$: rest_subsystems.finance_registers$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_series_cost>),
        instanceFields$: () => ({
            is_debit$: {role: attr_standard, type: md_boolean},
            active$: {role: attr_standard, type: sys_bool},
            rn$: {role: attr_standard, type: sys_integer},
            period$: {role: attr_standard, type: sys_timestamp},
            recorder$: {role: attr_standard, type: rest_stock_document},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 1, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Warehouse"},
            sku$: {role: attr_ref, type: rest_sku, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Sku"},
            series$: {role: attr_ref, type: rest_series, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Series"},
            section$: {role: attr_ref, type: rest_stock_section, code$: 5, description$: "Section"},
            line_key$: {role: attr_scalar, type: sys_uuid, code$: 6, description$: "Line key"},
            recipient$: {role: attr_ref, type: rest_partner, code$: 7, description$: "Recipient"},
            uom$: {role: attr_ref, type: rest_uom, code$: 8, description$: "Uom"},
            source_document$: {role: attr_ref_union, type: rest_stock_document, code$: 9, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Source document"},
            source_section$: {role: attr_ref, type: rest_stock_section, code$: 10, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Source section"},
            source_line$: {role: attr_scalar, type: sys_uuid, code$: 11, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Source line"},
            source_series$: {role: attr_ref, type: rest_series, code$: 12, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Source series"},
            allocated_quantity$: {role: attr_scalar, type: rest_decimal_6, code$: 13, description$: "Allocated quantity"},
            cost$: {role: attr_scalar, type: rest_amount, code$: 14, info_register_kind$: sys_info_register_field_kind.resource$, description$: "Cost"},
        } as const satisfies SpecFields<Rest_series_cost>),
    } as const satisfies MdModelClassSpec<Rest_series_cost>
}
export type Rest_discount_content = typeof rest_discount_content
export class rest_discount_content extends md_catalog {
    static folder_$ = "file_storage"
    declare description$: string
    declare items$: BL
    declare cards$: BL
    static spec_$: MdModelClassSpec<Rest_discount_content> = {
        staticFieldValues$: () => ({code$: 426, description$: "Discount lists", route_path$: "-", sites$: [app_site.app$], sub_system$: rest_subsystems.administration_content$} as const satisfies SpecStaticValues<Rest_discount_content>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            items$: {role: attr_scalar, type: rest_file, code$: 1, description$: "Items"},
            cards$: {role: attr_scalar, type: rest_file, code$: 2, description$: "Cards"},
        } as const satisfies SpecFields<Rest_discount_content>),
    } as const satisfies MdModelClassSpec<Rest_discount_content>
}

export type Rest_report_content = typeof rest_report_content
export class rest_report_content extends md_catalog {
    static folder_$ = "file_storage"
    declare description$: string
    declare file$: BL
    static spec_$: MdModelClassSpec<Rest_report_content> = {
        staticFieldValues$: () => ({code$: 425, description$: "Report content", route_path$: "-", sites$: [app_site.app$], sub_system$: rest_subsystems.administration_content$} as const satisfies SpecStaticValues<Rest_report_content>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            file$: {role: attr_scalar, type: rest_file, code$: 1, description$: "Content"},
        } as const satisfies SpecFields<Rest_report_content>),
    } as const satisfies MdModelClassSpec<Rest_report_content>
}

export type App_user = typeof app_user
export class app_user extends md_catalog {
    declare description$: string
    static spec_$: MdModelClassSpec<App_user> = {
        staticFieldValues$: () => ({code$: 1, description$: "Application user", route_path$: "-", include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<App_user>),
        instanceFields$: () => ({description$: {role: attr_standard, type: sys_string100}} as const satisfies SpecFields<App_user>),
    } as const satisfies MdModelClassSpec<App_user>
}

export type Rest_access_permission = typeof rest_access_permission
export class rest_access_permission extends md_catalog {
    declare description$: string
    declare static readonly enterprise_read$: rest_access_permission
    declare static readonly enterprise_write$: rest_access_permission
    declare static readonly edit_reference$: rest_access_permission
    static spec_$: MdModelClassSpec<Rest_access_permission> = {
        staticFieldValues$: () => ({code$: 510, description$: "Access permissions", list_presentation$: "Access permissions", route_path$: "access-permissions", sub_system$: rest_subsystems.administration_access$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_access_permission>),
        instanceFields$: () => ({description$: {role: attr_standard, type: sys_string100}} as const satisfies SpecFields<Rest_access_permission>),
        values$: () => ({
            enterprise_read$: {ref$: 1, description$: "Read enterprise"},
            enterprise_write$: {ref$: 2, description$: "Write enterprise"},
            edit_reference$: {ref$: 3, description$: "Edit reference data"},
        } as const satisfies SpecValues<Rest_access_permission>),
    } as const satisfies MdModelClassSpec<Rest_access_permission>
}

export type Rest_access_group = typeof rest_access_group
export class rest_access_group extends md_catalog {
    declare description$: string
    declare active$: boolean
    declare edit_reference$: boolean
    static spec_$: MdModelClassSpec<Rest_access_group> = {
        staticFieldValues$: () => ({code$: 511, description$: "Access group", route_path$: "-", include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_access_group>),
        instanceFields$: () => ({
            description$: {role: attr_standard, type: sys_string100},
            active$: {role: attr_scalar, type: sys_bool, code$: 1},
            edit_reference$: {role: attr_scalar, type: sys_bool, code$: 2, description$: "Edit reference data"},
        } as const satisfies SpecFields<Rest_access_group>),
    } as const satisfies MdModelClassSpec<Rest_access_group>
}

export type Rest_access_membership = typeof rest_access_membership
export class rest_access_membership extends md_independent_info_register {
    declare member$: Ref<app_user>
    declare access_group$: Ref<rest_access_group>
    static spec_$: MdModelClassSpec<Rest_access_membership> = {
        staticFieldValues$: () => ({code$: 512, description$: "Group members", route_path$: "-", include_in_interface$: sys_include_in_interface.no$, periodicity$: sys_info_register_periodicity.nonperiodic$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_access_membership>),
        instanceFields$: () => ({
            member$: {role: attr_ref, type: app_user, code$: 1, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Member"},
            access_group$: {role: attr_ref, type: rest_access_group, code$: 2, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Access group"},
        } as const satisfies SpecFields<Rest_access_membership>),
    } as const satisfies MdModelClassSpec<Rest_access_membership>
}

export type Rest_access_grant = typeof rest_access_grant
export class rest_access_grant extends md_independent_info_register {
    declare access_group$: Ref<rest_access_group>
    declare enterprise$: Ref<rest_enterprise>
    declare permission$: Ref<rest_access_permission>
    static spec_$: MdModelClassSpec<Rest_access_grant> = {
        staticFieldValues$: () => ({code$: 513, description$: "Enterprise permissions", route_path$: "-", include_in_interface$: sys_include_in_interface.no$, periodicity$: sys_info_register_periodicity.nonperiodic$, sites$: [app_site.app$]} as const satisfies SpecStaticValues<Rest_access_grant>),
        instanceFields$: () => ({
            access_group$: {role: attr_ref, type: rest_access_group, code$: 1, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Access group"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 4, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Enterprise"},
            permission$: {role: attr_ref, type: rest_access_permission, code$: 3, info_register_kind$: sys_info_register_field_kind.dimension$, description$: "Permission"},
        } as const satisfies SpecFields<Rest_access_grant>),
    } as const satisfies MdModelClassSpec<Rest_access_grant>
}

export type Trigger = typeof trigger
export class trigger extends md_trigger {
    declare static readonly rest_advance_bank$insert$: trigger
    declare static readonly rest_advance_bank$update$: trigger
    declare static readonly rest_advance_bank$delete$: trigger
    declare static readonly rest_alcohol_license$insert$: trigger
    declare static readonly rest_alcohol_license$update$: trigger
    declare static readonly rest_alcohol_license$delete$: trigger
    declare static readonly rest_barcode$insert$: trigger
    declare static readonly rest_barcode$update$: trigger
    declare static readonly rest_barcode$delete$: trigger
    declare static readonly rest_customer_account$insert$: trigger
    declare static readonly rest_customer_account$update$: trigger
    declare static readonly rest_customer_account$delete$: trigger
    declare static readonly rest_customer_bank$insert$: trigger
    declare static readonly rest_customer_bank$update$: trigger
    declare static readonly rest_customer_bank$delete$: trigger
    declare static readonly rest_employee_card$insert$: trigger
    declare static readonly rest_employee_card$update$: trigger
    declare static readonly rest_employee_card$delete$: trigger
    declare static readonly rest_enterprise_policy$insert$: trigger
    declare static readonly rest_enterprise_policy$update$: trigger
    declare static readonly rest_enterprise_policy$delete$: trigger
    declare static readonly rest_exchange_rate$insert$: trigger
    declare static readonly rest_exchange_rate$update$: trigger
    declare static readonly rest_exchange_rate$delete$: trigger
    declare static readonly rest_expense_account$insert$: trigger
    declare static readonly rest_expense_account$update$: trigger
    declare static readonly rest_expense_account$delete$: trigger
    declare static readonly rest_expense_bank$insert$: trigger
    declare static readonly rest_expense_bank$update$: trigger
    declare static readonly rest_expense_bank$delete$: trigger
    declare static readonly rest_import_log$insert$: trigger
    declare static readonly rest_import_log$update$: trigger
    declare static readonly rest_import_log$delete$: trigger
    declare static readonly rest_mobile_report$insert$: trigger
    declare static readonly rest_mobile_report$update$: trigger
    declare static readonly rest_mobile_report$delete$: trigger
    declare static readonly rest_organization_policy$insert$: trigger
    declare static readonly rest_organization_policy$update$: trigger
    declare static readonly rest_organization_policy$delete$: trigger
    declare static readonly rest_payment_calendar$insert$: trigger
    declare static readonly rest_payment_calendar$update$: trigger
    declare static readonly rest_payment_calendar$delete$: trigger
    declare static readonly rest_production_map$insert$: trigger
    declare static readonly rest_production_map$update$: trigger
    declare static readonly rest_production_map$delete$: trigger
    declare static readonly rest_sku_value$insert$: trigger
    declare static readonly rest_sku_value$update$: trigger
    declare static readonly rest_sku_value$delete$: trigger
    declare static readonly rest_staffing$insert$: trigger
    declare static readonly rest_staffing$update$: trigger
    declare static readonly rest_staffing$delete$: trigger
    declare static readonly app_user$read$: trigger
    declare static readonly rest_access_group$read$: trigger
    declare static readonly rest_access_permission$read$: trigger
    declare static readonly rest_access_membership$read$: trigger
    declare static readonly rest_access_membership$insert$: trigger
    declare static readonly rest_access_membership$update$: trigger
    declare static readonly rest_access_membership$delete$: trigger
    declare static readonly rest_access_grant$read$: trigger
    declare static readonly rest_access_grant$insert$: trigger
    declare static readonly rest_access_grant$update$: trigger
    declare static readonly rest_access_grant$delete$: trigger
    declare static readonly rest_access_log$: trigger
    declare static readonly rest_access$: trigger
    declare static readonly rest_initialize$: trigger
    declare static readonly rest_accounts$: trigger
    declare static readonly rest_validate$: trigger
    declare static readonly rest_post$: trigger
    declare static readonly rest_demo_write$: trigger
    declare static readonly rest_demo_register$: trigger
    declare static readonly rest_demo_delete$: trigger
    declare static readonly rest_protect$: trigger
    declare static readonly rest_movement$: trigger
    declare static readonly rest_independent$: trigger
    declare static readonly rest_owner_code$: trigger
    declare static readonly rest_report$: trigger & {readonly in_type$: typeof rest_report_request; readonly out_type$: typeof rest_report_result}
    declare static readonly rest_lookup$: trigger & {readonly in_type$: typeof rest_lookup; readonly out_type$: typeof rest_lookup}
    declare static readonly rest_load$: trigger & {readonly in_type$: typeof rest_setup; readonly out_type$: typeof rest_setup}
    declare static readonly rest_accrual_type$read$: trigger
    declare static readonly rest_active_recipe$read$: trigger
    declare static readonly rest_advance_bank$read$: trigger
    declare static readonly rest_advances$read$: trigger
    declare static readonly rest_alcohol_license$read$: trigger
    declare static readonly rest_alcohol_movement$read$: trigger
    declare static readonly rest_alcohol_type$read$: trigger
    declare static readonly rest_attachment$read$: trigger
    declare static readonly rest_bank$read$: trigger
    declare static readonly rest_bank_account$read$: trigger
    declare static readonly rest_banquet$read$: trigger
    declare static readonly rest_barcode$read$: trigger
    declare static readonly rest_bonus_scale$read$: trigger
    declare static readonly rest_cash_flow_item$read$: trigger
    declare static readonly rest_cash_in$read$: trigger
    declare static readonly rest_cash_out$read$: trigger
    declare static readonly rest_cash_plan$read$: trigger
    declare static readonly rest_cash_receipt_type$read$: trigger
    declare static readonly rest_contact_kind$read$: trigger
    declare static readonly rest_currency$read$: trigger
    declare static readonly rest_currency_funds$read$: trigger
    declare static readonly rest_customer_account$read$: trigger
    declare static readonly rest_customer_bank$read$: trigger
    declare static readonly rest_customer_return$read$: trigger
    declare static readonly rest_department$read$: trigger
    declare static readonly rest_disassembly$read$: trigger
    declare static readonly rest_discount$read$: trigger
    declare static readonly rest_discount_content$read$: trigger
    declare static readonly rest_dismissal$read$: trigger
    declare static readonly rest_dividends$read$: trigger
    declare static readonly rest_employee$read$: trigger
    declare static readonly rest_employee_card$read$: trigger
    declare static readonly rest_employee_sales$read$: trigger
    declare static readonly rest_enterprise$read$: trigger
    declare static readonly rest_enterprise_policy$read$: trigger
    declare static readonly rest_exchange_rate$read$: trigger
    declare static readonly rest_expense_account$read$: trigger
    declare static readonly rest_expense_bank$read$: trigger
    declare static readonly rest_expense_item$read$: trigger
    declare static readonly rest_expense_report$read$: trigger
    declare static readonly rest_external_system$read$: trigger
    declare static readonly rest_funds$read$: trigger
    declare static readonly rest_hiring$read$: trigger
    declare static readonly rest_import_log$read$: trigger
    declare static readonly rest_income_item$read$: trigger
    declare static readonly rest_inspection$read$: trigger
    declare static readonly rest_inspection_history$read$: trigger
    declare static readonly rest_inventory$read$: trigger
    declare static readonly rest_labor_norm$read$: trigger
    declare static readonly rest_legal_profile$read$: trigger
    declare static readonly rest_menu$read$: trigger
    declare static readonly rest_menu_price$read$: trigger
    declare static readonly rest_mobile_report$read$: trigger
    declare static readonly rest_offset$read$: trigger
    declare static readonly rest_opening$read$: trigger
    declare static readonly rest_organization$read$: trigger
    declare static readonly rest_organization_department$read$: trigger
    declare static readonly rest_organization_policy$read$: trigger
    declare static readonly rest_output$read$: trigger
    declare static readonly rest_partner$read$: trigger
    declare static readonly rest_partner_balance$read$: trigger
    declare static readonly rest_partner_catalog$read$: trigger
    declare static readonly rest_partner_sku$read$: trigger
    declare static readonly rest_payment_calendar$read$: trigger
    declare static readonly rest_payment_sales$read$: trigger
    declare static readonly rest_payment_type$read$: trigger
    declare static readonly rest_payroll$read$: trigger
    declare static readonly rest_payroll_balance$read$: trigger
    declare static readonly rest_person$read$: trigger
    declare static readonly rest_position$read$: trigger
    declare static readonly rest_preparation$read$: trigger
    declare static readonly rest_preparation_type$read$: trigger
    declare static readonly rest_production_map$read$: trigger
    declare static readonly rest_profit_plan$read$: trigger
    declare static readonly rest_receipt$read$: trigger
    declare static readonly rest_recipe$read$: trigger
    declare static readonly rest_report_content$read$: trigger
    declare static readonly rest_sale$read$: trigger
    declare static readonly rest_sales$read$: trigger
    declare static readonly rest_sales_cost$read$: trigger
    declare static readonly rest_series$read$: trigger
    declare static readonly rest_series_cost$read$: trigger
    declare static readonly rest_series_stock$read$: trigger
    declare static readonly rest_service_receipt$read$: trigger
    declare static readonly rest_shift$read$: trigger
    declare static readonly rest_shift_type$read$: trigger
    declare static readonly rest_sku$read$: trigger
    declare static readonly rest_sku_category$read$: trigger
    declare static readonly rest_sku_kind$read$: trigger
    declare static readonly rest_sku_kind_property$read$: trigger
    declare static readonly rest_sku_value$read$: trigger
    declare static readonly rest_sku_property$read$: trigger
    declare static readonly rest_sku_weight$read$: trigger
    declare static readonly rest_staff_check$read$: trigger
    declare static readonly rest_staffing$read$: trigger
    declare static readonly rest_stock_cost$read$: trigger
    declare static readonly rest_supplier_price$read$: trigger
    declare static readonly rest_supplier_prices$read$: trigger
    declare static readonly rest_supplier_return$read$: trigger
    declare static readonly rest_surplus$read$: trigger
    declare static readonly rest_till$read$: trigger
    declare static readonly rest_timesheet$read$: trigger
    declare static readonly rest_transaction_template$read$: trigger
    declare static readonly rest_transfer$read$: trigger
    declare static readonly rest_unit$read$: trigger
    declare static readonly rest_uom$read$: trigger
    declare static readonly rest_user$read$: trigger
    declare static readonly rest_venue$read$: trigger
    declare static readonly rest_warehouse$read$: trigger
    declare static readonly rest_work_hours$read$: trigger
    declare static readonly rest_work_schedule$read$: trigger
    declare static readonly rest_write_off$read$: trigger
    static spec_$: MdModelClassSpec<Trigger> = {
        staticFieldValues$: () => ({code$: 436, description$: "Configuration triggers"} as const satisfies SpecStaticValues<Trigger>),
        values$: () => ({
            rest_advance_bank$insert$: {code$: 121, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_advance_bank], sites$: [], handler$: __IS_DEV__ ? rest_advance_bank$insert_handler$ : ""},
            rest_advance_bank$update$: {code$: 122, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_advance_bank], sites$: [], handler$: __IS_DEV__ ? rest_advance_bank$update_handler$ : ""},
            rest_advance_bank$delete$: {code$: 123, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_advance_bank], sites$: [], handler$: __IS_DEV__ ? rest_advance_bank$delete_handler$ : ""},
            rest_alcohol_license$insert$: {code$: 124, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_alcohol_license], sites$: [], handler$: __IS_DEV__ ? rest_alcohol_license$insert_handler$ : ""},
            rest_alcohol_license$update$: {code$: 125, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_alcohol_license], sites$: [], handler$: __IS_DEV__ ? rest_alcohol_license$update_handler$ : ""},
            rest_alcohol_license$delete$: {code$: 126, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_alcohol_license], sites$: [], handler$: __IS_DEV__ ? rest_alcohol_license$delete_handler$ : ""},
            rest_barcode$insert$: {code$: 127, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_barcode], sites$: [], handler$: __IS_DEV__ ? rest_barcode$insert_handler$ : ""},
            rest_barcode$update$: {code$: 128, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_barcode], sites$: [], handler$: __IS_DEV__ ? rest_barcode$update_handler$ : ""},
            rest_barcode$delete$: {code$: 129, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_barcode], sites$: [], handler$: __IS_DEV__ ? rest_barcode$delete_handler$ : ""},
            rest_customer_account$insert$: {code$: 130, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_customer_account], sites$: [], handler$: __IS_DEV__ ? rest_customer_account$insert_handler$ : ""},
            rest_customer_account$update$: {code$: 131, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_customer_account], sites$: [], handler$: __IS_DEV__ ? rest_customer_account$update_handler$ : ""},
            rest_customer_account$delete$: {code$: 132, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_customer_account], sites$: [], handler$: __IS_DEV__ ? rest_customer_account$delete_handler$ : ""},
            rest_customer_bank$insert$: {code$: 133, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_customer_bank], sites$: [], handler$: __IS_DEV__ ? rest_customer_bank$insert_handler$ : ""},
            rest_customer_bank$update$: {code$: 134, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_customer_bank], sites$: [], handler$: __IS_DEV__ ? rest_customer_bank$update_handler$ : ""},
            rest_customer_bank$delete$: {code$: 135, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_customer_bank], sites$: [], handler$: __IS_DEV__ ? rest_customer_bank$delete_handler$ : ""},
            rest_employee_card$insert$: {code$: 136, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_employee_card], sites$: [], handler$: __IS_DEV__ ? rest_employee_card$insert_handler$ : ""},
            rest_employee_card$update$: {code$: 137, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_employee_card], sites$: [], handler$: __IS_DEV__ ? rest_employee_card$update_handler$ : ""},
            rest_employee_card$delete$: {code$: 138, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_employee_card], sites$: [], handler$: __IS_DEV__ ? rest_employee_card$delete_handler$ : ""},
            rest_enterprise_policy$insert$: {code$: 139, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_enterprise_policy], sites$: [], handler$: __IS_DEV__ ? rest_enterprise_policy$insert_handler$ : ""},
            rest_enterprise_policy$update$: {code$: 140, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_enterprise_policy], sites$: [], handler$: __IS_DEV__ ? rest_enterprise_policy$update_handler$ : ""},
            rest_enterprise_policy$delete$: {code$: 141, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_enterprise_policy], sites$: [], handler$: __IS_DEV__ ? rest_enterprise_policy$delete_handler$ : ""},
            rest_exchange_rate$insert$: {code$: 142, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_exchange_rate], sites$: [], handler$: __IS_DEV__ ? rest_exchange_rate$insert_handler$ : ""},
            rest_exchange_rate$update$: {code$: 143, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_exchange_rate], sites$: [], handler$: __IS_DEV__ ? rest_exchange_rate$update_handler$ : ""},
            rest_exchange_rate$delete$: {code$: 144, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_exchange_rate], sites$: [], handler$: __IS_DEV__ ? rest_exchange_rate$delete_handler$ : ""},
            rest_expense_account$insert$: {code$: 145, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_expense_account], sites$: [], handler$: __IS_DEV__ ? rest_expense_account$insert_handler$ : ""},
            rest_expense_account$update$: {code$: 146, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_expense_account], sites$: [], handler$: __IS_DEV__ ? rest_expense_account$update_handler$ : ""},
            rest_expense_account$delete$: {code$: 147, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_expense_account], sites$: [], handler$: __IS_DEV__ ? rest_expense_account$delete_handler$ : ""},
            rest_expense_bank$insert$: {code$: 148, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_expense_bank], sites$: [], handler$: __IS_DEV__ ? rest_expense_bank$insert_handler$ : ""},
            rest_expense_bank$update$: {code$: 149, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_expense_bank], sites$: [], handler$: __IS_DEV__ ? rest_expense_bank$update_handler$ : ""},
            rest_expense_bank$delete$: {code$: 150, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_expense_bank], sites$: [], handler$: __IS_DEV__ ? rest_expense_bank$delete_handler$ : ""},
            rest_import_log$insert$: {code$: 151, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_import_log], sites$: [], handler$: __IS_DEV__ ? rest_import_log$insert_handler$ : ""},
            rest_import_log$update$: {code$: 152, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_import_log], sites$: [], handler$: __IS_DEV__ ? rest_import_log$update_handler$ : ""},
            rest_import_log$delete$: {code$: 153, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_import_log], sites$: [], handler$: __IS_DEV__ ? rest_import_log$delete_handler$ : ""},
            rest_mobile_report$insert$: {code$: 154, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_mobile_report], sites$: [], handler$: __IS_DEV__ ? rest_mobile_report$insert_handler$ : ""},
            rest_mobile_report$update$: {code$: 155, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_mobile_report], sites$: [], handler$: __IS_DEV__ ? rest_mobile_report$update_handler$ : ""},
            rest_mobile_report$delete$: {code$: 156, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_mobile_report], sites$: [], handler$: __IS_DEV__ ? rest_mobile_report$delete_handler$ : ""},
            rest_organization_policy$insert$: {code$: 157, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_organization_policy], sites$: [], handler$: __IS_DEV__ ? rest_organization_policy$insert_handler$ : ""},
            rest_organization_policy$update$: {code$: 158, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_organization_policy], sites$: [], handler$: __IS_DEV__ ? rest_organization_policy$update_handler$ : ""},
            rest_organization_policy$delete$: {code$: 159, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_organization_policy], sites$: [], handler$: __IS_DEV__ ? rest_organization_policy$delete_handler$ : ""},
            rest_payment_calendar$insert$: {code$: 160, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_payment_calendar], sites$: [], handler$: __IS_DEV__ ? rest_payment_calendar$insert_handler$ : ""},
            rest_payment_calendar$update$: {code$: 161, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_payment_calendar], sites$: [], handler$: __IS_DEV__ ? rest_payment_calendar$update_handler$ : ""},
            rest_payment_calendar$delete$: {code$: 162, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_payment_calendar], sites$: [], handler$: __IS_DEV__ ? rest_payment_calendar$delete_handler$ : ""},
            rest_production_map$insert$: {code$: 163, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_production_map], sites$: [], handler$: __IS_DEV__ ? rest_production_map$insert_handler$ : ""},
            rest_production_map$update$: {code$: 164, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_production_map], sites$: [], handler$: __IS_DEV__ ? rest_production_map$update_handler$ : ""},
            rest_production_map$delete$: {code$: 165, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_production_map], sites$: [], handler$: __IS_DEV__ ? rest_production_map$delete_handler$ : ""},
            rest_sku_value$insert$: {code$: 166, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_sku_value], sites$: [], handler$: __IS_DEV__ ? rest_sku_value$insert_handler$ : ""},
            rest_sku_value$update$: {code$: 167, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_sku_value], sites$: [], handler$: __IS_DEV__ ? rest_sku_value$update_handler$ : ""},
            rest_sku_value$delete$: {code$: 168, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_sku_value], sites$: [], handler$: __IS_DEV__ ? rest_sku_value$delete_handler$ : ""},
            rest_staffing$insert$: {code$: 169, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_staffing], sites$: [], handler$: __IS_DEV__ ? rest_staffing$insert_handler$ : ""},
            rest_staffing$update$: {code$: 170, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_staffing], sites$: [], handler$: __IS_DEV__ ? rest_staffing$update_handler$ : ""},
            rest_staffing$delete$: {code$: 171, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_staffing], sites$: [], handler$: __IS_DEV__ ? rest_staffing$delete_handler$ : ""},
            app_user$read$: {code$: 172, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [app_user], sites$: [], handler$: __IS_DEV__ ? app_user$read_handler$ : ""},
            rest_access_group$read$: {code$: 173, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_access_group], sites$: [], handler$: __IS_DEV__ ? rest_access_group$read_handler$ : ""},
            rest_access_permission$read$: {code$: 174, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_access_permission], sites$: [], handler$: __IS_DEV__ ? rest_access_permission$read_handler$ : ""},
            rest_access_membership$read$: {code$: 175, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_access_membership], sites$: [], handler$: __IS_DEV__ ? rest_access_membership$read_handler$ : ""},
            rest_access_membership$insert$: {code$: 176, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_access_membership], sites$: [], handler$: __IS_DEV__ ? rest_access_membership$insert_handler$ : ""},
            rest_access_membership$update$: {code$: 177, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_access_membership], sites$: [], handler$: __IS_DEV__ ? rest_access_membership$update_handler$ : ""},
            rest_access_membership$delete$: {code$: 178, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_access_membership], sites$: [], handler$: __IS_DEV__ ? rest_access_membership$delete_handler$ : ""},
            rest_access_grant$read$: {code$: 179, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_access_grant], sites$: [], handler$: __IS_DEV__ ? rest_access_grant$read_handler$ : ""},
            rest_access_grant$insert$: {code$: 180, trigger_type$: sys_trigger_type.rls_insert_permissive$, event_source$: [rest_access_grant], sites$: [], handler$: __IS_DEV__ ? rest_access_grant$insert_handler$ : ""},
            rest_access_grant$update$: {code$: 181, trigger_type$: sys_trigger_type.rls_update_permissive$, event_source$: [rest_access_grant], sites$: [], handler$: __IS_DEV__ ? rest_access_grant$update_handler$ : ""},
            rest_access_grant$delete$: {code$: 182, trigger_type$: sys_trigger_type.rls_delete_permissive$, event_source$: [rest_access_grant], sites$: [], handler$: __IS_DEV__ ? rest_access_grant$delete_handler$ : ""},
            rest_access_log$: {code$: 185, trigger_type$: sys_trigger_type.on_write$, event_source$: [rest_access_membership, rest_access_grant], sites$: [], handler$: __IS_DEV__ ? rest_access_log_handler$ : ""},
            rest_access$: {code$: 183, trigger_type$: sys_trigger_type.on_configuration_pre_policies$, event_source$: [], sites$: [], handler$: __IS_DEV__ ? rest_access_handler$ : ""},
            rest_initialize$: {code$: 190, trigger_type$: sys_trigger_type.on_configuration_saved$, event_source$: [], sites$: [], handler$: __IS_DEV__ ? rest_initialize_handler$ : ""},
            rest_accounts$: {code$: 184, trigger_type$: sys_trigger_type.on_user_request$, event_source$: [], sites$: [], handler$: __IS_DEV__ ? rest_accounts_handler$ : ""},
            rest_validate$: {code$: 115, event_source$: [app_user, rest_access_permission, rest_access_group, rest_settings, rest_accrual_type, rest_alcohol_type, rest_attachment, rest_bank, rest_bank_account, rest_bonus_scale, rest_cash_flow_item, rest_cash_receipt_type, rest_contact_kind, rest_currency, rest_department, rest_discount, rest_discount_content, rest_enterprise, rest_expense_item, rest_external_system, rest_income_item, rest_legal_profile, rest_organization, rest_organization_department, rest_partner, rest_partner_catalog, rest_partner_sku, rest_payment_type, rest_person, rest_position, rest_preparation_type, rest_report_content, rest_series, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_staff_check, rest_till, rest_transaction_template, rest_unit, rest_uom, rest_user, rest_venue, rest_warehouse, rest_work_schedule, rest_sku_property, rest_banquet, rest_cash_in, rest_cash_out, rest_cash_plan, rest_customer_return, rest_disassembly, rest_dismissal, rest_dividends, rest_expense_report, rest_hiring, rest_inspection, rest_inventory, rest_menu, rest_offset, rest_opening, rest_output, rest_payroll, rest_preparation, rest_profit_plan, rest_receipt, rest_recipe, rest_sale, rest_service_receipt, rest_shift, rest_supplier_prices, rest_supplier_return, rest_surplus, rest_timesheet, rest_transfer, rest_write_off], sites$: [], handler$: __IS_DEV__ ? rest_validate_handler$ : ""},
            rest_post$: {code$: 116, trigger_type$: sys_trigger_type.on_write$, event_source$: [rest_banquet, rest_cash_in, rest_cash_out, rest_cash_plan, rest_customer_return, rest_disassembly, rest_dismissal, rest_dividends, rest_expense_report, rest_hiring, rest_inspection, rest_inventory, rest_menu, rest_offset, rest_opening, rest_output, rest_payroll, rest_preparation, rest_profit_plan, rest_receipt, rest_recipe, rest_sale, rest_service_receipt, rest_shift, rest_supplier_prices, rest_supplier_return, rest_surplus, rest_timesheet, rest_transfer, rest_write_off], sites$: [], handler$: __IS_DEV__ ? rest_post_handler$ : ""},
            rest_demo_write$: {code$: 187, trigger_type$: sys_trigger_type.on_write$, event_source$: [], sites$: [], handler$: __IS_DEV__ ? rest_demo_write_handler$ : ""},
            rest_demo_register$: {code$: 188, trigger_type$: sys_trigger_type.on_write$, event_source$: [rest_access_grant, rest_access_membership, rest_advance_bank, rest_alcohol_license, rest_barcode, rest_customer_account, rest_customer_bank, rest_employee_card, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_import_log, rest_mobile_report, rest_organization_policy, rest_payment_calendar, rest_production_map, rest_sku_value, rest_staffing], sites$: [], handler$: __IS_DEV__ ? rest_demo_register_handler$ : ""},
            rest_demo_delete$: {code$: 189, trigger_type$: sys_trigger_type.on_delete$, event_source$: [], sites$: [], handler$: __IS_DEV__ ? rest_demo_delete_handler$ : ""},
            rest_protect$: {code$: 117, trigger_type$: sys_trigger_type.before_delete$, event_source$: [app_user, rest_access_permission, rest_access_group, rest_accrual_type, rest_alcohol_type, rest_attachment, rest_bank, rest_bank_account, rest_bonus_scale, rest_cash_flow_item, rest_cash_receipt_type, rest_contact_kind, rest_currency, rest_department, rest_discount, rest_discount_content, rest_enterprise, rest_expense_item, rest_external_system, rest_income_item, rest_legal_profile, rest_organization, rest_organization_department, rest_partner, rest_partner_catalog, rest_partner_sku, rest_payment_type, rest_person, rest_position, rest_preparation_type, rest_report_content, rest_series, rest_shift_type, rest_sku, rest_sku_category, rest_sku_kind, rest_sku_kind_property, rest_staff_check, rest_till, rest_transaction_template, rest_unit, rest_uom, rest_user, rest_venue, rest_warehouse, rest_work_schedule, rest_sku_property, rest_banquet, rest_cash_in, rest_cash_out, rest_cash_plan, rest_customer_return, rest_disassembly, rest_dismissal, rest_dividends, rest_expense_report, rest_hiring, rest_inspection, rest_inventory, rest_menu, rest_offset, rest_opening, rest_output, rest_payroll, rest_preparation, rest_profit_plan, rest_receipt, rest_recipe, rest_sale, rest_service_receipt, rest_shift, rest_supplier_prices, rest_supplier_return, rest_surplus, rest_timesheet, rest_transfer, rest_write_off], sites$: [], handler$: __IS_DEV__ ? rest_protect_handler$ : ""},
            rest_movement$: {code$: 118, event_source$: [rest_active_recipe, rest_advances, rest_alcohol_movement, rest_currency_funds, rest_employee, rest_employee_sales, rest_funds, rest_inspection_history, rest_labor_norm, rest_menu_price, rest_partner_balance, rest_payment_sales, rest_payroll_balance, rest_sales, rest_sales_cost, rest_series_cost, rest_series_stock, rest_sku_weight, rest_stock_cost, rest_supplier_price, rest_work_hours], sites$: [], handler$: __IS_DEV__ ? rest_movement_handler$ : ""},
            rest_independent$: {code$: 119, event_source$: [rest_access_grant, rest_access_membership, rest_advance_bank, rest_alcohol_license, rest_barcode, rest_customer_account, rest_customer_bank, rest_employee_card, rest_enterprise_policy, rest_exchange_rate, rest_expense_account, rest_expense_bank, rest_import_log, rest_mobile_report, rest_organization_policy, rest_payment_calendar, rest_production_map, rest_sku_value, rest_staffing], sites$: [], handler$: __IS_DEV__ ? rest_independent_handler$ : ""},
            rest_owner_code$: {code$: 114, trigger_type$: sys_trigger_type.before_write$, event_source$: [rest_organization_department, rest_department, rest_warehouse, rest_till, rest_partner_sku, rest_uom, rest_series], sites$: [], handler$: __IS_DEV__ ? rest_owner_code_handler$ : ""},
            rest_report$: {code$: 186, trigger_type$: sys_trigger_type.custom_trigger$, event_source$: [], sites$: [app_site.app$], in_type$: rest_report_request, out_type$: rest_report_result, handler$: __IS_DEV__ ? rest_report_handler$ : ""},
            rest_lookup$: {code$: 120, trigger_type$: sys_trigger_type.custom_trigger$, event_source$: [], sites$: [app_site.app$], in_type$: rest_lookup, out_type$: rest_lookup, handler$: __IS_DEV__ ? rest_lookup_handler$ : ""},
            rest_load$: {code$: 112, trigger_type$: sys_trigger_type.custom_trigger$, event_source$: [], sites$: [app_site.app$], in_type$: rest_setup, out_type$: rest_setup, handler$: __IS_DEV__ ? rest_load_handler$ : ""},
            rest_accrual_type$read$: {code$: 1, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_accrual_type], sites$: [], handler$: __IS_DEV__ ? rest_accrual_type$read_handler$ : ""},
            rest_active_recipe$read$: {code$: 2, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_active_recipe], sites$: [], handler$: __IS_DEV__ ? rest_active_recipe$read_handler$ : ""},
            rest_advance_bank$read$: {code$: 3, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_advance_bank], sites$: [], handler$: __IS_DEV__ ? rest_advance_bank$read_handler$ : ""},
            rest_advances$read$: {code$: 4, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_advances], sites$: [], handler$: __IS_DEV__ ? rest_advances$read_handler$ : ""},
            rest_alcohol_license$read$: {code$: 5, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_alcohol_license], sites$: [], handler$: __IS_DEV__ ? rest_alcohol_license$read_handler$ : ""},
            rest_alcohol_movement$read$: {code$: 6, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_alcohol_movement], sites$: [], handler$: __IS_DEV__ ? rest_alcohol_movement$read_handler$ : ""},
            rest_alcohol_type$read$: {code$: 7, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_alcohol_type], sites$: [], handler$: __IS_DEV__ ? rest_alcohol_type$read_handler$ : ""},
            rest_attachment$read$: {code$: 8, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_attachment], sites$: [], handler$: __IS_DEV__ ? rest_attachment$read_handler$ : ""},
            rest_bank$read$: {code$: 9, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_bank], sites$: [], handler$: __IS_DEV__ ? rest_bank$read_handler$ : ""},
            rest_bank_account$read$: {code$: 10, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_bank_account], sites$: [], handler$: __IS_DEV__ ? rest_bank_account$read_handler$ : ""},
            rest_banquet$read$: {code$: 11, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_banquet], sites$: [], handler$: __IS_DEV__ ? rest_banquet$read_handler$ : ""},
            rest_barcode$read$: {code$: 12, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_barcode], sites$: [], handler$: __IS_DEV__ ? rest_barcode$read_handler$ : ""},
            rest_bonus_scale$read$: {code$: 13, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_bonus_scale], sites$: [], handler$: __IS_DEV__ ? rest_bonus_scale$read_handler$ : ""},
            rest_cash_flow_item$read$: {code$: 14, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_cash_flow_item], sites$: [], handler$: __IS_DEV__ ? rest_cash_flow_item$read_handler$ : ""},
            rest_cash_in$read$: {code$: 15, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_cash_in], sites$: [], handler$: __IS_DEV__ ? rest_cash_in$read_handler$ : ""},
            rest_cash_out$read$: {code$: 16, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_cash_out], sites$: [], handler$: __IS_DEV__ ? rest_cash_out$read_handler$ : ""},
            rest_cash_plan$read$: {code$: 17, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_cash_plan], sites$: [], handler$: __IS_DEV__ ? rest_cash_plan$read_handler$ : ""},
            rest_cash_receipt_type$read$: {code$: 18, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_cash_receipt_type], sites$: [], handler$: __IS_DEV__ ? rest_cash_receipt_type$read_handler$ : ""},
            rest_contact_kind$read$: {code$: 19, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_contact_kind], sites$: [], handler$: __IS_DEV__ ? rest_contact_kind$read_handler$ : ""},
            rest_currency$read$: {code$: 20, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_currency], sites$: [], handler$: __IS_DEV__ ? rest_currency$read_handler$ : ""},
            rest_currency_funds$read$: {code$: 21, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_currency_funds], sites$: [], handler$: __IS_DEV__ ? rest_currency_funds$read_handler$ : ""},
            rest_customer_account$read$: {code$: 22, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_customer_account], sites$: [], handler$: __IS_DEV__ ? rest_customer_account$read_handler$ : ""},
            rest_customer_bank$read$: {code$: 23, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_customer_bank], sites$: [], handler$: __IS_DEV__ ? rest_customer_bank$read_handler$ : ""},
            rest_customer_return$read$: {code$: 24, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_customer_return], sites$: [], handler$: __IS_DEV__ ? rest_customer_return$read_handler$ : ""},
            rest_department$read$: {code$: 25, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_department], sites$: [], handler$: __IS_DEV__ ? rest_department$read_handler$ : ""},
            rest_disassembly$read$: {code$: 26, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_disassembly], sites$: [], handler$: __IS_DEV__ ? rest_disassembly$read_handler$ : ""},
            rest_discount$read$: {code$: 27, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_discount], sites$: [], handler$: __IS_DEV__ ? rest_discount$read_handler$ : ""},
            rest_discount_content$read$: {code$: 28, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_discount_content], sites$: [], handler$: __IS_DEV__ ? rest_discount_content$read_handler$ : ""},
            rest_dismissal$read$: {code$: 29, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_dismissal], sites$: [], handler$: __IS_DEV__ ? rest_dismissal$read_handler$ : ""},
            rest_dividends$read$: {code$: 30, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_dividends], sites$: [], handler$: __IS_DEV__ ? rest_dividends$read_handler$ : ""},
            rest_employee$read$: {code$: 31, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_employee], sites$: [], handler$: __IS_DEV__ ? rest_employee$read_handler$ : ""},
            rest_employee_card$read$: {code$: 32, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_employee_card], sites$: [], handler$: __IS_DEV__ ? rest_employee_card$read_handler$ : ""},
            rest_employee_sales$read$: {code$: 33, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_employee_sales], sites$: [], handler$: __IS_DEV__ ? rest_employee_sales$read_handler$ : ""},
            rest_enterprise$read$: {code$: 34, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_enterprise], sites$: [], handler$: __IS_DEV__ ? rest_enterprise$read_handler$ : ""},
            rest_enterprise_policy$read$: {code$: 35, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_enterprise_policy], sites$: [], handler$: __IS_DEV__ ? rest_enterprise_policy$read_handler$ : ""},
            rest_exchange_rate$read$: {code$: 36, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_exchange_rate], sites$: [], handler$: __IS_DEV__ ? rest_exchange_rate$read_handler$ : ""},
            rest_expense_account$read$: {code$: 37, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_expense_account], sites$: [], handler$: __IS_DEV__ ? rest_expense_account$read_handler$ : ""},
            rest_expense_bank$read$: {code$: 38, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_expense_bank], sites$: [], handler$: __IS_DEV__ ? rest_expense_bank$read_handler$ : ""},
            rest_expense_item$read$: {code$: 39, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_expense_item], sites$: [], handler$: __IS_DEV__ ? rest_expense_item$read_handler$ : ""},
            rest_expense_report$read$: {code$: 40, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_expense_report], sites$: [], handler$: __IS_DEV__ ? rest_expense_report$read_handler$ : ""},
            rest_external_system$read$: {code$: 41, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_external_system], sites$: [], handler$: __IS_DEV__ ? rest_external_system$read_handler$ : ""},
            rest_funds$read$: {code$: 42, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_funds], sites$: [], handler$: __IS_DEV__ ? rest_funds$read_handler$ : ""},
            rest_hiring$read$: {code$: 43, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_hiring], sites$: [], handler$: __IS_DEV__ ? rest_hiring$read_handler$ : ""},
            rest_import_log$read$: {code$: 44, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_import_log], sites$: [], handler$: __IS_DEV__ ? rest_import_log$read_handler$ : ""},
            rest_income_item$read$: {code$: 45, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_income_item], sites$: [], handler$: __IS_DEV__ ? rest_income_item$read_handler$ : ""},
            rest_inspection$read$: {code$: 46, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_inspection], sites$: [], handler$: __IS_DEV__ ? rest_inspection$read_handler$ : ""},
            rest_inspection_history$read$: {code$: 47, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_inspection_history], sites$: [], handler$: __IS_DEV__ ? rest_inspection_history$read_handler$ : ""},
            rest_inventory$read$: {code$: 48, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_inventory], sites$: [], handler$: __IS_DEV__ ? rest_inventory$read_handler$ : ""},
            rest_labor_norm$read$: {code$: 49, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_labor_norm], sites$: [], handler$: __IS_DEV__ ? rest_labor_norm$read_handler$ : ""},
            rest_legal_profile$read$: {code$: 50, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_legal_profile], sites$: [], handler$: __IS_DEV__ ? rest_legal_profile$read_handler$ : ""},
            rest_menu$read$: {code$: 51, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_menu], sites$: [], handler$: __IS_DEV__ ? rest_menu$read_handler$ : ""},
            rest_menu_price$read$: {code$: 52, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_menu_price], sites$: [], handler$: __IS_DEV__ ? rest_menu_price$read_handler$ : ""},
            rest_mobile_report$read$: {code$: 53, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_mobile_report], sites$: [], handler$: __IS_DEV__ ? rest_mobile_report$read_handler$ : ""},
            rest_offset$read$: {code$: 54, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_offset], sites$: [], handler$: __IS_DEV__ ? rest_offset$read_handler$ : ""},
            rest_opening$read$: {code$: 55, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_opening], sites$: [], handler$: __IS_DEV__ ? rest_opening$read_handler$ : ""},
            rest_organization$read$: {code$: 56, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_organization], sites$: [], handler$: __IS_DEV__ ? rest_organization$read_handler$ : ""},
            rest_organization_department$read$: {code$: 57, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_organization_department], sites$: [], handler$: __IS_DEV__ ? rest_organization_department$read_handler$ : ""},
            rest_organization_policy$read$: {code$: 58, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_organization_policy], sites$: [], handler$: __IS_DEV__ ? rest_organization_policy$read_handler$ : ""},
            rest_output$read$: {code$: 59, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_output], sites$: [], handler$: __IS_DEV__ ? rest_output$read_handler$ : ""},
            rest_partner$read$: {code$: 60, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_partner], sites$: [], handler$: __IS_DEV__ ? rest_partner$read_handler$ : ""},
            rest_partner_balance$read$: {code$: 61, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_partner_balance], sites$: [], handler$: __IS_DEV__ ? rest_partner_balance$read_handler$ : ""},
            rest_partner_catalog$read$: {code$: 62, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_partner_catalog], sites$: [], handler$: __IS_DEV__ ? rest_partner_catalog$read_handler$ : ""},
            rest_partner_sku$read$: {code$: 63, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_partner_sku], sites$: [], handler$: __IS_DEV__ ? rest_partner_sku$read_handler$ : ""},
            rest_payment_calendar$read$: {code$: 64, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_payment_calendar], sites$: [], handler$: __IS_DEV__ ? rest_payment_calendar$read_handler$ : ""},
            rest_payment_sales$read$: {code$: 65, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_payment_sales], sites$: [], handler$: __IS_DEV__ ? rest_payment_sales$read_handler$ : ""},
            rest_payment_type$read$: {code$: 66, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_payment_type], sites$: [], handler$: __IS_DEV__ ? rest_payment_type$read_handler$ : ""},
            rest_payroll$read$: {code$: 67, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_payroll], sites$: [], handler$: __IS_DEV__ ? rest_payroll$read_handler$ : ""},
            rest_payroll_balance$read$: {code$: 68, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_payroll_balance], sites$: [], handler$: __IS_DEV__ ? rest_payroll_balance$read_handler$ : ""},
            rest_person$read$: {code$: 69, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_person], sites$: [], handler$: __IS_DEV__ ? rest_person$read_handler$ : ""},
            rest_position$read$: {code$: 70, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_position], sites$: [], handler$: __IS_DEV__ ? rest_position$read_handler$ : ""},
            rest_preparation$read$: {code$: 71, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_preparation], sites$: [], handler$: __IS_DEV__ ? rest_preparation$read_handler$ : ""},
            rest_preparation_type$read$: {code$: 72, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_preparation_type], sites$: [], handler$: __IS_DEV__ ? rest_preparation_type$read_handler$ : ""},
            rest_production_map$read$: {code$: 73, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_production_map], sites$: [], handler$: __IS_DEV__ ? rest_production_map$read_handler$ : ""},
            rest_profit_plan$read$: {code$: 74, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_profit_plan], sites$: [], handler$: __IS_DEV__ ? rest_profit_plan$read_handler$ : ""},
            rest_receipt$read$: {code$: 75, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_receipt], sites$: [], handler$: __IS_DEV__ ? rest_receipt$read_handler$ : ""},
            rest_recipe$read$: {code$: 76, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_recipe], sites$: [], handler$: __IS_DEV__ ? rest_recipe$read_handler$ : ""},
            rest_report_content$read$: {code$: 77, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_report_content], sites$: [], handler$: __IS_DEV__ ? rest_report_content$read_handler$ : ""},
            rest_sale$read$: {code$: 78, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_sale], sites$: [], handler$: __IS_DEV__ ? rest_sale$read_handler$ : ""},
            rest_sales$read$: {code$: 79, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_sales], sites$: [], handler$: __IS_DEV__ ? rest_sales$read_handler$ : ""},
            rest_sales_cost$read$: {code$: 80, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_sales_cost], sites$: [], handler$: __IS_DEV__ ? rest_sales_cost$read_handler$ : ""},
            rest_series$read$: {code$: 81, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_series], sites$: [], handler$: __IS_DEV__ ? rest_series$read_handler$ : ""},
            rest_series_cost$read$: {code$: 82, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_series_cost], sites$: [], handler$: __IS_DEV__ ? rest_series_cost$read_handler$ : ""},
            rest_series_stock$read$: {code$: 83, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_series_stock], sites$: [], handler$: __IS_DEV__ ? rest_series_stock$read_handler$ : ""},
            rest_service_receipt$read$: {code$: 84, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_service_receipt], sites$: [], handler$: __IS_DEV__ ? rest_service_receipt$read_handler$ : ""},
            rest_shift$read$: {code$: 85, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_shift], sites$: [], handler$: __IS_DEV__ ? rest_shift$read_handler$ : ""},
            rest_shift_type$read$: {code$: 86, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_shift_type], sites$: [], handler$: __IS_DEV__ ? rest_shift_type$read_handler$ : ""},
            rest_sku$read$: {code$: 87, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_sku], sites$: [], handler$: __IS_DEV__ ? rest_sku$read_handler$ : ""},
            rest_sku_category$read$: {code$: 88, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_sku_category], sites$: [], handler$: __IS_DEV__ ? rest_sku_category$read_handler$ : ""},
            rest_sku_kind$read$: {code$: 89, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_sku_kind], sites$: [], handler$: __IS_DEV__ ? rest_sku_kind$read_handler$ : ""},
            rest_sku_kind_property$read$: {code$: 90, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_sku_kind_property], sites$: [], handler$: __IS_DEV__ ? rest_sku_kind_property$read_handler$ : ""},
            rest_sku_value$read$: {code$: 113, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_sku_value], sites$: [], handler$: __IS_DEV__ ? rest_sku_value$read_handler$ : ""},
            rest_sku_property$read$: {code$: 91, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_sku_property], sites$: [], handler$: __IS_DEV__ ? rest_sku_property$read_handler$ : ""},
            rest_sku_weight$read$: {code$: 92, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_sku_weight], sites$: [], handler$: __IS_DEV__ ? rest_sku_weight$read_handler$ : ""},
            rest_staff_check$read$: {code$: 93, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_staff_check], sites$: [], handler$: __IS_DEV__ ? rest_staff_check$read_handler$ : ""},
            rest_staffing$read$: {code$: 94, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_staffing], sites$: [], handler$: __IS_DEV__ ? rest_staffing$read_handler$ : ""},
            rest_stock_cost$read$: {code$: 95, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_stock_cost], sites$: [], handler$: __IS_DEV__ ? rest_stock_cost$read_handler$ : ""},
            rest_supplier_price$read$: {code$: 96, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_supplier_price], sites$: [], handler$: __IS_DEV__ ? rest_supplier_price$read_handler$ : ""},
            rest_supplier_prices$read$: {code$: 97, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_supplier_prices], sites$: [], handler$: __IS_DEV__ ? rest_supplier_prices$read_handler$ : ""},
            rest_supplier_return$read$: {code$: 98, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_supplier_return], sites$: [], handler$: __IS_DEV__ ? rest_supplier_return$read_handler$ : ""},
            rest_surplus$read$: {code$: 99, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_surplus], sites$: [], handler$: __IS_DEV__ ? rest_surplus$read_handler$ : ""},
            rest_till$read$: {code$: 100, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_till], sites$: [], handler$: __IS_DEV__ ? rest_till$read_handler$ : ""},
            rest_timesheet$read$: {code$: 101, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_timesheet], sites$: [], handler$: __IS_DEV__ ? rest_timesheet$read_handler$ : ""},
            rest_transaction_template$read$: {code$: 102, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_transaction_template], sites$: [], handler$: __IS_DEV__ ? rest_transaction_template$read_handler$ : ""},
            rest_transfer$read$: {code$: 103, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_transfer], sites$: [], handler$: __IS_DEV__ ? rest_transfer$read_handler$ : ""},
            rest_unit$read$: {code$: 104, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_unit], sites$: [], handler$: __IS_DEV__ ? rest_unit$read_handler$ : ""},
            rest_uom$read$: {code$: 105, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_uom], sites$: [], handler$: __IS_DEV__ ? rest_uom$read_handler$ : ""},
            rest_user$read$: {code$: 106, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_user], sites$: [], handler$: __IS_DEV__ ? rest_user$read_handler$ : ""},
            rest_venue$read$: {code$: 107, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_venue], sites$: [], handler$: __IS_DEV__ ? rest_venue$read_handler$ : ""},
            rest_warehouse$read$: {code$: 108, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_warehouse], sites$: [], handler$: __IS_DEV__ ? rest_warehouse$read_handler$ : ""},
            rest_work_hours$read$: {code$: 109, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_work_hours], sites$: [], handler$: __IS_DEV__ ? rest_work_hours$read_handler$ : ""},
            rest_work_schedule$read$: {code$: 110, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_work_schedule], sites$: [], handler$: __IS_DEV__ ? rest_work_schedule$read_handler$ : ""},
            rest_write_off$read$: {code$: 111, trigger_type$: sys_trigger_type.rls_select_permissive$, event_source$: [rest_write_off], sites$: [], handler$: __IS_DEV__ ? rest_write_off$read_handler$ : ""},
        } as const satisfies SpecValues<Trigger>),
    } as const satisfies MdModelClassSpec<Trigger>
}

export type Rest_setup = typeof rest_setup
export class rest_setup extends md_memory_object {
    declare action$: string
    declare loaded$: number
    declare allowed$: boolean
    declare stage$: string
    static spec_$: MdModelClassSpec<Rest_setup> = {
        staticFieldValues$: () => ({code$: 437, sites$: [app_site.app$], description$: "Demo data"} as const satisfies SpecStaticValues<Rest_setup>),
        instanceFields$: () => ({
            action$: {role: attr_scalar, type: sys_string32, code$: 10, description$: "Action"},
            loaded$: {role: attr_scalar, type: sys_number, code$: 4, description$: "Loaded"},
            allowed$: {role: attr_scalar, type: sys_bool, code$: 6, description$: "Allowed"},
            stage$: {role: attr_scalar, type: sys_string100, code$: 8, description$: "Stage"},
        } as const satisfies SpecFields<Rest_setup>),
    } as const satisfies MdModelClassSpec<Rest_setup>
}

export type Rest_report_document = typeof rest_report_document
export class rest_report_document extends md_ref_union {
    declare static types$: (typeof rest_transfer | typeof rest_banquet | typeof rest_menu | typeof rest_cash_plan | typeof rest_profit_plan | typeof rest_supplier_prices | typeof rest_hiring | typeof rest_inspection | typeof rest_timesheet | typeof rest_recipe | typeof rest_dismissal | typeof rest_expense_report | typeof rest_output | typeof rest_preparation | typeof rest_disassembly | typeof rest_opening | typeof rest_customer_return | typeof rest_supplier_return | typeof rest_cash_out | typeof rest_offset | typeof rest_inventory | typeof rest_shift | typeof rest_dividends | typeof rest_payroll | typeof rest_surplus | typeof rest_cash_in | typeof rest_receipt | typeof rest_service_receipt | typeof rest_sale | typeof rest_write_off)
    static spec_$: MdModelClassSpec<Rest_report_document> = {
        staticFieldValues$: () => ({code$: 514, sites$: [app_site.app$], description$: "Report document"} as const satisfies SpecStaticValues<Rest_report_document>),
        types$: () => ([rest_transfer, rest_banquet, rest_menu, rest_cash_plan, rest_profit_plan, rest_supplier_prices, rest_hiring, rest_inspection, rest_timesheet, rest_recipe, rest_dismissal, rest_expense_report, rest_output, rest_preparation, rest_disassembly, rest_opening, rest_customer_return, rest_supplier_return, rest_cash_out, rest_offset, rest_inventory, rest_shift, rest_dividends, rest_payroll, rest_surplus, rest_cash_in, rest_receipt, rest_service_receipt, rest_sale, rest_write_off] as const satisfies SpecTypes<Rest_report_document>),
    } as const satisfies MdModelClassSpec<Rest_report_document>
}

export type Rest_report_variant = typeof rest_report_variant
export class rest_report_variant extends md_enum {
    declare description$: string
    declare static readonly profit$: rest_report_variant
    declare static readonly employees$: rest_report_variant
    declare static readonly payments$: rest_report_variant
    declare static readonly cash$: rest_report_variant
    declare static readonly advances$: rest_report_variant
    declare static readonly customer$: rest_report_variant
    declare static readonly supplier$: rest_report_variant
    declare static readonly founder$: rest_report_variant
    declare static readonly payable$: rest_report_variant
    declare static readonly months$: rest_report_variant
    declare static readonly payroll$: rest_report_variant
    declare static readonly slip$: rest_report_variant
    declare static readonly staff$: rest_report_variant
    declare static readonly recipe$: rest_report_variant
    declare static readonly origins$: rest_report_variant
    declare static readonly uses$: rest_report_variant
    declare static readonly cost_trace$: rest_report_variant
    static spec_$: MdModelClassSpec<Rest_report_variant> = {
        staticFieldValues$: () => ({code$: 515, sites$: [app_site.app$], description$: "Report variant", route_path$: "-"} as const satisfies SpecStaticValues<Rest_report_variant>),
        instanceFields$: () => ({description$: {role: attr_standard, type: sys_string100}} as const satisfies SpecFields<Rest_report_variant>),
        values$: () => ({
            profit$: {ref$: 1, description$: "Sales and gross profit"},
            employees$: {ref$: 2, description$: "Employee sales"},
            payments$: {ref$: 3, description$: "Payment methods"},
            cash$: {ref$: 4, description$: "Direct cash flow"},
            advances$: {ref$: 5, description$: "Employee advances"},
            customer$: {ref$: 6, description$: "Customer settlements"},
            supplier$: {ref$: 7, description$: "Supplier settlements"},
            founder$: {ref$: 8, description$: "Founder settlements"},
            payable$: {ref$: 9, description$: "Payable at date"},
            months$: {ref$: 10, description$: "Payable by accrual period"},
            payroll$: {ref$: 11, description$: "Payroll"},
            slip$: {ref$: 12, description$: "Payslip"},
            staff$: {ref$: 13, description$: "Employee settlements"},
            recipe$: {ref$: 14, description$: "Recipe cost comparison"},
            origins$: {ref$: 15, description$: "Series origins"},
            uses$: {ref$: 16, description$: "Series usage"},
            cost_trace$: {ref$: 17, description$: "Item cost trace"},
        } as const satisfies SpecValues<Rest_report_variant>),
    } as const satisfies MdModelClassSpec<Rest_report_variant>
}

export type Rest_report_request = typeof rest_report_request
export class rest_report_request extends md_memory_object {
    declare enterprise$: Ref<rest_enterprise>
    declare since$: Date
    declare until$: Date
    declare variant$: Ref<rest_report_variant>
    declare person$: Ref<rest_person>
    declare series$: Ref<rest_series>
    declare sku$: Ref<rest_sku>
    declare warehouse$: Ref<rest_warehouse>
    static spec_$: MdModelClassSpec<Rest_report_request> = {
        staticFieldValues$: () => ({code$: 516, sites$: [app_site.app$], description$: "Report request"} as const satisfies SpecStaticValues<Rest_report_request>),
        instanceFields$: () => ({
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 1, description$: "Enterprise"},
            since$: {role: attr_scalar, type: sys_timestamp, code$: 2, description$: "Since"},
            until$: {role: attr_scalar, type: sys_timestamp, code$: 3, description$: "Until"},
            variant$: {role: attr_ref, type: rest_report_variant, code$: 4, description$: "Variant"},
            person$: {role: attr_ref, type: rest_person, code$: 5, description$: "Person"},
            series$: {role: attr_ref, type: rest_series, code$: 6, description$: "Series"},
            sku$: {role: attr_ref, type: rest_sku, code$: 7, description$: "Sku"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 8, description$: "Warehouse"},
        } as const satisfies SpecFields<Rest_report_request>),
    } as const satisfies MdModelClassSpec<Rest_report_request>
}

export type Rest_report_node = typeof rest_report_node
export class rest_report_node extends md_memory_object {
    declare depth$: number
    declare caption$: string
    declare enterprise$: Ref<rest_enterprise>
    declare department$: Ref<rest_department>
    declare sku$: Ref<rest_sku>
    declare source$: string
    declare revenue$: number
    declare cost$: number
    declare profit$: number
    declare sold$: number
    declare produced$: number
    declare loss$: number
    declare person$: Ref<rest_person>
    declare partner$: Ref<rest_partner>
    declare basis$: RU<typeof rest_partner_settlement_basis>
    declare item$: RU<typeof rest_settlement_item>
    declare currency$: Ref<rest_currency>
    declare location$: RU<typeof rest_cash_location_ref>
    declare month$: Date
    declare accrual$: Ref<rest_accrual_type>
    declare opening$: number
    declare inflow$: number
    declare outflow$: number
    declare closing$: number
    declare series$: Ref<rest_series>
    declare document$: RU<typeof rest_report_document>
    declare line$: number
    declare warehouse$: Ref<rest_warehouse>
    declare recipe$: Ref<rest_recipe>
    declare ingredient$: Ref<rest_sku>
    declare hours$: number
    declare units$: Ref<rest_uom>
    declare stock_estimate$: number
    declare path_key$: string
    declare required$: number
    declare costed$: number
    declare sale_document$: RU<typeof rest_report_document>
    declare linked_costed$: number
    declare linked_cost$: number
    declare linked_required$: number
    declare linked_revenue$: number
    declare open_qty$: number
    declare cross_period_costed$: number
    declare other_dept_costed$: number
    declare unallocated_cost$: number
    declare shared_costed$: number
    declare shared_open_qty$: number
    static spec_$: MdModelClassSpec<Rest_report_node> = {
        staticFieldValues$: () => ({code$: 517, sites$: [app_site.app$], description$: "Report node"} as const satisfies SpecStaticValues<Rest_report_node>),
        instanceFields$: () => ({
            depth$: {role: attr_scalar, type: sys_integer, code$: 1, description$: "Depth"},
            caption$: {role: attr_scalar, type: sys_string, code$: 2, description$: "Caption"},
            enterprise$: {role: attr_ref, type: rest_enterprise, code$: 3, description$: "Enterprise"},
            department$: {role: attr_ref, type: rest_department, code$: 4, description$: "Department"},
            sku$: {role: attr_ref, type: rest_sku, code$: 5, description$: "Sku"},
            source$: {role: attr_scalar, type: sys_string, code$: 6, description$: "Source"},
            revenue$: {role: attr_scalar, type: rest_amount, code$: 7, description$: "Revenue"},
            cost$: {role: attr_scalar, type: rest_amount, code$: 8, description$: "Cost"},
            profit$: {role: attr_scalar, type: rest_amount, code$: 9, description$: "Profit"},
            sold$: {role: attr_scalar, type: rest_decimal_6, code$: 10, description$: "Sold"},
            produced$: {role: attr_scalar, type: rest_decimal_6, code$: 11, description$: "Produced"},
            loss$: {role: attr_scalar, type: rest_decimal_6, code$: 12, description$: "Loss"},
            person$: {role: attr_ref, type: rest_person, code$: 13, description$: "Person"},
            partner$: {role: attr_ref, type: rest_partner, code$: 14, description$: "Partner"},
            basis$: {role: attr_ref_union, type: rest_partner_settlement_basis, code$: 15, description$: "Basis"},
            item$: {role: attr_ref_union, type: rest_settlement_item, code$: 16, description$: "Item"},
            currency$: {role: attr_ref, type: rest_currency, code$: 17, description$: "Currency"},
            location$: {role: attr_ref_union, type: rest_cash_location_ref, code$: 18, description$: "Location"},
            month$: {role: attr_scalar, type: sys_timestamp, code$: 19, description$: "Month"},
            accrual$: {role: attr_ref, type: rest_accrual_type, code$: 20, description$: "Accrual"},
            opening$: {role: attr_scalar, type: rest_amount, code$: 21, description$: "Opening"},
            inflow$: {role: attr_scalar, type: rest_amount, code$: 22, description$: "Inflow"},
            outflow$: {role: attr_scalar, type: rest_amount, code$: 23, description$: "Outflow"},
            closing$: {role: attr_scalar, type: rest_amount, code$: 24, description$: "Closing"},
            series$: {role: attr_ref, type: rest_series, code$: 25, description$: "Series"},
            document$: {role: attr_ref_union, type: rest_report_document, code$: 26, description$: "Document"},
            line$: {role: attr_scalar, type: sys_integer, code$: 27, description$: "Line"},
            warehouse$: {role: attr_ref, type: rest_warehouse, code$: 28, description$: "Warehouse"},
            recipe$: {role: attr_ref, type: rest_recipe, code$: 29, description$: "Recipe"},
            ingredient$: {role: attr_ref, type: rest_sku, code$: 30, description$: "Ingredient"},
            hours$: {role: attr_scalar, type: rest_decimal_6, code$: 31, description$: "Hours"},
            units$: {role: attr_ref, type: rest_uom, code$: 32, description$: "Units"},
            stock_estimate$: {role: attr_scalar, type: rest_decimal_6, code$: 34, description$: "Shared stock estimate"},
            path_key$: {role: attr_scalar, type: sys_string, code$: 33, description$: "Path key"},
            required$: {role: attr_scalar, type: rest_decimal_6, code$: 35, description$: "Sold units to cost"},
            costed$: {role: attr_scalar, type: rest_decimal_6, code$: 36, description$: "Costed units"},
            sale_document$: {role: attr_ref_union, type: rest_report_document, code$: 37, description$: "Sale or shift"},
            linked_costed$: {role: attr_scalar, type: rest_decimal_6, code$: 38, description$: "Linked costed units"},
            linked_cost$: {role: attr_scalar, type: rest_amount, code$: 39, description$: "Linked cost"},
            linked_required$: {role: attr_scalar, type: rest_decimal_6, code$: 40, description$: "Linked required units"},
            linked_revenue$: {role: attr_scalar, type: rest_amount, code$: 41, description$: "Linked net sales"},
            open_qty$: {role: attr_scalar, type: rest_decimal_6, code$: 42, description$: "Open units to cost"},
            cross_period_costed$: {role: attr_scalar, type: rest_decimal_6, code$: 43, description$: "Costed outside period"},
            other_dept_costed$: {role: attr_scalar, type: rest_decimal_6, code$: 44, description$: "Costed in other department"},
            unallocated_cost$: {role: attr_scalar, type: rest_amount, code$: 45, description$: "Unallocated shift cost"},
            shared_costed$: {role: attr_scalar, type: rest_decimal_6, code$: 46, description$: "Shared shift costed units"},
            shared_open_qty$: {role: attr_scalar, type: rest_decimal_6, code$: 47, description$: "Shared shift open units"},
        } as const satisfies SpecFields<Rest_report_node>),
    } as const satisfies MdModelClassSpec<Rest_report_node>
}

export type Rest_report_result = typeof rest_report_result
export class rest_report_result extends md_memory_object {
    declare nodes$: attr_tree_wrapper<rest_report_node>
    static spec_$: MdModelClassSpec<Rest_report_result> = {
        staticFieldValues$: () => ({code$: 518, sites$: [app_site.app$], description$: "Report result"} as const satisfies SpecStaticValues<Rest_report_result>),
        instanceFields$: () => ({
            nodes$: {role: attr_tree, type: rest_report_node, code$: 1, description$: "Nodes"},
        } as const satisfies SpecFields<Rest_report_result>),
    } as const satisfies MdModelClassSpec<Rest_report_result>
}

export type Rest_lookup = typeof rest_lookup
export class rest_lookup extends md_memory_object {
    declare request$: string
    declare answer$: string
    static spec_$: MdModelClassSpec<Rest_lookup> = {
        staticFieldValues$: () => ({code$: 481, sites$: [app_site.app$], description$: "Posting data"} as const satisfies SpecStaticValues<Rest_lookup>),
        instanceFields$: () => ({
            request$: {role: attr_scalar, type: sys_string, code$: 1, description$: "Request"},
            answer$: {role: attr_scalar, type: sys_string, code$: 2, description$: "Answer"},
        } as const satisfies SpecFields<Rest_lookup>),
    } as const satisfies MdModelClassSpec<Rest_lookup>
}

export type Cmd_document_movements = typeof cmd_document_movements
export class cmd_document_movements extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_transfer | typeof rest_banquet | typeof rest_menu | typeof rest_cash_plan | typeof rest_profit_plan | typeof rest_supplier_prices | typeof rest_hiring | typeof rest_inspection | typeof rest_timesheet | typeof rest_recipe | typeof rest_dismissal | typeof rest_expense_report | typeof rest_output | typeof rest_preparation | typeof rest_disassembly | typeof rest_opening | typeof rest_customer_return | typeof rest_supplier_return | typeof rest_cash_out | typeof rest_offset | typeof rest_inventory | typeof rest_shift | typeof rest_dividends | typeof rest_payroll | typeof rest_surplus | typeof rest_cash_in | typeof rest_receipt | typeof rest_service_receipt | typeof rest_sale | typeof rest_write_off>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_document_movements> = {
        staticFieldValues$: () => ({group$: sys_command_group.reports$, sites$: [app_site.app$], parameter_types$: [rest_transfer, rest_banquet, rest_menu, rest_cash_plan, rest_profit_plan, rest_supplier_prices, rest_hiring, rest_inspection, rest_timesheet, rest_recipe, rest_dismissal, rest_expense_report, rest_output, rest_preparation, rest_disassembly, rest_opening, rest_customer_return, rest_supplier_return, rest_cash_out, rest_offset, rest_inventory, rest_shift, rest_dividends, rest_payroll, rest_surplus, rest_cash_in, rest_receipt, rest_service_receipt, rest_sale, rest_write_off], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, code$: 541, description$: "Document movements"} as const satisfies SpecStaticValues<Cmd_document_movements>),
    } as const satisfies MdModelClassSpec<Cmd_document_movements>
    static execute$: CommandHandler$<typeof cmd_document_movements> = async (ref,ctx)=>(await loadCommands()).openMovementReport(ref,ctx.form$)
}

export type Cmd_posted_cost = typeof cmd_posted_cost
export class cmd_posted_cost extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_transfer | typeof rest_output | typeof rest_preparation | typeof rest_disassembly | typeof rest_opening | typeof rest_customer_return | typeof rest_supplier_return | typeof rest_inventory | typeof rest_shift | typeof rest_surplus | typeof rest_receipt | typeof rest_sale | typeof rest_write_off>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_posted_cost> = {
        staticFieldValues$: () => ({group$: sys_command_group.reports$, sites$: [app_site.app$], parameter_types$: [rest_transfer, rest_output, rest_preparation, rest_disassembly, rest_opening, rest_customer_return, rest_supplier_return, rest_inventory, rest_shift, rest_surplus, rest_receipt, rest_sale, rest_write_off], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, code$: 599, description$: "Posted cost"} as const satisfies SpecStaticValues<Cmd_posted_cost>),
    } as const satisfies MdModelClassSpec<Cmd_posted_cost>
    static execute$: CommandHandler$<typeof cmd_posted_cost> = async (ref,ctx)=>(await basisCommands()).openCostReport(ref,ctx.form$)
}

export type Cmd_series_path = typeof cmd_series_path
export class cmd_series_path extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_series>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_series_path> = {
        staticFieldValues$: () => ({group$: sys_command_group.reports$, sites$: [app_site.app$], parameter_types$: [rest_series], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, code$: 542, description$: "Series trace"} as const satisfies SpecStaticValues<Cmd_series_path>),
    } as const satisfies MdModelClassSpec<Cmd_series_path>
    static execute$: CommandHandler$<typeof cmd_series_path> = async (ref,ctx)=>(await loadCommands()).openSeriesPath(ref,ctx.form$)
}

export type Cmd_transfer_from_receipt = typeof cmd_transfer_from_receipt
export class cmd_transfer_from_receipt extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_receipt>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_transfer_from_receipt> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_receipt], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_transfer, code$: 482, description$: "Transfer"} as const satisfies SpecStaticValues<Cmd_transfer_from_receipt>),
    } as const satisfies MdModelClassSpec<Cmd_transfer_from_receipt>
    static execute$: CommandHandler$<typeof cmd_transfer_from_receipt> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_transfer,ctx.form$)
}

export type Cmd_supplier_return_from_receipt = typeof cmd_supplier_return_from_receipt
export class cmd_supplier_return_from_receipt extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_receipt>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_supplier_return_from_receipt> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_receipt], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_supplier_return, code$: 483, description$: "Supplier return"} as const satisfies SpecStaticValues<Cmd_supplier_return_from_receipt>),
    } as const satisfies MdModelClassSpec<Cmd_supplier_return_from_receipt>
    static execute$: CommandHandler$<typeof cmd_supplier_return_from_receipt> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_supplier_return,ctx.form$)
}

export type Cmd_write_off_from_receipt = typeof cmd_write_off_from_receipt
export class cmd_write_off_from_receipt extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_receipt>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_write_off_from_receipt> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_receipt], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_write_off, code$: 484, description$: "Write off"} as const satisfies SpecStaticValues<Cmd_write_off_from_receipt>),
    } as const satisfies MdModelClassSpec<Cmd_write_off_from_receipt>
    static execute$: CommandHandler$<typeof cmd_write_off_from_receipt> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_write_off,ctx.form$)
}

export type Cmd_cash_out_from_receipt = typeof cmd_cash_out_from_receipt
export class cmd_cash_out_from_receipt extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_receipt>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_cash_out_from_receipt> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_receipt], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_cash_out, code$: 485, description$: "Cash out"} as const satisfies SpecStaticValues<Cmd_cash_out_from_receipt>),
    } as const satisfies MdModelClassSpec<Cmd_cash_out_from_receipt>
    static execute$: CommandHandler$<typeof cmd_cash_out_from_receipt> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_cash_out,ctx.form$)
}

export type Cmd_cash_out_from_service_receipt = typeof cmd_cash_out_from_service_receipt
export class cmd_cash_out_from_service_receipt extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_service_receipt>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_cash_out_from_service_receipt> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_service_receipt], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_cash_out, code$: 486, description$: "Cash out"} as const satisfies SpecStaticValues<Cmd_cash_out_from_service_receipt>),
    } as const satisfies MdModelClassSpec<Cmd_cash_out_from_service_receipt>
    static execute$: CommandHandler$<typeof cmd_cash_out_from_service_receipt> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_cash_out,ctx.form$)
}

export type Cmd_output_from_sale = typeof cmd_output_from_sale
export class cmd_output_from_sale extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_sale>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_output_from_sale> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_sale], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_output, code$: 487, description$: "Output"} as const satisfies SpecStaticValues<Cmd_output_from_sale>),
    } as const satisfies MdModelClassSpec<Cmd_output_from_sale>
    static execute$: CommandHandler$<typeof cmd_output_from_sale> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_output,ctx.form$)
}

export type Cmd_cash_in_from_sale = typeof cmd_cash_in_from_sale
export class cmd_cash_in_from_sale extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_sale>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_cash_in_from_sale> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_sale], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_cash_in, code$: 488, description$: "Cash in"} as const satisfies SpecStaticValues<Cmd_cash_in_from_sale>),
    } as const satisfies MdModelClassSpec<Cmd_cash_in_from_sale>
    static execute$: CommandHandler$<typeof cmd_cash_in_from_sale> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_cash_in,ctx.form$)
}

export type Cmd_surplus_from_inventory = typeof cmd_surplus_from_inventory
export class cmd_surplus_from_inventory extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_inventory>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_surplus_from_inventory> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_inventory], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_surplus, code$: 489, description$: "Surplus"} as const satisfies SpecStaticValues<Cmd_surplus_from_inventory>),
    } as const satisfies MdModelClassSpec<Cmd_surplus_from_inventory>
    static execute$: CommandHandler$<typeof cmd_surplus_from_inventory> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_surplus,ctx.form$)
}

export type Cmd_write_off_from_inventory = typeof cmd_write_off_from_inventory
export class cmd_write_off_from_inventory extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_inventory>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_write_off_from_inventory> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_inventory], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_write_off, code$: 490, description$: "Write off"} as const satisfies SpecStaticValues<Cmd_write_off_from_inventory>),
    } as const satisfies MdModelClassSpec<Cmd_write_off_from_inventory>
    static execute$: CommandHandler$<typeof cmd_write_off_from_inventory> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_write_off,ctx.form$)
}

export type Cmd_sale_from_banquet = typeof cmd_sale_from_banquet
export class cmd_sale_from_banquet extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_banquet>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_sale_from_banquet> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_banquet], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_sale, code$: 491, description$: "Sale"} as const satisfies SpecStaticValues<Cmd_sale_from_banquet>),
    } as const satisfies MdModelClassSpec<Cmd_sale_from_banquet>
    static execute$: CommandHandler$<typeof cmd_sale_from_banquet> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_sale,ctx.form$)
}

export type Cmd_write_off_from_banquet = typeof cmd_write_off_from_banquet
export class cmd_write_off_from_banquet extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_banquet>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_write_off_from_banquet> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_banquet], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_write_off, code$: 492, description$: "Write off"} as const satisfies SpecStaticValues<Cmd_write_off_from_banquet>),
    } as const satisfies MdModelClassSpec<Cmd_write_off_from_banquet>
    static execute$: CommandHandler$<typeof cmd_write_off_from_banquet> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_write_off,ctx.form$)
}

export type Cmd_payroll_from_banquet = typeof cmd_payroll_from_banquet
export class cmd_payroll_from_banquet extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_banquet>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_payroll_from_banquet> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_banquet], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_payroll, code$: 493, description$: "Payroll"} as const satisfies SpecStaticValues<Cmd_payroll_from_banquet>),
    } as const satisfies MdModelClassSpec<Cmd_payroll_from_banquet>
    static execute$: CommandHandler$<typeof cmd_payroll_from_banquet> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_payroll,ctx.form$)
}

export type Cmd_cash_out_from_payroll = typeof cmd_cash_out_from_payroll
export class cmd_cash_out_from_payroll extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_payroll>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_cash_out_from_payroll> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_payroll], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_cash_out, code$: 494, description$: "Cash out"} as const satisfies SpecStaticValues<Cmd_cash_out_from_payroll>),
    } as const satisfies MdModelClassSpec<Cmd_cash_out_from_payroll>
    static execute$: CommandHandler$<typeof cmd_cash_out_from_payroll> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_cash_out,ctx.form$)
}

export type Cmd_cash_in_from_transaction_template = typeof cmd_cash_in_from_transaction_template
export class cmd_cash_in_from_transaction_template extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_transaction_template>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_cash_in_from_transaction_template> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_transaction_template], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_cash_in, code$: 495, description$: "Cash in"} as const satisfies SpecStaticValues<Cmd_cash_in_from_transaction_template>),
    } as const satisfies MdModelClassSpec<Cmd_cash_in_from_transaction_template>
    static execute$: CommandHandler$<typeof cmd_cash_in_from_transaction_template> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_cash_in,ctx.form$)
}

export type Cmd_cash_out_from_transaction_template = typeof cmd_cash_out_from_transaction_template
export class cmd_cash_out_from_transaction_template extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_transaction_template>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_cash_out_from_transaction_template> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_transaction_template], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_cash_out, code$: 496, description$: "Cash out"} as const satisfies SpecStaticValues<Cmd_cash_out_from_transaction_template>),
    } as const satisfies MdModelClassSpec<Cmd_cash_out_from_transaction_template>
    static execute$: CommandHandler$<typeof cmd_cash_out_from_transaction_template> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_cash_out,ctx.form$)
}

export type Cmd_cash_out_from_cash_in = typeof cmd_cash_out_from_cash_in
export class cmd_cash_out_from_cash_in extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_cash_in>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_cash_out_from_cash_in> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_cash_in], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_cash_out, code$: 497, description$: "Cash out"} as const satisfies SpecStaticValues<Cmd_cash_out_from_cash_in>),
    } as const satisfies MdModelClassSpec<Cmd_cash_out_from_cash_in>
    static execute$: CommandHandler$<typeof cmd_cash_out_from_cash_in> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_cash_out,ctx.form$)
}

export type Cmd_cash_in_from_cash_out = typeof cmd_cash_in_from_cash_out
export class cmd_cash_in_from_cash_out extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_cash_out>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_cash_in_from_cash_out> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_cash_out], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_cash_in, code$: 498, description$: "Cash in"} as const satisfies SpecStaticValues<Cmd_cash_in_from_cash_out>),
    } as const satisfies MdModelClassSpec<Cmd_cash_in_from_cash_out>
    static execute$: CommandHandler$<typeof cmd_cash_in_from_cash_out> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_cash_in,ctx.form$)
}

export type Cmd_customer_return_from_sale = typeof cmd_customer_return_from_sale
export class cmd_customer_return_from_sale extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_sale>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_customer_return_from_sale> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_sale], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_customer_return, code$: 499, description$: "Customer return"} as const satisfies SpecStaticValues<Cmd_customer_return_from_sale>),
    } as const satisfies MdModelClassSpec<Cmd_customer_return_from_sale>
    static execute$: CommandHandler$<typeof cmd_customer_return_from_sale> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_customer_return,ctx.form$)
}

export type Cmd_cash_in_from_shift = typeof cmd_cash_in_from_shift
export class cmd_cash_in_from_shift extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_shift>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_cash_in_from_shift> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_shift], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_cash_in, code$: 500, description$: "Cash in"} as const satisfies SpecStaticValues<Cmd_cash_in_from_shift>),
    } as const satisfies MdModelClassSpec<Cmd_cash_in_from_shift>
    static execute$: CommandHandler$<typeof cmd_cash_in_from_shift> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_cash_in,ctx.form$)
}

export type Cmd_service_receipt_from_cash_out = typeof cmd_service_receipt_from_cash_out
export class cmd_service_receipt_from_cash_out extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_cash_out>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_service_receipt_from_cash_out> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_cash_out], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_service_receipt, code$: 501, description$: "Service receipt"} as const satisfies SpecStaticValues<Cmd_service_receipt_from_cash_out>),
    } as const satisfies MdModelClassSpec<Cmd_service_receipt_from_cash_out>
    static execute$: CommandHandler$<typeof cmd_service_receipt_from_cash_out> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_service_receipt,ctx.form$)
}

export type Cmd_recipe_from_output = typeof cmd_recipe_from_output
export class cmd_recipe_from_output extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_output>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_recipe_from_output> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_output], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_recipe, code$: 502, description$: "Recipe"} as const satisfies SpecStaticValues<Cmd_recipe_from_output>),
    } as const satisfies MdModelClassSpec<Cmd_recipe_from_output>
    static execute$: CommandHandler$<typeof cmd_recipe_from_output> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_recipe,ctx.form$)
}

export type Cmd_recipe_from_preparation = typeof cmd_recipe_from_preparation
export class cmd_recipe_from_preparation extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_preparation>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_recipe_from_preparation> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_preparation], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_recipe, code$: 503, description$: "Recipe"} as const satisfies SpecStaticValues<Cmd_recipe_from_preparation>),
    } as const satisfies MdModelClassSpec<Cmd_recipe_from_preparation>
    static execute$: CommandHandler$<typeof cmd_recipe_from_preparation> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_recipe,ctx.form$)
}

export type Cmd_output_from_shift = typeof cmd_output_from_shift
export class cmd_output_from_shift extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_shift>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_output_from_shift> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_shift], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_output, code$: 504, description$: "Output"} as const satisfies SpecStaticValues<Cmd_output_from_shift>),
    } as const satisfies MdModelClassSpec<Cmd_output_from_shift>
    static execute$: CommandHandler$<typeof cmd_output_from_shift> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_output,ctx.form$)
}

export type Cmd_payroll_from_timesheet = typeof cmd_payroll_from_timesheet
export class cmd_payroll_from_timesheet extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_timesheet>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_payroll_from_timesheet> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_timesheet], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_payroll, code$: 505, description$: "Payroll"} as const satisfies SpecStaticValues<Cmd_payroll_from_timesheet>),
    } as const satisfies MdModelClassSpec<Cmd_payroll_from_timesheet>
    static execute$: CommandHandler$<typeof cmd_payroll_from_timesheet> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_payroll,ctx.form$)
}

export type Cmd_cash_out_from_dividends = typeof cmd_cash_out_from_dividends
export class cmd_cash_out_from_dividends extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_dividends>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_cash_out_from_dividends> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_dividends], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_cash_out, code$: 506, description$: "Cash out"} as const satisfies SpecStaticValues<Cmd_cash_out_from_dividends>),
    } as const satisfies MdModelClassSpec<Cmd_cash_out_from_dividends>
    static execute$: CommandHandler$<typeof cmd_cash_out_from_dividends> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_cash_out,ctx.form$)
}

export type Cmd_cash_out_from_customer_return = typeof cmd_cash_out_from_customer_return
export class cmd_cash_out_from_customer_return extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_customer_return>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_cash_out_from_customer_return> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_customer_return], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_cash_out, code$: 507, description$: "Cash out"} as const satisfies SpecStaticValues<Cmd_cash_out_from_customer_return>),
    } as const satisfies MdModelClassSpec<Cmd_cash_out_from_customer_return>
    static execute$: CommandHandler$<typeof cmd_cash_out_from_customer_return> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_cash_out,ctx.form$)
}

export type Cmd_cash_in_from_supplier_return = typeof cmd_cash_in_from_supplier_return
export class cmd_cash_in_from_supplier_return extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_supplier_return>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_cash_in_from_supplier_return> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_supplier_return], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_cash_in, code$: 508, description$: "Cash in"} as const satisfies SpecStaticValues<Cmd_cash_in_from_supplier_return>),
    } as const satisfies MdModelClassSpec<Cmd_cash_in_from_supplier_return>
    static execute$: CommandHandler$<typeof cmd_cash_in_from_supplier_return> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_cash_in,ctx.form$)
}

export type Cmd_preparation_from_recipe = typeof cmd_preparation_from_recipe
export class cmd_preparation_from_recipe extends md_command {
    declare static readonly parameter_types$: attr_type_list_wrapper<typeof rest_recipe>
    declare static readonly parameter_usage_mode$: typeof sys_command_parameter_usage_mode.single_row$
    static spec_$: MdModelClassSpec<Cmd_preparation_from_recipe> = {
        staticFieldValues$: () => ({group$: sys_command_group.create_based_on$, sites$: [app_site.app$], parameter_types$: [rest_recipe], parameter_usage_mode$: sys_command_parameter_usage_mode.single_row$, creation_target$: rest_preparation, code$: 509, description$: "Preparation"} as const satisfies SpecStaticValues<Cmd_preparation_from_recipe>),
    } as const satisfies MdModelClassSpec<Cmd_preparation_from_recipe>
    static execute$: CommandHandler$<typeof cmd_preparation_from_recipe> = async (ref,ctx)=>(await basisCommands()).basedOn(ref,rest_preparation,ctx.form$)
}
/*MD>>*/

async function basisCommands(){
    const {commandTools}=await loadCommands()
    return commandTools({
        rest_cash_flow_item, rest_income_item, rest_expense_item, rest_sku_category, rest_settlement_item,
        rest_vat_rate, rest_accrual_type,
        rest_allocation,
        rest_banquet,
        rest_banquet_status,
        rest_cash_in,
        rest_cash_in_basis,
        rest_cash_location_ref,
        rest_cash_out,
        rest_cash_out_basis,
        rest_currency,
        rest_customer_return,
        rest_department,
        rest_disassembly,
        rest_dividends,
        rest_expense_operation,
        rest_income_operation,
        rest_incoming_settlement,
        rest_inventory,
        rest_lookup,
        rest_opening,
        rest_organization,
        rest_outgoing_settlement,
        rest_output,
        rest_partner,
        rest_payroll,
        rest_payroll_basis_type,
        rest_person,
        rest_position,
        rest_preparation,
        rest_receipt,
        rest_recipe,
        rest_sale,
        rest_sale_operation,
        rest_series,
        rest_service_receipt,
        rest_shift,
        rest_sku,
        rest_sku_type,
        rest_stock_document,
        rest_stock_section,
        rest_supplier_return,
        rest_surplus,
        rest_till,
        rest_timesheet,
        rest_transaction_template,
        rest_transfer,
        rest_uom,
        rest_write_off,
        trigger,
    })
}
