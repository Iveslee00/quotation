import { Calendar, GripVertical, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils/currency";
import type { CompanyProfile, Customer, Quote, QuoteItem } from "@/types/quote";
import { mapCompanyFormPatch } from "../lib/company-form";
import { getItemAmount } from "../lib/calculate-quote";

type QuoteBuilderProps = {
  quote: Quote;
  onChange: (quote: Quote) => void;
};

export function QuoteBuilder({ quote, onChange }: QuoteBuilderProps) {
  const updateQuote = (patch: Partial<Quote>) => onChange({ ...quote, ...patch });
  const updateCustomer = (patch: Partial<Customer>) => onChange({ ...quote, customer: { ...quote.customer, ...patch } });
  const updateCompany = (patch: Partial<CompanyProfile>) => onChange({ ...quote, company: { ...quote.company, ...patch } });
  const updateItem = (itemId: string, patch: Partial<QuoteItem>) =>
    onChange({ ...quote, items: quote.items.map((item) => (item.id === itemId ? { ...item, ...patch } : item)) });
  const removeItem = (itemId: string) => onChange({ ...quote, items: quote.items.filter((item) => item.id !== itemId) });
  const addItem = () =>
    onChange({
      ...quote,
      items: [...quote.items, { id: `item_${Date.now()}`, section: "其他項目", name: "", description: "", quantity: 1, unitPrice: 0, discountRate: 0 }]
    });

  return (
    <Card className="p-5">
      <div className="space-y-6">
        <section className="space-y-4">
          <SectionTitle title="報價基本資料" description="填寫這份報價單的專案與日期資訊。" />
          <TextField label="專案名稱" placeholder="請輸入專案名稱" value={quote.title} onChange={(value) => updateQuote({ title: value })} />
          <div className="grid gap-4 md:grid-cols-3">
            <TextField label="報價編號" placeholder="例如：Q-2026-001" value={quote.quoteNumber} onChange={(value) => updateQuote({ quoteNumber: value })} />
            <DateField label="報價日期" value={quote.issueDate} onChange={(value) => updateQuote({ issueDate: value })} />
            <DateField label="有效期限" value={quote.validUntil} onChange={(value) => updateQuote({ validUntil: value })} />
          </div>
        </section>

        <section className="border-t border-slate-200 pt-6">
          <SectionTitle title="委託方資訊" description="客戶或委託單位資料。" />
          <PartyFields
            companyLabel="委託方公司"
            contactLabel="委託方聯絡人／部門"
            companyPlaceholder="請輸入委託方公司名稱"
            contactPlaceholder="請輸入委託方聯絡人姓名或部門"
            party={quote.customer}
            onChange={updateCustomer}
          />
        </section>

        <section className="border-t border-slate-200 pt-6">
          <SectionTitle title="承接方資訊" description="你或你的工作室／公司資料。" />
          <PartyFields
            companyLabel="承接方公司／工作室"
            contactLabel="承接方負責人"
            companyPlaceholder="請輸入承接方公司或工作室名稱"
            contactPlaceholder="請輸入承接方負責人姓名"
            party={{ company: quote.company.name, contact: quote.company.contactName, taxId: quote.company.taxId, address: quote.company.address, email: quote.company.email, phone: quote.company.phone }}
            onChange={(patch) => updateCompany(mapCompanyFormPatch(patch))}
          />
        </section>

        <section className="border-t border-slate-200 pt-6">
          <SectionTitle title="專案說明" description="說明工作範圍、交付內容或其他注意事項。" />
          <textarea className="mt-3 min-h-24 w-full resize-none rounded-xl border border-slate-200 p-3 text-sm leading-6 outline-none focus:border-blue-500" placeholder="請輸入專案說明或其他備註" value={quote.notes} onChange={(event) => updateQuote({ notes: event.target.value })} />
        </section>

        <section className="border-t border-slate-200 pt-6">
          <div className="mb-3 flex items-center justify-between">
            <SectionTitle title="報價項目" description="新增服務或產品項目，金額會自動計算。" />
            <span className="text-xs text-slate-500">{quote.items.length} 個項目</span>
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <div className="min-w-[620px]">
              <div className="grid grid-cols-[1fr_72px_110px_110px_36px] gap-3 border-b border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-500">
                <span>項目／內容</span><span className="text-right">數量</span><span className="text-right">單價</span><span className="text-right">金額</span><span />
              </div>
              {quote.items.map((item) => (
                <div key={item.id} className="grid grid-cols-[1fr_72px_110px_110px_36px] items-center gap-3 border-b border-slate-100 px-3 py-3 last:border-b-0">
                  <div className="flex min-w-0 items-start gap-2"><GripVertical className="mt-1 h-4 w-4 shrink-0 text-slate-300" /><div className="min-w-0 flex-1"><input className="w-full rounded border border-transparent px-1 text-sm font-semibold outline-none focus:border-blue-300" placeholder="項目名稱" value={item.name} onChange={(event) => updateItem(item.id, { name: event.target.value })} /><input className="mt-1 w-full rounded border border-transparent px-1 text-xs text-slate-500 outline-none focus:border-blue-300" placeholder="項目說明（選填）" value={item.description} onChange={(event) => updateItem(item.id, { description: event.target.value })} /></div></div>
                  <input className="rounded border border-slate-200 px-2 py-1 text-right text-sm outline-none focus:border-blue-500" type="number" min="1" value={item.quantity} onChange={(event) => updateItem(item.id, { quantity: Number(event.target.value) || 1 })} />
                  <input className="rounded border border-slate-200 px-2 py-1 text-right text-sm outline-none focus:border-blue-500" type="number" min="0" value={item.unitPrice} onChange={(event) => updateItem(item.id, { unitPrice: Number(event.target.value) || 0 })} />
                  <span className="text-right text-sm font-semibold">{formatCurrency(getItemAmount(item))}</span>
                  <button className="text-slate-400 hover:text-red-500" aria-label="刪除項目" type="button" onClick={() => removeItem(item.id)}><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          </div>
          <Button variant="secondary" className="mt-3 h-9 gap-2" type="button" onClick={addItem}><Plus className="h-4 w-4" />新增項目</Button>
        </section>

        <section className="border-t border-slate-200 pt-6">
          <SectionTitle title="付款條件" description="例如訂金比例、付款節點或匯款資訊。" />
          <textarea className="mt-3 min-h-24 w-full resize-none rounded-xl border border-slate-200 p-3 text-sm leading-6 outline-none focus:border-blue-500" placeholder="例如：訂金 30%，驗收後支付尾款 70%" value={quote.paymentTerms} onChange={(event) => updateQuote({ paymentTerms: event.target.value })} />
        </section>
      </div>
    </Card>
  );
}

function PartyFields({ companyLabel, contactLabel, companyPlaceholder, contactPlaceholder, party, onChange }: { companyLabel: string; contactLabel: string; companyPlaceholder: string; contactPlaceholder: string; party: Pick<Customer, "company" | "contact" | "taxId" | "address" | "email" | "phone">; onChange: (patch: Partial<Customer>) => void }) {
  return <div className="mt-3 grid gap-4 md:grid-cols-2"><TextField label={companyLabel} placeholder={companyPlaceholder} value={party.company} onChange={(company) => onChange({ company })} /><TextField label={contactLabel} placeholder={contactPlaceholder} value={party.contact} onChange={(contact) => onChange({ contact })} /><TextField label="統一編號" placeholder="請輸入統一編號" value={party.taxId ?? ""} onChange={(taxId) => onChange({ taxId })} /><TextField label="地址" placeholder="請輸入地址" value={party.address} onChange={(address) => onChange({ address })} /><TextField label="電子信箱" placeholder="請輸入電子信箱" value={party.email} onChange={(email) => onChange({ email })} /><TextField label="聯絡電話" placeholder="請輸入聯絡電話" value={party.phone} onChange={(phone) => onChange({ phone })} /></div>;
}

function SectionTitle({ title, description }: { title: string; description: string }) { return <div><h2 className="text-sm font-bold text-slate-900">{title}</h2><p className="mt-1 text-xs text-slate-500">{description}</p></div>; }

function TextField({ label, placeholder, value, onChange }: { label: string; placeholder: string; value: string; onChange: (value: string) => void }) { return <label className="block"><span className="text-xs font-semibold">{label}</span><input className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-blue-500" placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} /></label>; }

function DateField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) { return <label className="block"><span className="text-xs font-semibold">{label}</span><div className="mt-2 flex h-10 items-center rounded-lg border border-slate-200 px-3"><input className="min-w-0 flex-1 text-sm outline-none" placeholder="YYYY-MM-DD" value={value} onChange={(event) => onChange(event.target.value)} /><Calendar className="h-4 w-4 text-slate-400" /></div></label>; }
