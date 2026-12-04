import type { Quote } from "@/types/quote";

export async function downloadQuote(quote: Quote) {
  const [{ pdf }, { QuotePdf, registerQuoteFonts }] = await Promise.all([
    import("@react-pdf/renderer"), import("../components/quote-pdf")
  ]);
  registerQuoteFonts();
  const blob = await pdf(QuotePdf({ quote })).toBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  const name = (quote.quoteNumber || quote.title || "報價單").replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_").slice(0, 100);
  link.download = `${name}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
