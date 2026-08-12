import type { CompanyProfile, Customer } from "@/types/quote";

export function mapCompanyFormPatch(patch: Partial<Customer>): Partial<CompanyProfile> {
  return {
    ...(patch.company !== undefined ? { name: patch.company } : {}),
    ...(patch.contact !== undefined ? { contactName: patch.contact } : {}),
    ...(patch.taxId !== undefined ? { taxId: patch.taxId } : {}),
    ...(patch.address !== undefined ? { address: patch.address } : {}),
    ...(patch.email !== undefined ? { email: patch.email } : {}),
    ...(patch.phone !== undefined ? { phone: patch.phone } : {})
  };
}
