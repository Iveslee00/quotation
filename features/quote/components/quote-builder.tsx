import { Calendar, GripVertical, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils/currency";
import type { Customer, Quote, QuoteItem } from "@/types/quote";
import { getItemAmount } from "../lib/calculate-quote";

type QuoteBuilderProps = {
  quote: Quote;
  onChange: (quote: Quote) => void;
};

export function QuoteBuilder({ quote, onChange }: QuoteBuilderProps) {
  const updateQuote = (patch: Partial<Quote>) => onChange({ ...quote, ...patch });
  const updateCustomer = (patch: Partial<Customer>) =>
    onChange({ ...quote, customer: { ...quote.customer, ...patch } });
  const updateItem = (itemId: string, patch: Partial<QuoteItem>) =>
    onChange({
      ...quote,
      items: quote.items.map((item) => (item.id === itemId ? { ...item, ...patch } : item))
    });
  const removeItem = (itemId: string) =>
    onChange({ ...quote, items: quote.items.filter((item) => item.id !== itemId) });
  const addItem = () =>
    onChange({
      ...quote,
      items: [
        ...quote.items,
        {
          id: `item_${Date.now()}`,
          section: "其他項目",
          name: "",
          description: "",
          quantity: 1,
          unitPrice: 0,
          discountRate: 0
        }
      ]
    });

  return (
    <Card className="p-5">
      <div className="space-y-5">
        <TextField label="報價標題" placeholder="請輸入報價標題" value={quote.title} onChange={(value) => updateQuote({ title: value })} />

        <div className="grid gap-4 md:grid-cols-2">
          <TextField label="客戶公司" placeholder="請輸入客戶公司名稱" value={quote.customer.company} onChange={(value) => updateCustomer({ company: value })} />
          <TextField label="客戶聯絡資訊" placeholder="請輸入客戶聯絡人姓名或部門" value={quote.customer.contact} onChange={(value) => updateCustomer({ contact: value })} />
          <TextField label="客戶地址" placeholder="請輸入客戶地址" value={quote.customer.address} onChange={(value) => updateCustomer({ address: value })} />
          <TextField label="統一編號" placeholder="請輸入統一編號" value={quote.customer.taxId ?? ""} onChange={(value) => updateCustomer({ taxId: value })} />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <TextField label="報價編號" placeholder="例如：Q-2026-001" value={quote.quoteNumber} onChange={(value) => updateQuote({ quoteNumber: value })} />
          <DateField label="報價日期" value={quote.issueDate} onChange={(value) => updateQuote({ issueDate: value })} />
          <DateField label="有效期限" value={quote.validUntil} onChange={(value) => updateQuote({ validUntil: value })} />
        </div>

        <label className="block">
          <span className="text-sm font-semibold">專案說明 / 備註</span>
          <textarea
            className="mt-2 min-h-24 w-full resize-none rounded-xl border border-slate-200 p-3 text-sm leading-6 outline-none focus:border-blue-500"
            placeholder="請輸入專案說明或其他備註"
            value={quote.notes}
            onChange={(event) => updateQuote({ notes: event.target.value })}
          />
        </label>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold">報價項目</h2>
            <span className="text-xs text-slate-500">{quote.items.length} 個項目</span>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-200">
            <div className="grid grid-cols-[1fr_72px_110px_110px_36px] gap-3 border-b border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-500">
              <span>項目 / 描述</span>
              <span className="text-right">數量</span>
              <span className="text-right">單價</span>
              <span className="text-right">金額</span>
              <span />
            </div>
            {quote.items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-[1fr_72px_110px_110px_36px] items-center gap-3 border-b border-slate-100 px-3 py-3 last:border-b-0"
              >
                <div className="flex min-w-0 items-start gap-2">
                  <GripVertical className="mt-1 h-4 w-4 shrink-0 text-slate-300" />
                  <div className="min-w-0 flex-1">
                    <input
                      className="w-full rounded border border-transparent px-1 text-sm font-semibold outline-none focus:border-blue-300"
                      placeholder="項目名稱"
                      value={item.name}
                      onChange={(event) => updateItem(item.id, { name: event.target.value })}
                    />
                    <input
                      className="mt-1 w-full rounded border border-transparent px-1 text-xs text-slate-500 outline-none focus:border-blue-300"
                      placeholder="項目說明（選填）"
                      value={item.description}
                      onChange={(event) => updateItem(item.id, { description: event.target.value })}
                    />
                  </div>
                </div>
                <input
                  className="rounded border border-slate-200 px-2 py-1 text-right text-sm outline-none focus:border-blue-500"
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(event) => updateItem(item.id, { quantity: Number(event.target.value) || 1 })}
                />
                <input
                  className="rounded border border-slate-200 px-2 py-1 text-right text-sm outline-none focus:border-blue-500"
                  type="number"
                  min="0"
                  value={item.unitPrice}
                  onChange={(event) => updateItem(item.id, { unitPrice: Number(event.target.value) || 0 })}
                />
                <span className="text-right text-sm font-semibold">{formatCurrency(getItemAmount(item))}</span>
                <button
                  className="text-slate-400 hover:text-red-500"
                  aria-label="Delete item"
                  type="button"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <Button variant="secondary" className="h-9 gap-2" type="button" onClick={addItem}>
              <Plus className="h-4 w-4" />
              新增項目
            </Button>
          </div>
        </section>

        <label className="block">
          <span className="text-sm font-semibold">付款條件</span>
          <textarea
            className="mt-2 min-h-24 w-full resize-none rounded-xl border border-slate-200 p-3 text-sm leading-6 outline-none focus:border-blue-500"
            placeholder="例如：訂金 30%，驗收後支付尾款 70%"
            value={quote.paymentTerms}
            onChange={(event) => updateQuote({ paymentTerms: event.target.value })}
          />
        </label>
      </div>
    </Card>
  );
}

function TextField({
  label,
  placeholder,
  value,
  onChange
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold">{label}</span>
      <input
        className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-blue-500"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function DateField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold">{label}</span>
      <div className="mt-2 flex h-10 items-center rounded-lg border border-slate-200 px-3">
        <input
          className="min-w-0 flex-1 text-sm outline-none"
          placeholder="YYYY-MM-DD"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <Calendar className="h-4 w-4 text-slate-400" />
      </div>
    </label>
  );
}
