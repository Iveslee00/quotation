export type QuoteStatus = "Draft" | "Sent" | "Accepted" | "Rejected" | "Expired";

export type CompanyProfile = {
  id: string;
  name: string;
  contactName: string;
  taxId: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  bankInfo: string;
};

export type Customer = {
  id: string;
  company: string;
  contact: string;
  taxId?: string;
  email: string;
  phone: string;
  address: string;
};

export type QuoteItem = {
  id: string;
  section: string;
  name: string;
  description: string;
  quantity: number;
  unitPrice: number;
  discountRate: number;
};

export type Quote = {
  id: string;
  quoteNumber: string;
  title: string;
  status: QuoteStatus;
  issueDate: string;
  validUntil: string;
  customer: Customer;
  company: CompanyProfile;
  items: QuoteItem[];
  taxRate: number;
  notes: string;
  paymentTerms: string;
  timeline: string[];
  updatedAt: string;
};

export type QuoteTotals = {
  subtotal: number;
  discount: number;
  taxableSubtotal: number;
  tax: number;
  total: number;
};
