import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils/currency";
import type { CompanyProfile, Customer, Quote } from "@/types/quote";
import { calculateQuoteTotals, getItemAmount, groupItemsBySection } from "../lib/calculate-quote";

type QuotePreviewProps = { quote: Quote };

export function QuotePreview({ quote }: QuotePreviewProps) {
  const totals = calculateQuoteTotals(quote.items, quote.taxRate);
  const groupedItems = groupItemsBySection(quote.items);

  return <div className="space-y-3"><div className="flex items-center justify-between"><Button variant="secondary" className="gap-2" onClick={() => globalThis.print()}><Download className="h-4 w-4" />下載／列印 PDF</Button><p className="text-xs text-slate-500">A4 直式</p></div><div className="quote-document-stage"><Card id="quote-document" className="overflow-hidden p-7">
    <header className="border-b-2 border-slate-900 pb-5 text-center"><p className="text-[28px] font-black tracking-[0.45em]">報價單</p>{quote.quoteNumber ? <p className="mt-2 text-xs tracking-[0.18em] text-slate-500">報價編號　{quote.quoteNumber}</p> : null}</header>

    <section className="grid gap-5 border-b border-slate-200 py-5 md:grid-cols-2"><PartyBlock title="委託方" party={quote.customer} companyName={quote.customer.company} representative={quote.customer.contact} /><PartyBlock title="承接方" party={quote.company} companyName={quote.company.name} representative={quote.company.contactName} /></section>

    <section className="grid grid-cols-3 gap-4 border-b border-slate-200 py-4 text-xs"><Meta label="報價日期" value={quote.issueDate} /><Meta label="有效期限" value={quote.validUntil} /><Meta label="專案名稱" value={quote.title} /></section>
    {quote.notes ? <section className="border-b border-slate-200 py-4"><h2 className="text-xs font-black text-slate-500">專案說明</h2><p className="mt-2 whitespace-pre-wrap text-xs leading-5 text-slate-700">{quote.notes}</p></section> : null}

    <section className="py-5"><div className="grid grid-cols-[34px_minmax(0,1fr)_56px_90px_100px] bg-slate-950 px-3 py-2 text-[11px] font-bold text-white"><span>#</span><span>項目／內容</span><span className="text-right">數量</span><span className="text-right">單價</span><span className="text-right">金額</span></div>{quote.items.length === 0 ? <p className="border-x border-b border-slate-200 px-3 py-5 text-center text-xs text-slate-400">尚未新增報價項目</p> : Object.entries(groupedItems).map(([section, items], sectionIndex) => <div key={section}><div className="border-x border-b border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-bold text-slate-700">{section}</div>{items.map((item, itemIndex) => <div key={item.id} className="grid grid-cols-[34px_minmax(0,1fr)_56px_90px_100px] border-x border-b border-slate-200 px-3 py-2 text-xs"><span className="text-slate-500">{sectionIndex + 1}.{itemIndex + 1}</span><div><p className="font-semibold">{item.name}</p>{item.description ? <p className="mt-1 text-[11px] text-slate-500">{item.description}</p> : null}</div><span className="text-right">{item.quantity}</span><span className="text-right">{formatCurrency(item.unitPrice)}</span><span className="text-right font-semibold">{formatCurrency(getItemAmount(item))}</span></div>)}</div>)}</section>

    <section className="ml-auto w-full max-w-xs space-y-2 border-b border-slate-200 pb-5 text-sm"><TotalRow label="小計" value={formatCurrency(totals.taxableSubtotal)} /><TotalRow label={`營業稅 (${Math.round(quote.taxRate * 100)}%)`} value={formatCurrency(totals.tax)} /><div className="flex items-center justify-between border-t border-slate-300 pt-3 text-lg font-black text-blue-600"><span>總計</span><span>{formatCurrency(totals.total)}</span></div></section>

    {quote.paymentTerms ? <section className="border-b border-slate-200 py-5"><h2 className="text-xs font-black text-slate-500">付款條件</h2><p className="mt-2 whitespace-pre-wrap text-xs leading-5 text-slate-700">{quote.paymentTerms}</p></section> : null}
    <section className="pt-5"><p className="mb-3 text-xs text-slate-500">雙方確認上述報價內容，簽署後視為正式合作依據。</p><div className="grid gap-4 md:grid-cols-2"><ConfirmationBlock title="委託方確認" company={quote.customer.company} representative={quote.customer.contact} /><ConfirmationBlock title="承接方確認" company={quote.company.name} representative={quote.company.contactName} /></div></section>
  </Card></div></div>;
}

function PartyBlock({ title, party, companyName, representative }: { title: string; party: Pick<Customer, "taxId" | "address" | "email" | "phone"> | CompanyProfile; companyName: string; representative: string }) { const lines = [companyName, representative, party.taxId ? `統一編號：${party.taxId}` : "", party.address, party.email, party.phone].filter(Boolean); return <div><h2 className="mb-2 text-xs font-black text-slate-500">{title}</h2>{lines.length ? lines.map((line) => <p key={line} className="text-xs leading-5 text-slate-700">{line}</p>) : <p className="text-xs text-slate-300">尚未填寫</p>}</div>; }
function Meta({ label, value }: { label: string; value: string }) { return <div><p className="font-black text-slate-500">{label}</p>{value ? <p className="mt-1 font-semibold text-slate-800">{value}</p> : null}</div>; }
function TotalRow({ label, value }: { label: string; value: string }) { return <div className="flex items-center justify-between text-slate-700"><span>{label}</span><span className="font-semibold">{value}</span></div>; }
function ConfirmationBlock({ title, company, representative }: { title: string; company: string; representative: string }) { return <div className="border border-slate-200 p-4"><h2 className="text-xs font-black text-slate-500">{title}</h2><p className="mt-2 text-sm font-semibold">{company || "公司／工作室名稱"}</p><p className="mt-1 text-xs text-slate-500">{representative || "代表人"}</p><div className="mt-10 border-b border-slate-800" /><p className="mt-2 text-xs text-slate-500">代表人簽名</p></div>; }
