import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createEmptyQuote } from "../features/quote/data/sample-quote";
import { mapCompanyFormPatch } from "../features/quote/lib/company-form";
import { getPrintScale } from "../features/quote/lib/print-quote";

test("fits tall quotes without enlarging short quotes", () => {
  assert.equal(getPrintScale(600), 1);
  assert.equal(getPrintScale(0), 1);
  assert.ok(getPrintScale(2400) < 0.5);
  assert.ok(2400 * getPrintScale(2400) <= (287 / 25.4) * 96);
});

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

test("uses only a centered quote title without hard-coded company information", () => {
  const preview = readFileSync("features/quote/components/quote-preview.tsx", "utf8");

  assert.match(preview, /text-center/);
  assert.match(preview, />報價單<\/p>/);
  assert.doesNotMatch(preview, /公司名稱/);
  assert.doesNotMatch(preview, /統一編號：\$\{quote\.company\.taxId\}/);
});

test("shows Chinese guidance in the editor and Chinese labels in the quotation", () => {
  const builder = readFileSync("features/quote/components/quote-builder.tsx", "utf8");
  const preview = readFileSync("features/quote/components/quote-preview.tsx", "utf8");

  assert.match(builder, /請輸入委託方公司名稱/);
  assert.match(builder, /請輸入委託方聯絡人姓名或部門/);
  assert.match(builder, /請輸入地址/);
  assert.match(preview, /title="委託方"/);
  assert.match(preview, /label="報價日期"/);
  assert.match(preview, /label="有效期限"/);
  assert.match(preview, /label="專案名稱"/);
  assert.doesNotMatch(preview, /title="To"/);
  assert.doesNotMatch(preview, /label="Issue Date"/);
});

test("includes editable client and contractor sections with bilateral confirmation", () => {
  const builder = readFileSync("features/quote/components/quote-builder.tsx", "utf8");
  const preview = readFileSync("features/quote/components/quote-preview.tsx", "utf8");

  assert.match(builder, /title="委託方資訊"/);
  assert.match(builder, /title="承接方資訊"/);
  assert.match(builder, /請輸入承接方公司或工作室名稱/);
  assert.match(builder, /請輸入承接方負責人姓名/);
  assert.match(preview, /title="委託方"/);
  assert.match(preview, /title="承接方"/);
  assert.match(preview, /委託方確認/);
  assert.match(preview, /承接方確認/);
});

test("preserves contractor company data when a different contractor field changes", () => {
  assert.deepEqual(mapCompanyFormPatch({ contact: "李昱汎" }), { contactName: "李昱汎" });
  assert.deepEqual(mapCompanyFormPatch({ company: "WeSpark Studio" }), { name: "WeSpark Studio" });
});

test("uses native date controls and fits the A4 preview within its available width", () => {
  const builder = readFileSync("features/quote/components/quote-builder.tsx", "utf8");
  const styles = readFileSync("app/globals.css", "utf8");

  assert.match(builder, /type="date"/);
  assert.match(builder, /onInput=/);
  assert.match(styles, /container-type:\s*inline-size/);
  assert.match(styles, /100cqw/);
});

test("uses print as the primary action and prints only the one-page quote document", () => {
  const app = readFileSync("features/quote/components/quote-app.tsx", "utf8");
  const preview = readFileSync("features/quote/components/quote-preview.tsx", "utf8");
  const styles = readFileSync("app/globals.css", "utf8");

  assert.doesNotMatch(app, />\s*儲存\s*</);
  assert.match(app, /下載／列印 PDF/);
  assert.match(app, /quote-builder-panel/);
  assert.match(preview, /grid grid-cols-2 gap-4"><ConfirmationBlock/);
  assert.match(styles, /\.app-header,\s*\.quote-builder-panel,\s*\.quote-preview-toolbar/);
  assert.match(styles, /\.quote-workspace/);
});

test("prints both parties side by side without automatic item group labels", () => {
  const preview = readFileSync("features/quote/components/quote-preview.tsx", "utf8");
  const styles = readFileSync("app/globals.css", "utf8");

  assert.match(preview, /grid grid-cols-2 gap-5 border-b/);
  assert.doesNotMatch(preview, /groupItemsBySection/);
  assert.doesNotMatch(preview, /其他項目/);
  assert.match(preview, /quote-items-table/);
  assert.match(styles, /main\s*\{[\s\S]*padding:\s*0 !important/);
  assert.match(styles, /print-color-adjust:\s*exact/);
  assert.match(styles, /\.quote-items-table/);
  assert.doesNotMatch(styles, /height:\s*288mm/);
});
