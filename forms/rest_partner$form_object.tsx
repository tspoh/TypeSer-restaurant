import {md_form, sys_include_in_interface} from "typeser";
import type {MdModelClassSpec, SpecStatic, SpecStaticValues} from "typeser/types";
import type {FForm} from "typeser/ui";
import {isEmptyRef$} from "typeser/ref";
import {formCommand$} from "typeser/commands";
import {sys_ui_f_group_command_bar, sys_ui_f_field_input, sys_ui_f_group_usual, sys_ui_f_button, sys_ui_f_group_page, sys_ui_f_field_check_box, sys_ui_f_group_pages} from "typeser/ui-items";
import {ui_enum_child_form_items_group, ui_enum_form_item_title_location, ui_enum_child_form_items_width} from "typeser/ui-enums";
import type {Sys_ui_form_parameters} from "src/platform/ui/model/ui-forms";
import {sys_ui_f_dynamic_view} from "src/platform/query/dynamic-view-ui";
import {records} from "../shared-ui/records";
import {rest_partner, app_site, rest_bank_account, rest_legal_profile, rest_partner_sku} from "../md";

// auto code here:
/*<<MD*/
export type Form = typeof rest_partner$form_object
export class rest_partner$form_object extends md_form {
    declare static readonly owner$: typeof rest_partner
    declare static readonly render_form_$: typeof FormJSX
    static spec_$: MdModelClassSpec<Form> = {
        static$: () => ({owner$: rest_partner, render_form_$: FormJSX} as const satisfies SpecStatic<Form>),
        staticFieldValues$: () => ({include_in_interface$: sys_include_in_interface.no$, sites$: [app_site.app$], main_object_form$: true, code$: 460, description$: "Partner"} as const satisfies SpecStaticValues<Form>),
    } as const satisfies MdModelClassSpec<Form>
}
/*MD>>*/

// custom code here:
export interface rest_partner$form_object extends rest_partner {
    parameters$: Sys_ui_form_parameters & {main$: rest_partner}
}

function FormJSX(f: FForm<Form>) {
    const {Form$, path_$:p, createMaterializedItems_$:items}=f
    const {HeadingFields$, DetailFields$}=items(sys_ui_f_group_usual)
    const {Commands$, BankAccountRelatedBar$, LegalProfileRelatedBar$, PartnerSkuRelatedBar$}=items(sys_ui_f_group_command_bar)
    const {Description$, Code$, Enterprise$, Currency$, Parent$, IdentityDocument$, TaxId$}=items(sys_ui_f_field_input)
    const {StatisticsCode$, RegistrationCode$, DefaultCatalog$, Role$, PaymentDays$, Phone$, Fax$}=items(sys_ui_f_field_input)
    const {Address$, Person$, LegalAddress$, Comment$}=items(sys_ui_f_field_input)
    const {Header1$, Header2$, Detail1$, Detail2$, Detail3$, Detail4$, Detail5$}=items(sys_ui_f_group_usual)
    const {Detail6$, Detail7$, Detail8$, Detail9$, Detail10$, Extra1$}=items(sys_ui_f_group_usual)
    const {BankAccountRelated$, LegalProfileRelated$, PartnerSkuRelated$}=items(sys_ui_f_dynamic_view)
    const {BankAccountRelatedOpen$, LegalProfileRelatedOpen$, PartnerSkuRelatedOpen$}=items(sys_ui_f_button)
    const {BankAccountRelatedPage$, LegalProfileRelatedPage$, PartnerSkuRelatedPage$, DetailsPage$, AdditionalPage$}=items(sys_ui_f_group_page)
    const {ByDocument$, Buyer$, Supplier$, EnterpriseRole$, EmployeeRole$, FounderRole$, LegalStatus$}=items(sys_ui_f_field_check_box)
    const {Pages$}=items(sys_ui_f_group_pages)
    const syncBankAccountRelated=()=>{
        BankAccountRelatedPage$.visible$=!isEmptyRef$(rest_partner.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(BankAccountRelatedPage$.visible$) BankAccountRelated$.data_path$=records(rest_bank_account,rest_bank_account.fields_$.owner$,rest_partner.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncBankAccountRelated()
    f.use$(p.ref$)(syncBankAccountRelated)
    const syncLegalProfileRelated=()=>{
        LegalProfileRelatedPage$.visible$=!isEmptyRef$(rest_partner.getRef$(f.parameters$.main$.ref$.ref_guid_$))
        if(LegalProfileRelatedPage$.visible$) LegalProfileRelated$.data_path$=records(rest_legal_profile,rest_legal_profile.fields_$.owner$,rest_partner.getRef$(f.parameters$.main$.ref$.ref_guid_$))
    }
    syncLegalProfileRelated()
    f.use$(p.ref$)(syncLegalProfileRelated)
    const syncPartnerSkuRelated=()=>{
        PartnerSkuRelatedPage$.visible$=!isEmptyRef$(f.default_catalog$)
        if(PartnerSkuRelatedPage$.visible$) PartnerSkuRelated$.data_path$=records(rest_partner_sku,rest_partner_sku.fields_$.owner$,f.default_catalog$)
    }
    syncPartnerSkuRelated()
    f.use$(p.default_catalog$)(syncPartnerSkuRelated)
    return <Form$ auto_fill_check$>
        <Commands$></Commands$>
        <HeadingFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
            <Header1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Description$ data_path$={p.description$} horizontal_stretch$ auto_max_width$={false}/>
                <Code$ data_path$={p.code$}/>
                <Enterprise$ data_path$={p.enterprise$} horizontal_stretch$ auto_max_width$={false}/>
            </Header1$>
            <Header2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                <Currency$ data_path$={p.currency$} horizontal_stretch$ auto_max_width$={false}/>
            </Header2$>
        </HeadingFields$>
        <Pages$ vertical_stretch$ horizontal_stretch$>
            <DetailsPage$ title$="Details" vertical_stretch$ horizontal_stretch$ >
            <DetailFields$ group$={ui_enum_child_form_items_group.vertical$} child_items_title_location$={ui_enum_form_item_title_location.left$} united$ horizontal_stretch$>
                <Detail1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Parent$ data_path$={p.parent$} horizontal_stretch$ auto_max_width$={false}/>
                    <ByDocument$ data_path$={p.by_document$}/>
                </Detail1$>
                <Detail2$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <IdentityDocument$ data_path$={p.identity_document$} horizontal_stretch$ auto_max_width$={false}/>
                    <TaxId$ data_path$={p.tax_id$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail2$>
                <Detail3$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <StatisticsCode$ data_path$={p.statistics_code$} horizontal_stretch$ auto_max_width$={false}/>
                    <RegistrationCode$ data_path$={p.registration_code$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail3$>
                <Detail4$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <DefaultCatalog$ data_path$={p.default_catalog$} horizontal_stretch$ auto_max_width$={false}/>
                    <Role$ data_path$={p.role$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail4$>
                <Detail5$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Buyer$ data_path$={p.buyer$}/>
                    <Supplier$ data_path$={p.supplier$}/>
                </Detail5$>
                <Detail6$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <EnterpriseRole$ data_path$={p.enterprise_role$}/>
                    <EmployeeRole$ data_path$={p.employee_role$}/>
                </Detail6$>
                <Detail7$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <FounderRole$ data_path$={p.founder_role$}/>
                    <PaymentDays$ data_path$={p.payment_days$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail7$>
                <Detail8$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Phone$ data_path$={p.phone$} horizontal_stretch$ auto_max_width$={false}/>
                    <Fax$ data_path$={p.fax$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail8$>
                <Detail9$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <Address$ data_path$={p.address$} horizontal_stretch$ auto_max_width$={false}/>
                    <Person$ data_path$={p.person$} horizontal_stretch$ auto_max_width$={false}/>
                </Detail9$>
                <Detail10$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_width$={ui_enum_child_form_items_width.equal$} horizontal_stretch$>
                    <LegalAddress$ data_path$={p.legal_address$} horizontal_stretch$ auto_max_width$={false}/>
                    <LegalStatus$ data_path$={p.legal_status$}/>
                </Detail10$>
            </DetailFields$>
            </DetailsPage$>
            <BankAccountRelatedPage$ title$="Bank accounts" vertical_stretch$ horizontal_stretch$ >

            <BankAccountRelated$ automatic_object_commands$={false} read_only$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$>
            <BankAccountRelatedBar$ command_source$={BankAccountRelated$} auto_fill$={false}><BankAccountRelatedOpen$ command$={formCommand$("Open", ()=>BankAccountRelated$.open_current_row_$())}/></BankAccountRelatedBar$>
            </BankAccountRelated$>
            </BankAccountRelatedPage$>
            <LegalProfileRelatedPage$ title$="Signatories" vertical_stretch$ horizontal_stretch$ >

            <LegalProfileRelated$ automatic_object_commands$={false} read_only$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$>
            <LegalProfileRelatedBar$ command_source$={LegalProfileRelated$} auto_fill$={false}><LegalProfileRelatedOpen$ command$={formCommand$("Open", ()=>LegalProfileRelated$.open_current_row_$())}/></LegalProfileRelatedBar$>
            </LegalProfileRelated$>
            </LegalProfileRelatedPage$>
            <PartnerSkuRelatedPage$ title$="Catalog" vertical_stretch$ horizontal_stretch$ >

            <PartnerSkuRelated$ automatic_object_commands$={false} read_only$ horizontal_stretch$ vertical_stretch$ use_alternation_row_color$>
            <PartnerSkuRelatedBar$ command_source$={PartnerSkuRelated$} auto_fill$={false}><PartnerSkuRelatedOpen$ command$={formCommand$("Open", ()=>PartnerSkuRelated$.open_current_row_$())}/></PartnerSkuRelatedBar$>
            </PartnerSkuRelated$>
            </PartnerSkuRelatedPage$>
            <AdditionalPage$ title$="Additional" vertical_stretch$ horizontal_stretch$ >
            <Extra1$ group$={ui_enum_child_form_items_group.horizontal_if_possible$} child_items_title_location$={ui_enum_form_item_title_location.left$} horizontal_stretch$>
            <Comment$ data_path$={p.comment$}/>
            </Extra1$>
            </AdditionalPage$>
        </Pages$>
    </Form$>
}
