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
