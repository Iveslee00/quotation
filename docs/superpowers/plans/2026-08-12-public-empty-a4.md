# Public Empty Quote and A4 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove public sample data and render the quote document on a fixed A4 portrait canvas.

**Architecture:** The quote seed becomes a factory returning a fresh empty `Quote` object. The editor uses that factory for initial and reset state. The preview consumes the quote data only and receives A4 sizing from its wrapper plus print-specific CSS.

**Tech Stack:** Next.js App Router, React 19, TypeScript, Tailwind CSS.

---

### Task 1: Replace public seed data

**Files:**
- Modify: `features/quote/data/sample-quote.ts`
- Modify: `features/quote/components/quote-app.tsx`

- [ ] **Step 1: Define the expected blank seed**

The seed factory must return a quote with `title === ""`, `items.length === 0`, empty customer and company identity fields, and no dates.

- [ ] **Step 2: Implement the empty quote factory**

Export `createEmptyQuote()` and use it for the initial `useState` value and reset state. Do not export sample clients or named quote data.

- [ ] **Step 3: Verify the application type-checks**

Run: `npm run typecheck`

Expected: exit code 0.

### Task 2: Prevent preview leakage and fix A4 geometry

**Files:**
- Modify: `features/quote/components/quote-preview.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Remove hard-coded company identity**

Render the document mark from `quote.company.name`, with only a generic `公司名稱` fallback. Render no personal company name when the quote is blank.

- [ ] **Step 2: Add an A4 document wrapper**

Wrap `#quote-document` in a scale container. The document itself has `width: 210mm`, `min-height: 297mm`, and uses CSS variables to scale on small viewports.

- [ ] **Step 3: Lock print output to A4 portrait**

Add `@page { size: A4 portrait; margin: 0; }`. During print, remove wrapper scaling and position the quote document at the printable origin.

- [ ] **Step 4: Verify the production build**

Run: `npm run build`

Expected: exit code 0 and route `/` renders as static content.

### Task 3: Verify and publish

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Document the local-only draft behaviour**

State that drafts are browser-local and Reset clears the local draft.

- [ ] **Step 2: Run final checks**

Run: `npm run typecheck && npm run build`

Expected: both commands exit 0.

- [ ] **Step 3: Commit and push the verified change**

Run:

```bash
git add app/globals.css features/quote/data/sample-quote.ts features/quote/components/quote-app.tsx features/quote/components/quote-preview.tsx README.md docs/superpowers
git commit -m "fix: clear public quote defaults"
git push
```
