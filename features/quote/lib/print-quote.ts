const A4_CONTENT_HEIGHT_PX = (287 / 25.4) * 96;

export function getPrintScale(contentHeight: number) {
  return contentHeight > 0 ? Math.min(1, A4_CONTENT_HEIGHT_PX / contentHeight) : 1;
}

/** Called after print media styles are applied, including when using Cmd/Ctrl+P. */
export function fitQuoteForPrint() {
  const paper = document.getElementById("quote-document");
  if (!paper) return;
  paper.style.setProperty("--quote-print-scale", "1");
  const height = Math.max(paper.scrollHeight, paper.getBoundingClientRect().height);
  paper.style.setProperty("--quote-print-scale", String(getPrintScale(height)));
}
