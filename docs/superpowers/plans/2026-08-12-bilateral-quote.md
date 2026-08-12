# Bilateral Quote Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a formal Chinese A4 quotation with editable client and contractor information plus bilateral confirmation blocks.

**Architecture:** Reuse the existing `Customer` and `CompanyProfile` types as 委託方 and 承接方 data sources. The builder exposes both profiles and the preview renders them as separate formal sections before the existing item and total calculations.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Node test runner.

---

### Task 1: Cover all party data in the editor

**Files:**
- Modify: `features/quote/components/quote-builder.tsx`
- Test: `tests/quote-seed.test.ts`

- [ ] Add a failing assertion for 委託方 and 承接方 labels plus company-field placeholders.
- [ ] Add `updateCompany()` and expose company name, representative, tax ID, address, email, and phone fields.
- [ ] Extend 委託方 with email and phone inputs.
- [ ] Run `npm test` and expect all tests to pass.

### Task 2: Render a formal bilateral A4 document

**Files:**
- Modify: `features/quote/components/quote-preview.tsx`
- Test: `tests/quote-seed.test.ts`

- [ ] Add a failing assertion for 委託方, 承接方, 委託方確認, and 承接方確認 in the preview.
- [ ] Replace the one-sided client block with two labelled party blocks.
- [ ] Add a project summary block and two signature sections that use the entered party names and representatives.
- [ ] Preserve A4 print sizing and existing item total calculations.
- [ ] Run `npm test`, `npm run typecheck`, and `npm run build`.

### Task 3: Visually inspect and publish

**Files:**
- Modify: `README.md`

- [ ] Document bilateral party information and A4 print use.
- [ ] Run the local app, enter values for both parties, and inspect desktop plus print-relevant A4 preview.
- [ ] Commit the verified files and push `main` so Vercel deploys the update.
