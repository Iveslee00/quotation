import { Download, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils/currency";
import type { Quote } from "@/types/quote";
import { calculateQuoteTotals, getItemAmount, groupItemsBySection } from "../lib/calculate-quote";

type QuotePreviewProps = {
  quote: Quote;
};

export function QuotePreview({ quote }: QuotePreviewProps) {
  const totals = calculateQuoteTotals(quote.items, quote.taxRate);
  const groupedItems = groupItemsBySection(quote.items);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <Button variant="secondary" className="gap-2" onClick={() => globalThis.print()}>
          <Download className="h-4 w-4" />
          Download PDF
        </Button>
        <div className="flex h-9 items-center gap-3 rounded-lg border border-slate-200 px-3 text-sm font-semibold text-slate-700">
          <Minus className="h-4 w-4" />
          100%
          <Plus className="h-4 w-4" />
        </div>
      </div>

      <Card id="quote-document" className="overflow-hidden p-6">
        <header className="border-b border-slate-300 pb-5">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-2xl font-black leading-none tracking-tight">WeSpark</p>
              <p className="text-2xl font-black leading-none tracking-tight">
                Studio<span className="text-blue-600">.</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-black tracking-[0.55em]">報價單</p>
              <p className="mt-2 text-xs text-slate-500">{quote.quoteNumber}</p>
            </div>
          </div>
        </header>

        <section className="grid gap-6 border-b border-slate-200 py-5 text-xs leading-5 md:grid-cols-2">
          <InfoBlock
            title="From"
            lines={[
              quote.company.name,
              quote.company.address,
              `統一編號：${quote.company.taxId}`,
              quote.company.email,
              quote.company.phone
            ]}
          />
          <InfoBlock
            title="To"
            lines={[
              quote.customer.company,
              quote.customer.contact,
              quote.customer.address,
              quote.customer.taxId ? `統一編號：${quote.customer.taxId}` : "",
              quote.customer.email,
              quote.customer.phone
            ]}
          />
        </section>

        <section className="grid grid-cols-3 gap-4 border-b border-slate-200 py-4 text-xs">
          <Meta label="Issue Date" value={quote.issueDate} />
          <Meta label="Valid Until" value={quote.validUntil} />
          <Meta label="Project" value={quote.title} />
        </section>

        <section className="py-5">
          <div className="grid grid-cols-[34px_1fr_56px_96px_104px] bg-slate-950 px-3 py-2 text-[11px] font-bold text-white">
            <span>#</span>
            <span>項目 / 內容</span>
            <span className="text-right">數量</span>
            <span className="text-right">單價</span>
            <span className="text-right">金額</span>
          </div>
          {Object.entries(groupedItems).map(([section, items], sectionIndex) => (
            <div key={section}>
              <div className="border-x border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-bold text-slate-700">
                {section}
              </div>
              {items.map((item, itemIndex) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[34px_1fr_56px_96px_104px] border-x border-b border-slate-200 px-3 py-2 text-xs"
                >
                  <span className="text-slate-500">{sectionIndex + 1}.{itemIndex + 1}</span>
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="mt-1 text-[11px] text-slate-500">{item.description}</p>
                  </div>
                  <span className="text-right">{item.quantity}</span>
                  <span className="text-right">{formatCurrency(item.unitPrice)}</span>
                  <span className="text-right font-semibold">{formatCurrency(getItemAmount(item))}</span>
                </div>
              ))}
            </div>
          ))}
        </section>

        <section className="ml-auto w-full max-w-xs space-y-2 border-b border-slate-200 pb-5 text-sm">
          <TotalRow label="小計" value={formatCurrency(totals.taxableSubtotal)} />
          <TotalRow label={`營業稅 (${Math.round(quote.taxRate * 100)}%)`} value={formatCurrency(totals.tax)} />
          <div className="flex items-center justify-between border-t border-slate-300 pt-3 text-lg font-black text-blue-600">
            <span>總計</span>
            <span>{formatCurrency(totals.total)}</span>
          </div>
        </section>

        <section className="grid gap-6 pt-5 text-xs leading-5 md:grid-cols-2">
          <div>
            <h3 className="font-black">付款條件 PAYMENT TERMS</h3>
            <p className="mt-2 text-slate-600">{quote.paymentTerms}</p>
            <p className="mt-3 text-slate-600">{quote.notes}</p>
          </div>
          <div>
            <h3 className="font-black">簽章</h3>
            <p className="mt-2 text-slate-600">{quote.company.contactName}</p>
            <div className="mt-8 h-px w-44 bg-slate-800" />
            <p className="mt-2 text-slate-500">代表人簽名</p>
          </div>
        </section>
      </Card>
    </div>
  );
}

function InfoBlock({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div>
      <h3 className="mb-2 text-[11px] font-black uppercase text-slate-500">{title}</h3>
      {lines.filter(Boolean).map((line) => (
        <p key={line} className="text-slate-700">
          {line}
        </p>
      ))}
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-black text-slate-500">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}

function TotalRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-slate-700">
      <span>{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
