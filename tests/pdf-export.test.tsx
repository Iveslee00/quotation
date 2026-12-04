import React from "react";
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import test from "node:test";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { renderToBuffer } from "@react-pdf/renderer";
import { createEmptyQuote } from "../features/quote/data/sample-quote";
import { QuotePdf, registerQuoteFonts } from "../features/quote/components/quote-pdf";

test("renders Chinese quotes with long notes and complete final confirmation", async () => {
  registerQuoteFonts(`${process.cwd()}/public/fonts`);
  for (const count of [3, 25]) {
    const quote = createEmptyQuote();
    quote.title = "官網暨 CMS 建置測試";
    quote.customer.company = "測試委託方";
    quote.company.name = "測試承接方";
    quote.items = Array.from({ length: count }, (_, i) => ({ id: `${i}`, section: "其他項目", name: `測試服務 ${i + 1}`, description: "需求規劃、網站建置與交付說明", quantity: 1, unitPrice: 1000, discountRate: 0 }));
    quote.paymentTerms = `${"合作約定：依報價單交付，新增需求另議，驗收後提供保固。\n".repeat(count === 25 ? 30 : 2)}備註最後一行 FINAL_NOTES_MARKER`;
    const buffer = await renderToBuffer(<QuotePdf quote={quote} />);
    assert.equal(buffer.subarray(0, 5).toString(), "%PDF-");
    assert.ok(buffer.byteLength > 10000);
    await writeFile(join(tmpdir(), `quotation-direct-${count}.pdf`), buffer);
  }
});
