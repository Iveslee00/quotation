# Public Empty Quote and A4 Design

## Goal

Make the public quotation page safe to share by loading a blank quotation for new visitors, while keeping the quote preview and printed result on a fixed A4 portrait canvas.

## Behaviour

- The starter quote contains no WeSpark, client, project, item, note, payment, or date information.
- Reset removes the saved browser draft and returns to that blank starter quote.
- Existing browser drafts continue to load from `localStorage`; data remains local to each browser.
- The preview uses an A4 portrait document frame (210 mm × 297 mm). On smaller screens it scales down without horizontal overflow.
- Print output uses exactly one A4 portrait page, with application controls excluded.

## Implementation Boundaries

- Replace the sample data module with a `createEmptyQuote()` factory so each reset receives a fresh object.
- Update the preview header to read from the quote company data rather than a hard-coded studio name.
- Use generic document labels only when an optional field is blank; never show identifiable example content.
- Add A4 sizing in the preview wrapper and print `@page` rules in the shared stylesheet.

## Verification

- TypeScript compilation and production Next.js build pass.
- In a fresh browser storage state, the page has blank project, client, and item information.
- Clicking reset clears a previously entered value.
- The preview prints as a single A4 portrait document.
