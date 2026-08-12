import assert from "node:assert/strict";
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
