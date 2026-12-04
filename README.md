# QuoteFlow

自己用的簡單報價單工具。

目標很單純：

- 建立報價內容
- 即時預覽正式報價單
- 一鍵下載 PDF

## Current implementation

- Next.js App Router + TypeScript project scaffold
- 單頁個人用工具
- 正式雙方報價表單：委託方、承接方、專案資料、項目與付款條件
- A4 正式報價單預覽，含雙方確認與簽名區
- 瀏覽器 localStorage 儲存（每個瀏覽器各自保存，不會上傳）
- 瀏覽器本機產生 PDF，不上傳報價資料，也不開啟列印對話框
- PDF 採 A4 多頁、四邊 15 mm，包含可選取的繁體中文文字
- Quote calculation utilities

公開頁面預設為空白報價單。按下「重設」會移除這個瀏覽器保存的草稿並回到空白狀態。

PDF 使用 `@react-pdf/renderer`，在點擊下載後才載入。中文字型為隨網站提供的 Noto Sans TC 固定字重 TTF，授權見 `public/fonts/OFL.txt`。PDF 版型在 `features/quote/components/quote-pdf.tsx`，與網頁預覽共用報價資料及金額計算。首次下載需載入中文字型，按鈕會顯示產生中；失敗時不會清除原資料。

## Project structure

```txt
app/
components/
  layout/
  ui/
features/
  quote/
    components/
    data/
    lib/
lib/
  utils/
types/
```

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run typecheck
npm test
npm run build
```

## Next steps

1. 加公司資料編輯。
2. 加「另存新報價」與報價清單。
3. 視需要再做客戶與常用項目清單。
