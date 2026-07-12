import type { Quote } from "@/types/quote";

export const sampleQuote: Quote = {
  id: "quote_wespark_2026",
  quoteNumber: "Q-2026-0712",
  title: "WeSpark 品牌官網建置報價單",
  status: "Draft",
  issueDate: "2026-07-12",
  validUntil: "2026-08-11",
  taxRate: 0,
  company: {
    id: "company_ives",
    name: "WeSpark Studio",
    contactName: "李昱汎",
    taxId: "12345678",
    email: "studio@wespark.co",
    phone: "02-1234-5678",
    website: "wespark.co",
    address: "台北市中正區重慶南路一段 1 號 8 樓",
    bankInfo: "銀行轉帳｜帳號於正式合約提供"
  },
  customer: {
    id: "customer_hwa_tsu",
    company: "華資粧業股份有限公司",
    contact: "HWA TSU COSMETICS CO., LTD.",
    taxId: "36260296",
    email: "contact@hwatsuang.com",
    phone: "02-8765-4321",
    address: "100 台北市中正區寶慶路 37 號 5 樓"
  },
  items: [
    {
      id: "item_01",
      section: "01 WEBSITE STRUCTURE 網站架構規劃",
      name: "網站 Sitemap 規劃",
      description: "網站資訊架構、頁面動線與內容規劃",
      quantity: 1,
      unitPrice: 10000,
      discountRate: 0
    },
    {
      id: "item_02",
      section: "01 WEBSITE STRUCTURE 網站架構規劃",
      name: "UI / 視覺風格規劃",
      description: "品牌數位風格、配色、字體、版型規劃",
      quantity: 1,
      unitPrice: 15000,
      discountRate: 0
    },
    {
      id: "item_03",
      section: "02 DESIGN & DEVELOPMENT 設計與開發",
      name: "首頁設計與建置",
      description: "品牌主視覺、Hero Banner、動態效果",
      quantity: 1,
      unitPrice: 15000,
      discountRate: 0
    },
    {
      id: "item_04",
      section: "02 DESIGN & DEVELOPMENT 設計與開發",
      name: "About / Brand / Contact 頁面",
      description: "品牌故事、品牌介紹、聯絡表單",
      quantity: 1,
      unitPrice: 17000,
      discountRate: 0
    },
    {
      id: "item_05",
      section: "02 DESIGN & DEVELOPMENT 設計與開發",
      name: "RWD 響應式設計",
      description: "手機 / 平板 / 桌機版面優化",
      quantity: 1,
      unitPrice: 10000,
      discountRate: 0
    },
    {
      id: "item_06",
      section: "03 DEPLOYMENT & SEO 部署與優化",
      name: "GitHub / Vercel 部署",
      description: "網站正式上線與版本管理",
      quantity: 1,
      unitPrice: 5000,
      discountRate: 0
    },
    {
      id: "item_07",
      section: "03 DEPLOYMENT & SEO 部署與優化",
      name: "網域綁定 / SSL 協助",
      description: "DNS / SSL 設定協助",
      quantity: 1,
      unitPrice: 3000,
      discountRate: 0
    },
    {
      id: "item_08",
      section: "03 DEPLOYMENT & SEO 部署與優化",
      name: "基礎 SEO 設定",
      description: "Meta Title、Description、OG 設定",
      quantity: 1,
      unitPrice: 5000,
      discountRate: 0
    },
    {
      id: "item_09",
      section: "03 DEPLOYMENT & SEO 部署與優化",
      name: "Google Analytics 串接",
      description: "GA4 基礎追蹤設定與埋碼",
      quantity: 1,
      unitPrice: 8000,
      discountRate: 0
    },
    {
      id: "item_10",
      section: "03 DEPLOYMENT & SEO 部署與優化",
      name: "多語系功能規劃",
      description: "中 / 英文頁面切換與架構規劃",
      quantity: 1,
      unitPrice: 12000,
      discountRate: 0
    }
  ],
  notes:
    "首頁與內頁各含 2 次修改。多語系內容翻譯需由客戶提供。不包含會員系統、購物車、金流、CMS、API 串接與電商平台建置。",
  paymentTerms: "訂金 30% 合約簽署後付款；尾款 70% 網站上線前付款。",
  timeline: [
    "網站風格與架構確認：3-5 工作天",
    "首頁設計與確認：5-7 工作天",
    "內頁設計與前端建置：7-14 工作天",
    "RWD / 上線測試：3-5 工作天"
  ],
  updatedAt: "2026-07-12 21:30"
};

export const recentQuotes = [
  sampleQuote,
  {
    ...sampleQuote,
    id: "quote_2026_0708",
    quoteNumber: "Q-2026-0708",
    customer: { ...sampleQuote.customer, company: "晨曦科技股份有限公司" },
    status: "Sent" as const,
    updatedAt: "2026-07-08 10:15"
  },
  {
    ...sampleQuote,
    id: "quote_2026_0703",
    quoteNumber: "Q-2026-0703",
    customer: { ...sampleQuote.customer, company: "綠洲生活有限公司" },
    status: "Accepted" as const,
    updatedAt: "2026-07-06 16:40"
  },
  {
    ...sampleQuote,
    id: "quote_2026_0628",
    quoteNumber: "Q-2026-0628",
    customer: { ...sampleQuote.customer, company: "星宇數位顧問有限公司" },
    status: "Draft" as const,
    updatedAt: "2026-06-28 09:30"
  }
];
