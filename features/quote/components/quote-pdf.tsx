import React from "react";
import { Document, Font, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { Quote } from "@/types/quote";
import { calculateQuoteTotals, getItemAmount } from "../lib/calculate-quote";
import { formatCurrency } from "@/lib/utils/currency";

export function registerQuoteFonts(base = "/fonts") {
  Font.register({ family: "QuoteTC", fonts: [
    { src: `${base}/NotoSansTC-Regular.ttf`, fontWeight: 400 },
    { src: `${base}/NotoSansTC-Bold.ttf`, fontWeight: 700 }
  ] });
  Font.registerHyphenationCallback((word) => Array.from(word));
}

const s = StyleSheet.create({
  page: { padding: "15mm", fontFamily: "QuoteTC", fontSize: 10, lineHeight: 1.5, color: "#1e293b" },
  title: { textAlign: "center", fontSize: 24, fontWeight: 700, height: 44, marginBottom: 8 },
  number: { textAlign: "center", color: "#64748b", fontSize: 9, marginBottom: 14 },
  parties: { flexDirection: "row", borderTop: "2pt solid #0f172a", borderBottom: "1pt solid #e2e8f0", paddingVertical: 14, gap: 18 },
  half: { flex: 1, minWidth: 0 },
  label: { color: "#64748b", fontWeight: 700, fontSize: 9, marginBottom: 5 },
  metadata: { flexDirection: "row", gap: 12, paddingVertical: 12, borderBottom: "1pt solid #e2e8f0" },
  section: { paddingVertical: 12, borderBottom: "1pt solid #e2e8f0" },
  table: { marginVertical: 14 },
  row: { flexDirection: "row", borderBottom: "1pt solid #e2e8f0", borderLeft: "1pt solid #e2e8f0", borderRight: "1pt solid #e2e8f0", padding: 7, fontSize: 9 },
  header: { backgroundColor: "#020617", color: "white", fontWeight: 700 },
  index: { width: "6%" }, name: { width: "46%", paddingRight: 8 }, quantity: { width: "8%", textAlign: "right" }, price: { width: "20%", textAlign: "right" }, amount: { width: "20%", textAlign: "right" },
  description: { color: "#64748b", fontSize: 8, marginTop: 3 },
  totals: { width: "48%", marginLeft: "auto", paddingBottom: 12 },
  totalRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 5 },
  grand: { borderTop: "1pt solid #cbd5e1", paddingTop: 8, marginTop: 4, color: "#2563eb", fontWeight: 700, fontSize: 15 },
  confirmations: { marginTop: 16 },
  signatures: { flexDirection: "row", gap: 14, marginTop: 10 },
  signature: { flex: 1, border: "1pt solid #e2e8f0", padding: 12 },
  line: { marginTop: 36, borderTop: "1pt solid #1e293b", paddingTop: 5, fontSize: 9, color: "#64748b" }
});

function Party({ title, company, contact, taxId, address, email, phone }: { title: string; company: string; contact: string; taxId?: string; address: string; email: string; phone: string }) {
  const lines = [company, contact, taxId ? `統一編號：${taxId}` : "", address, email, phone].filter(Boolean);
  return <View style={s.half}><Text style={s.label}>{title}</Text>{lines.length ? lines.map((line, i) => <Text key={i}>{line}</Text>) : <Text>尚未填寫</Text>}</View>;
}

export function QuotePdf({ quote }: { quote: Quote }) {
  const totals = calculateQuoteTotals(quote.items, quote.taxRate);
  return <Document title={quote.title || "報價單"} language="zh-TW"><Page size="A4" style={s.page} wrap>
    <Text style={s.title}>報 價 單</Text>
    {quote.quoteNumber ? <Text style={s.number}>報價編號　{quote.quoteNumber}</Text> : null}
    <View style={s.parties} wrap={false}>
      <Party title="委託方" {...quote.customer} />
      <Party title="承接方" company={quote.company.name} contact={quote.company.contactName} {...{ taxId: quote.company.taxId, address: quote.company.address, email: quote.company.email, phone: quote.company.phone }} />
    </View>
    <View style={s.metadata} wrap={false}>{[["報價日期", quote.issueDate], ["有效期限", quote.validUntil], ["專案名稱", quote.title]].map(([label, value]) => <View key={label} style={s.half}><Text style={s.label}>{label}</Text><Text>{value}</Text></View>)}</View>
    {quote.notes ? <View style={s.section}><Text style={s.label} minPresenceAhead={20}>專案說明</Text><Text>{quote.notes}</Text></View> : null}
    <View style={s.table}>
      <View style={[s.row, s.header]} wrap={false} minPresenceAhead={35}><Text style={s.index}>#</Text><Text style={s.name}>項目／內容</Text><Text style={s.quantity}>數量</Text><Text style={s.price}>單價</Text><Text style={s.amount}>金額</Text></View>
      {quote.items.length ? quote.items.map((item, i) => <View style={s.row} key={item.id} wrap={false}>
        <Text style={s.index}>{i + 1}</Text><View style={s.name}><Text style={{ fontWeight: 700 }}>{item.name}</Text>{item.description ? <Text style={s.description}>{item.description}</Text> : null}</View>
        <Text style={s.quantity}>{item.quantity}</Text><Text style={s.price}>{formatCurrency(item.unitPrice)}</Text><Text style={s.amount}>{formatCurrency(getItemAmount(item))}</Text>
      </View>) : <Text style={s.row}>尚未新增報價項目</Text>}
    </View>
    <View style={s.totals} wrap={false}>
      <View style={s.totalRow}><Text>小計</Text><Text>{formatCurrency(totals.taxableSubtotal)}</Text></View>
      <View style={s.totalRow}><Text>營業稅 ({Math.round(quote.taxRate * 100)}%)</Text><Text>{formatCurrency(totals.tax)}</Text></View>
      <View style={[s.totalRow, s.grand]}><Text>總計</Text><Text>{formatCurrency(totals.total)}</Text></View>
    </View>
    {quote.paymentTerms ? <View style={s.section}><Text style={s.label} minPresenceAhead={20}>備註</Text><Text>{quote.paymentTerms}</Text></View> : null}
    <View style={s.confirmations} wrap={false}>
      <Text style={{ fontSize: 9, color: "#64748b" }}>雙方確認上述報價內容，簽署後視為正式合作依據。</Text>
      <View style={s.signatures}>{[["委託方確認", quote.customer.company, quote.customer.contact], ["承接方確認", quote.company.name, quote.company.contactName]].map(([title, company, contact]) => <View style={s.signature} key={title}><Text style={s.label}>{title}</Text><Text style={{ fontWeight: 700 }}>{company || "公司／工作室名稱"}</Text><Text>{contact || "代表人"}</Text><Text style={s.line}>代表人簽名</Text></View>)}</View>
    </View>
  </Page></Document>;
}
