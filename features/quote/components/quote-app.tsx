"use client";

import { useEffect, useState } from "react";
import { Download, RotateCcw, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Quote } from "@/types/quote";
import { createEmptyQuote } from "../data/sample-quote";
import { QuoteBuilder } from "./quote-builder";
import { QuotePreview } from "./quote-preview";

const STORAGE_KEY = "quoteflow-personal-quote";

export function QuoteApp() {
  const [quote, setQuote] = useState<Quote>(createEmptyQuote);
  const [storageMessage, setStorageMessage] = useState("");
  const [exporting, setExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState("");

  const exportPdf = async () => {
    setExporting(true);
    setExportMessage("");
    try {
      const { downloadQuote } = await import("../lib/download-quote");
      await downloadQuote(quote);
      setExportMessage("PDF 已產生，請至瀏覽器下載項目查看。");
    } catch {
      setExportMessage("PDF 產生失敗，請稍後重試；目前填寫內容仍保留。");
    } finally {
      setExporting(false);
    }
  };


  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Quote;
        if (!parsed || !Array.isArray(parsed.items) || !parsed.company || !parsed.customer) {
          throw new Error("Invalid saved quote");
        }
        setQuote(parsed);
        setStorageMessage("已載入上次儲存的報價單");
      }
    } catch {
      setStorageMessage("無法載入瀏覽器資料，請重新填寫並儲存。");
    }
  }, []);

  const saveQuote = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(quote));
      setStorageMessage("已儲存至此瀏覽器，下次開啟會自動載入。");
    } catch {
      setStorageMessage("儲存失敗，請確認瀏覽器允許網站儲存資料。");
    }
  };

  const resetQuote = () => {
    setQuote(createEmptyQuote());
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      setStorageMessage("已清空報價單與瀏覽器儲存資料。");
    } catch {
      setStorageMessage("畫面已清空，但無法移除瀏覽器儲存資料。");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <header className="app-header mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight">QuoteFlow</h1>
            <p className="mt-1 text-sm text-slate-500">個人用報價單工具：編輯、預覽、下載 PDF。</p>
            {exportMessage ? <p className="mt-1 text-xs text-slate-500" role="status">{exportMessage}</p> : null}
            <p className="mt-1 text-xs text-slate-500" role="status">{storageMessage || "儲存資料只保留在目前瀏覽器，不會上傳。"}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" className="gap-2" type="button" onClick={resetQuote}>
              <RotateCcw className="h-4 w-4" />
              重設
            </Button>
            <Button variant="secondary" className="gap-2" type="button" onClick={saveQuote}>
              <Save className="h-4 w-4" />
              儲存至瀏覽器
            </Button>
            <Button className="gap-2" type="button" onClick={exportPdf} disabled={exporting}>
              <Download className="h-4 w-4" />
              {exporting ? "PDF 產生中…" : "下載 PDF"}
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
