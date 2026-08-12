import type { Quote } from "@/types/quote";

export function createEmptyQuote(): Quote {
  return {
    id: "quote_draft",
    quoteNumber: "",
    title: "",
    status: "Draft",
    issueDate: "",
    validUntil: "",
    taxRate: 0,
    company: {
      id: "company_draft",
      name: "",
      contactName: "",
      taxId: "",
      email: "",
      phone: "",
      website: "",
      address: "",
      bankInfo: ""
    },
    customer: {
      id: "customer_draft",
      company: "",
      contact: "",
      taxId: "",
      email: "",
      phone: "",
      address: ""
    },
    items: [],
    notes: "",
    paymentTerms: "",
    timeline: [],
    updatedAt: ""
  };
}
