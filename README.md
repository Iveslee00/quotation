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
- 瀏覽器 localStorage 儲存（每個瀏覽器各自保存，不會上傳）
- 瀏覽器列印 / 另存 PDF
- 預覽與列印固定 A4 直式格式
- Quote calculation utilities

公開頁面預設為空白報價單。按下「重設」會移除這個瀏覽器保存的草稿並回到空白狀態。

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
