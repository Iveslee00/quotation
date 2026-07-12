import type { QuoteItem, QuoteTotals } from "@/types/quote";

export function getItemAmount(item: QuoteItem) {
  const gross = item.quantity * item.unitPrice;
  return Math.round(gross * (1 - item.discountRate));
}

export function calculateQuoteTotals(items: QuoteItem[], taxRate: number): QuoteTotals {
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const taxableSubtotal = items.reduce((sum, item) => sum + getItemAmount(item), 0);
  const discount = subtotal - taxableSubtotal;
  const tax = Math.round(taxableSubtotal * taxRate);

  return {
    subtotal,
    discount,
    taxableSubtotal,
    tax,
    total: taxableSubtotal + tax
  };
}

export function groupItemsBySection(items: QuoteItem[]) {
  return items.reduce<Record<string, QuoteItem[]>>((groups, item) => {
    groups[item.section] ||= [];
    groups[item.section].push(item);
    return groups;
  }, {});
}
