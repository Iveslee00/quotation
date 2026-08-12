"use client";

import { useEffect, useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Quote } from "@/types/quote";
import { createEmptyQuote } from "../data/sample-quote";
import { QuoteBuilder } from "./quote-builder";
import { QuotePreview } from "./quote-preview";

const STORAGE_KEY = "quoteflow-personal-quote";

export function QuoteApp() {
  const [quote, setQuote] = useState<Quote>(createEmptyQuote);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setQuote(JSON.parse(saved) as Quote);
    }
  }, []);

  const resetQuote = () => {
    setQuote(createEmptyQuote());
    window.localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <header className="app-header mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight">QuoteFlow</h1>
            <p className="mt-1 text-sm text-slate-500">個人用報價單工具：編輯、預覽、列印成 PDF。</p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" className="gap-2" type="button" onClick={resetQuote}>
              <RotateCcw className="h-4 w-4" />
              重設
            </Button>
            <Button className="gap-2" type="button" onClick={() => globalThis.print()}>
              <Download className="h-4 w-4" />
              下載／列印 PDF
            </Button>
          </div>
        </header>

        <div className="quote-workspace grid gap-4 xl:grid-cols-[minmax(0,0.95fr)_minmax(560px,1.05fr)]">
          <div className="quote-builder-panel"><QuoteBuilder quote={quote} onChange={setQuote} /></div>
          <div className="quote-preview-panel"><QuotePreview quote={quote} /></div>
        </div>
      </div>
    </main>
  );
}
