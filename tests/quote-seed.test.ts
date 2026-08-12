import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createEmptyQuote } from "../features/quote/data/sample-quote";

test("creates an empty quote safe for public visitors", () => {
  const quote = createEmptyQuote();

  assert.equal(quote.title, "");
  assert.equal(quote.quoteNumber, "");
  assert.equal(quote.issueDate, "");
  assert.equal(quote.validUntil, "");
  assert.equal(quote.items.length, 0);
  assert.equal(quote.company.name, "");
  assert.equal(quote.customer.company, "");
  assert.equal(quote.notes, "");
  assert.equal(quote.paymentTerms, "");
});

test("uses only a centered quote title when no company profile editor exists", () => {
  const preview = readFileSync("features/quote/components/quote-preview.tsx", "utf8");

  assert.match(preview, /justify-center/);
  assert.match(preview, />報價單<\/p>/);
  assert.doesNotMatch(preview, /公司名稱/);
  assert.doesNotMatch(preview, /統一編號：\$\{quote\.company\.taxId\}/);
});

test("shows Chinese guidance in the editor and Chinese labels in the quotation", () => {
  const builder = readFileSync("features/quote/components/quote-builder.tsx", "utf8");
  const preview = readFileSync("features/quote/components/quote-preview.tsx", "utf8");

  assert.match(builder, /請輸入客戶公司名稱/);
  assert.match(builder, /請輸入客戶聯絡人姓名或部門/);
  assert.match(builder, /請輸入客戶地址/);
  assert.match(preview, /title="客戶資訊"/);
  assert.match(preview, /label="報價日期"/);
  assert.match(preview, /label="有效期限"/);
  assert.match(preview, /label="專案名稱"/);
  assert.doesNotMatch(preview, /title="To"/);
  assert.doesNotMatch(preview, /label="Issue Date"/);
});
