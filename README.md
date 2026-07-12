# QuoteFlow

自己用的簡單報價單工具。

目標很單純：

- 建立報價內容
- 即時預覽正式報價單
- 用瀏覽器列印或另存 PDF

## Current implementation

- Next.js App Router + TypeScript project scaffold
- 單頁個人用工具
- Quote builder form，可編輯報價標題、客戶、日期、項目、付款條件
- Live PDF-like quotation preview
- 瀏覽器 localStorage 儲存
- 瀏覽器列印 / 另存 PDF
- Quote calculation utilities

初始資料參考 `wespark報價單.pdf`，包含 WeSpark 專案、項目明細、付款條件與 NT$100,000 報價。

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
npm run build
```

## Next steps

1. 加公司資料編輯。
2. 加「另存新報價」與報價清單。
3. 視需要再做客戶與常用項目清單。
