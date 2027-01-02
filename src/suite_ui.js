/* global __AP_MODS */
(function () {
  "use strict";

  const BUNDLE_URL = "https://www.creem.io/product/prod_7CgK5zqZ88SZP57m7xjuJk";
  const ACTIVATE_URL = "https://api.creem.io/v1/client/licenses/activate";
  const STORAGE_KEY = "agentpulse_suite_state_v1";
  const FREE_DAILY_LIMITS = { slides: 2, excel: 3, word: 2, spec: 2, schema: 2, types: 2 };
  const FREE_CAPS = { slidesMax: 8, rowsMax: 100, endpointsMax: 8, tablesMax: 6, typesMax: 8 };

  const I18N = {
    en: {
      brandSub: "Zero-Install Local Office & API Toolkit",
      offlinePill: "100% Local Processing · No Uploads",
      topCta: "Pro $11.92 w/ NEWYEAR27",
      heroTitle: "Six Zero-Dependency Office Engines. One Portable HTML File.",
      heroDesc: "Runs straight inside your browser or offline from a USB drive — no browser extension install, no server uploads, no monthly subscription. Converts Markdown, AI chats, CSV/JSONL, OpenAPI/Postman, SQL/Prisma/DBML, and JSON Schema/TypeScript/Zod into native PowerPoint, Excel, and Word files.",
      dlPortable: "Download Offline HTML",
      dlZip: "Download ZIP + CLI",
      tabSlidesTitle: "SlideSnap · PPTX",
      tabSlidesSub: "Markdown / AI → Editable PowerPoint",
      tabExcelTitle: "TableSnap · XLSX",
      tabExcelSub: "CSV / JSONL / MD → Safe Excel",
      tabWordTitle: "Chat2Office · DOCX",
      tabWordSub: "AI Chat & LaTeX → Word OMML",
      tabSpecTitle: "SpecSnap · API Docs",
      tabSpecSub: "OpenAPI / Postman → Word & Excel",
      tabSchemaTitle: "SchemaSnap · DB Dict",
      tabSchemaSub: "SQL / Prisma / DBML → Word & Excel",
      tabTypesTitle: "TypeSnap · Type Spec",
      tabTypesSub: "JSON Schema / TS / Zod → Word & Excel",
      sampleBtn: "Load Sample",
      uploadBtn: "Open Local File",
      slidesLabel: "Markdown Deck Outline",
      slidesPreview: "Detected Slides",
      optNotes: "Include Speaker Notes",
      dlPptx: "Export Native .pptx",
      dlMd: "Export .md",
      excelLabel: "CSV / TSV / JSONL / Markdown Table",
      excelPreview: "Safe Excel Preview",
      optZero: "Protect Leading Zeros & 12+ Digit IDs",
      optNum: "Parse Numbers / Currency / %",
      optFreeze: "Freeze Header Row",
      dlXlsx: "Export Safe .xlsx",
      dlCsv: "CSV (UTF-8 BOM)",
      copyTsv: "Copy TSV",
      dlJson: "JSON",
      wordLabel: "AI Response / Technical Markdown (with $LaTeX$)",
      wordPreview: "Parsed Structure Summary",
      optPrompts: "Academic Layout",
      dlDocx: "Export Editable .docx (OMML)",
      dlPdfHtml: "Print / PDF View",
      specLabel: "OpenAPI 3.x (JSON/YAML), Swagger 2.0, or Postman v2.1",
      specPreview: "Parsed API Endpoints",
      dlSpecDocx: "Export Word API Spec (.docx)",
      dlSpecXlsx: "Export 4-Sheet Excel QA (.xlsx)",
      schemaLabel: "SQL DDL (MySQL/PG/SQLite), Prisma schema, or DBML",
      schemaPreview: "Parsed Database Tables",
      dlSchemaDocx: "Export Word Data Dictionary (.docx)",
      dlSchemaXlsx: "Export 4-Sheet Excel Dict (.xlsx)",
      copyMermaid: "Copy Mermaid ER",
      typesLabel: "JSON Schema (Draft-07/2020-12), TypeScript interfaces/enums, or Zod",
      typesPreview: "Parsed Types & Schemas",
      dlTypesDocx: "Export Word Field Spec (.docx)",
      dlTypesXlsx: "Export 4-Sheet Excel Matrix (.xlsx)",
      copyClassMermaid: "Copy Mermaid Class",
      licTitle: "One Lifetime Key Unlocks All 6 Tools (Web, Portable HTML, VS Code, Edge & Firefox)",
      licDesc: "Free tier lets you test real exports every day with zero sign-up. Need unlimited decks, rows, endpoints, tables, types, and all Pro themes? Grab the All-Access Pro Bundle ($14.90 once — $11.92 with code NEWYEAR27 until Jan 6, tax included · 14-day full refund · Cards, Apple Pay & Alipay — SpecSnap, SchemaSnap & TypeSnap included). Documents never leave your machine — only the one-time license key check calls Creem.",
      licPlaceholder: "Enter Creem License Key (e.g. XXXXXXXX-...)",
      licActivate: "Activate Pro Key",
      licBuy: "Get Bundle — $14.90 Once",
      proActive: "PRO ACTIVE · Unlimited exports across all 6 engines",
      freeStatusPrefix: "Free today left",
      langLabel: "中文",
      card1Title: "IT-Friendly & Air-Gapped Ready",
      card1Desc: "Works inside locked-down corporate, finance, legal, and school laptops where browser extensions and cloud converters are blocked. Double-click the single HTML file locally with zero CDN calls.",
      card2Title: "Zero Data Corruption",
      card2Desc: "TableSnap preserves SKUs like 004819 and 18-digit order IDs as true text strings. Chat2Office outputs editable Word OMML equations, not blurry PNG images.",
      card3Title: "One-Time Pricing, No SaaS Lock-In",
      card3Desc: "Replace four $15/mo cloud converters with one $14.90 lifetime license usable across this Portable Suite, Edge/Firefox extensions, and VS Code.",
      singlePrefix: "Or buy one tool individually:",
      errShortKey: "Please enter a valid license key (at least 8 characters).",
      limitReached: "Daily free export limit reached. Activate the $14.90 All-Access Pro Bundle ($11.92 w/ NEWYEAR27) for unlimited exports!",
      proThemeLocked: "This theme unlocks with Pro ($14.90 All-Access Bundle or $7.90 SlideSnap Pro).",
    },
    zh: {
      brandSub: "免安装 · 纯本地离线办公与接口文档套件",
      offlinePill: "100% 本地运算 · 零上传",
      topCta: "用码 NEWYEAR27 享 $11.92",
      heroTitle: "六套零依赖办公引擎，装进一个单文件离线 HTML",
      heroDesc: "直接在浏览器使用，或双击本地/U盘里的单文件 HTML 离线运行——无需安装浏览器插件、无需联网上传文件、无需按月订阅。将 Markdown、AI 对话、CSV/JSONL、OpenAPI/Postman、SQL/Prisma/DBML 与 JSON Schema/TS/Zod 一键转成原生可编辑 PPTX、XLSX 与 DOCX。",
      dlPortable: "下载离线单文件 HTML",
      dlZip: "下载 ZIP 含命令行 CLI",
      tabSlidesTitle: "SlideSnap · 转 PPT",
      tabSlidesSub: "Markdown / AI → 原生可编辑 PPTX",
      tabExcelTitle: "TableSnap · 转 Excel",
      tabExcelSub: "CSV / JSONL → 防丢前导零 XLSX",
      tabWordTitle: "Chat2Office · 转 Word",
      tabWordSub: "AI 对话公式 → Word 原生可编辑公式",
      tabSpecTitle: "SpecSnap · 接口文档",
      tabSpecSub: "OpenAPI / Postman → Word & Excel",
      tabSchemaTitle: "SchemaSnap · 数据字典",
      tabSchemaSub: "SQL / Prisma / DBML → Word & Excel",
      tabTypesTitle: "TypeSnap · 类型规格书",
      tabTypesSub: "JSON Schema / TS / Zod → Word & Excel",
      sampleBtn: "载入示例",
      uploadBtn: "打开本地文件",
      slidesLabel: "Markdown 演示文稿大纲",
      slidesPreview: "识别到的幻灯片",
      optNotes: "包含演讲者备注",
      dlPptx: "导出原生 .pptx",
      dlMd: "导出 .md",
      excelLabel: "CSV / TSV / JSONL / Markdown 表格",
      excelPreview: "防错 Excel 预览（黄色为文本保护）",
      optZero: "保护前导零 SKU 与 12+ 位长单号",
      optNum: "智能识别数字 / 货币 / 百分比",
      optFreeze: "冻结首行表头",
      dlXlsx: "导出安全 .xlsx",
      dlCsv: "CSV (UTF-8 BOM)",
      copyTsv: "复制 TSV",
      dlJson: "JSON",
      wordLabel: "AI 回答 / 技术 Markdown（含 $LaTeX$ 公式）",
      wordPreview: "文档结构统计",
      optPrompts: "学术排版模板",
      dlDocx: "导出可编辑公式 .docx",
      dlPdfHtml: "打印 / 另存 PDF",
      specLabel: "OpenAPI 3.x (JSON/YAML)、Swagger 2.0 或 Postman v2.1",
      specPreview: "识别到的 API 接口",
      dlSpecDocx: "导出 Word 接口文档 (.docx)",
      dlSpecXlsx: "导出 4 表 Excel 用例矩阵 (.xlsx)",
      schemaLabel: "SQL DDL（MySQL/PG/SQLite）、Prisma schema 或 DBML",
      schemaPreview: "识别到的数据表",
      dlSchemaDocx: "导出 Word 数据字典 (.docx)",
      dlSchemaXlsx: "导出 4 表 Excel 数据字典 (.xlsx)",
      copyMermaid: "复制 Mermaid ER 图",
      typesLabel: "JSON Schema、TypeScript 接口/枚举或 Zod 校验规则",
      typesPreview: "识别到的类型与结构",
      dlTypesDocx: "导出 Word 字段规格书 (.docx)",
      dlTypesXlsx: "导出 4 表 Excel 字段矩阵 (.xlsx)",
      copyClassMermaid: "复制 Mermaid 类图",
      licTitle: "一个永久授权码，解锁全部 6 款工具（网页版 / 离线单文件 / VS Code / Edge / Firefox）",
      licDesc: "免费版每日可直接测试真实二进制导出，无需注册。需要无限页数、无限行数、无限接口、无限数据表、无限类型与全部高管主题？一次性 $14.90 买断全家桶（截至 1 月 6 日输入优惠码 NEWYEAR27 立减 20% → $11.92 含税一口价 · 14天退款 · 支持国际卡/Apple Pay/支付宝；含 SpecSnap、SchemaSnap 与 TypeSnap）。所有文档永不离开本机，仅在首次激活授权码时连接 Creem 验证一次。",
      licPlaceholder: "输入 Creem 授权码（例如 XXXXXXXX-...）",
      licActivate: "激活 Pro 授权码",
      licBuy: "$14.90 一次性买断全家桶",
      proActive: "PRO 已激活 · 6 大引擎全功能无限导出",
      freeStatusPrefix: "今日免费剩余",
      langLabel: "EN",
      card1Title: "内网与受限办公电脑可用",
      card1Desc: "适合公司、财务、法务、高校等禁止安装浏览器插件、禁止上传敏感文件到云端网站的电脑。零外部 CDN，离线双击即用。",
      card2Title: "彻底杜绝数据损坏",
      card2Desc: "TableSnap 自动保护 004819 前导零与 18 位单号不被 Excel 篡改；Chat2Office 输出原生可编辑 Word OMML 公式，而非模糊图片。",
      card3Title: "一次买断，拒绝 SaaS 月租",
      card3Desc: "用一次 $14.90 永久买断替代多款按月收费的云转换器，一码通用离线套件、Edge/Firefox 插件与 VS Code 扩展。",
      singlePrefix: "也可按需单独买断：",
      errShortKey: "请输入有效的授权码（至少 8 个字符）。",
      limitReached: "今日免费导出次数已用完。激活 $14.90 全家桶永久授权（用码 NEWYEAR27 折后 $11.92）即可无限导出！",
      proThemeLocked: "该高管主题需 Pro 授权解锁（$14.90 全家桶或 $7.90 SlideSnap 单品）。",
    },
  };

  const SAMPLE_SLIDES = `# Q4 Product Growth Review
AI-Powered Workflow Automation · Executive Briefing

---

## Executive Highlights
- +48%: YoY revenue growth across Pro & Team tiers
- 18.4K: Active paid workspaces worldwide
- 99.98%: Global platform uptime SLA
- 4.9: Average customer satisfaction rating

Speaker Notes: Lead with momentum metrics before diving into regional results.

---

## Regional Revenue Breakdown
| Region | Q3 Revenue | Q4 Revenue | QoQ Growth |
| --- | --- | --- | --- |
| North America | $420,000 | $538,000 | +28.1% |
| Europe | $295,000 | $371,000 | +25.8% |
| Asia-Pacific | $190,000 | $264,000 | +38.9% |

Speaker Notes: APAC led growth after localized checkout launch.

---

## Zero-Trust Architecture
- All PPTX, XLSX, and DOCX files are compiled locally inside the browser
- Works directly from a USB drive on locked-down enterprise laptops
- One-time license replaces recurring SaaS subscriptions

> Local-first tools eliminate both cloud data leaks and monthly tool sprawl.`;

  const SAMPLE_EXCEL = {
    csv: `SKU,Product Name,Tracking Number,Unit Price,Margin,ZIP Code
004819,"Titanium Pot, 750ml",123456789012345678,$49.90,34.5%,02138
009122,"Carbon Trek Poles (Pair)",987654321098765432,$89.00,41.2%,00501
003044,"Alpine Storm Tent 2P",445566778899001122,$289.00,38.0%,07030
007715,"Merino Base Crew",778899001122334455,$78.00,45.6%,01801`,
    jsonl: `{"orderId":"123456789012345678","zip":"02138","total":"$138.90","items":[{"sku":"004819","qty":1,"price":"$49.90"},{"sku":"009122","qty":1,"price":"$89.00"}]}
{"orderId":"987654321098765432","zip":"00501","total":"$289.00","items":[{"sku":"003044","qty":1,"price":"$289.00"}]}`,
    md: `| SKU | Item | Tracking ID | Price | Margin |
| --- | --- | --- | --- | --- |
| 004819 | Titanium Pot | 123456789012345678 | $49.90 | 34.5% |
| 009122 | Carbon Poles | 987654321098765432 | $89.00 | 41.2% |`,
  };

  const SAMPLE_WORD = `# Gaussian Integral & Neural Attention Summary

Below is a compact technical derivation ready for **Microsoft Word** or **WPS Office** with **double-click editable OMML equations**.

## 1. Key Equations
The Gaussian integral evaluates cleanly in polar coordinates:

$$\\int_0^{\\infty} e^{-x^2}\\,dx = \\frac{\\sqrt{\\pi}}{2}$$

And scaled dot-product attention is $A(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$, alongside $E = mc^2$.

## 2. Export Comparison
| Method | Effort | Editable Word Math |
| --- | --- | --- |
| Copy-Paste | Manual rewrite | Broken raw LaTeX |
| Chat2Office (OMML) | 1-click offline | Native Word equations |

\`\`\`python
import math
print(round(math.sqrt(math.pi) / 2.0, 6))
\`\`\``;

  const SAMPLE_SPEC = {
    openapi: JSON.stringify({
      openapi: "3.0.3",
      info: { title: "Enterprise Orders API", version: "2.1.0", description: "Order lifecycle, invoicing & shipment tracking API." },
      servers: [{ url: "https://api.example.com/v2" }],
      components: {
        securitySchemes: { bearerAuth: { type: "http", scheme: "bearer", description: "JWT Bearer Token" } },
        schemas: {
          Order: {
            type: "object",
            required: ["orderId", "sku", "amount"],
            properties: {
              orderId: { type: "string", example: "123456789012345678" },
              sku: { type: "string", example: "004819" },
              amount: { type: "number", example: 149.9 },
            },
          },
        },
      },
      paths: {
        "/orders": {
          get: { tags: ["Orders"], summary: "List orders", security: [{ bearerAuth: [] }], parameters: [{ name: "status", in: "query", schema: { type: "string" }, description: "Filter by status" }], responses: { "200": { description: "Paginated orders" }, "401": { description: "Unauthorized" } } },
          post: { tags: ["Orders"], summary: "Create order", security: [{ bearerAuth: [] }], parameters: [{ name: "Idempotency-Key", in: "header", required: true, schema: { type: "string" } }], requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/Order" } } } }, responses: { "201": { description: "Order created" } } },
        },
        "/orders/{orderId}": {
          get: { tags: ["Orders"], summary: "Get order details", parameters: [{ name: "orderId", in: "path", required: true, schema: { type: "string" } }], responses: { "200": { description: "Order found" }, "404": { description: "Not found" } } },
        },
      },
    }, null, 2),
    yaml: `openapi: 3.0.3
info:
  title: Inventory Sync API
  version: "1.4.0"
servers:
  - url: https://inventory.example.com/api
paths:
  /skus:
    get:
      tags: [Inventory]
      summary: List warehouse SKUs
      parameters:
        - name: warehouse
          in: query
          required: false
          description: Filter by hub code
      responses:
        "200":
          description: SKU inventory list
  /skus/{code}:
    patch:
      tags: [Inventory]
      summary: Adjust stock quantity
      responses:
        "200":
          description: Stock updated`,
    postman: JSON.stringify({
      info: { name: "CRM Integration Collection", version: "1.0.0", schema: "https://schema.getpostman.com/json/collection/v2.1.0/collection.json" },
      item: [{
        name: "Customers",
        item: [
          { name: "Create Customer", request: { method: "POST", header: [{ key: "Authorization", value: "Bearer {{token}}" }], url: { raw: "https://crm.example.com/v1/customers" }, body: { mode: "raw", raw: "{\n  \"name\": \"Acme Corp\",\n  \"tier\": \"enterprise\"\n}" } }, response: [{ name: "Created", code: 201 }] },
          { name: "Get Customer", request: { method: "GET", url: { raw: "https://crm.example.com/v1/customers/42?expand=orders", query: [{ key: "expand", value: "orders" }] } }, response: [{ name: "OK", code: 200 }] },
        ],
      }],
    }, null, 2),
  };

  const SAMPLE_SCHEMA = {
    mysql: `CREATE TABLE customers (
  id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT 'Customer primary key',
  account_code VARCHAR(16) NOT NULL DEFAULT '004819' COMMENT 'Leading-zero account code',
  email VARCHAR(160) UNIQUE NOT NULL COMMENT 'Primary login email',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Signup timestamp'
) ENGINE=InnoDB COMMENT='Core customer accounts';

CREATE TABLE orders (
  id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT 'Order primary key',
  customer_id BIGINT NOT NULL COMMENT 'FK to customers.id',
  order_no VARCHAR(24) UNIQUE NOT NULL COMMENT '18-digit order serial',
  total_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00 COMMENT 'Grand total USD',
  status ENUM('pending','paid','shipped','refunded') NOT NULL DEFAULT 'pending',
  FOREIGN KEY (customer_id) REFERENCES customers(id)
) ENGINE=InnoDB COMMENT='Customer sales orders';`,
    postgres: `CREATE TABLE organizations (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  plan TEXT NOT NULL DEFAULT 'free'
);
COMMENT ON TABLE organizations IS 'Tenant workspaces';
COMMENT ON COLUMN organizations.slug IS 'URL-safe workspace slug';

CREATE TABLE invoices (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  amount_cents INT NOT NULL,
  issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
COMMENT ON TABLE invoices IS 'Billing ledger entries';
CREATE INDEX idx_invoices_org ON invoices(org_id);`,
    prisma: `/// SaaS workspace tenant
model Workspace {
  id Int @id @default(autoincrement())
  /// Leading-zero billing code
  code String @unique
  members Member[]
}

/// Workspace member seat
model Member {
  id Int @id @default(autoincrement())
  email String @unique
  workspaceId Int
  workspace Workspace @relation(fields: [workspaceId], references: [id])
}`,
    dbml: `Table users {
  id integer [pk, increment]
  username varchar [unique, not null, note: 'Login handle']
  code varchar [default: '004819', note: 'Leading-zero code']
}

Table posts {
  id integer [pk, increment]
  title varchar [not null]
  user_id integer [not null, ref: > users.id]
}`,
  };

  const SAMPLE_TYPES = {
    jsonschema: JSON.stringify({
      $schema: "https://json-schema.org/draft/2020-12/schema",
      title: "OrderPayload",
      type: "object",
      required: ["orderId", "sku", "items"],
      properties: {
        orderId: { type: "string", pattern: "^[0-9]{18}$", description: "18-digit order tracking ID" },
        sku: { type: "string", default: "004819", minLength: 6, description: "Leading-zero safe SKU" },
        items: { type: "array", items: { $ref: "#/$defs/LineItem" }, minItems: 1 },
      },
      $defs: {
        LineItem: {
          type: "object",
          required: ["code", "qty"],
          properties: {
            code: { type: "string", default: "001240" },
            qty: { type: "integer", minimum: 1, maximum: 999 },
          },
        },
      },
    }, null, 2),
    typescript: `/** Workspace account */
export interface Workspace extends BaseEntity {
  /** Primary ID */
  readonly id: string;
  /** Zero-padded tenant code */
  code: string;
  owner?: Member | null;
}

export interface Member {
  email: string; // Login email
  role: Role;
}

export enum Role {
  Admin = "admin",
  Member = "member",
}`,
    zod: `/** Payment request body */
export const PaymentSchema = z.object({
  orderId: z.string().min(12).max(24).describe("18-digit tracking ID"),
  sku: z.string().default("004819").describe("SKU keeping leading zeros"),
  email: z.string().email().optional(),
  amountCents: z.number().int().positive(),
  status: z.enum(["pending", "paid", "refunded"]).default("pending"),
});`,
  };

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const base = { isPro: false, licenseKey: "", date: todayKey(), used: { slides: 0, excel: 0, word: 0, spec: 0, schema: 0, types: 0 }, lang: "" };
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (parsed.date !== todayKey()) {
        parsed.date = todayKey();
        parsed.used = { slides: 0, excel: 0, word: 0, spec: 0, schema: 0, types: 0 };
      }
      return { ...base, ...parsed, used: { ...base.used, ...(parsed.used || {}) } };
    } catch {
      return { isPro: false, licenseKey: "", date: todayKey(), used: { slides: 0, excel: 0, word: 0, spec: 0, schema: 0, types: 0 }, lang: "" };
    }
  }

  let state = loadState();
  let lang = state.lang || ((typeof navigator !== "undefined" && String(navigator.language || "").toLowerCase().startsWith("zh")) ? "zh" : "en");
  let activeTab = "slides";
  let selectedTheme = "navy";
  let wordTemplate = "academic";
  let excelMode = "csv";
  let excelSheets = [];
  let activeSheetIdx = 0;
  let parsedDeck = null;
  let parsedSpec = null;
  let parsedSchema = null;
  let parsedTypes = null;

  function saveState() {
    state.lang = lang;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
    renderQuota();
  }

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function canUse(tool) {
    if (state.isPro) return { allowed: true, remaining: Infinity };
    if (state.date !== todayKey()) {
      state.date = todayKey();
      state.used = { slides: 0, excel: 0, word: 0, spec: 0, schema: 0 };
    }
    const rem = Math.max(0, FREE_DAILY_LIMITS[tool] - Number(state.used[tool] || 0));
    return { allowed: rem > 0, remaining: rem };
  }

  function recordUse(tool) {
    if (state.isPro) return;
    if (state.date !== todayKey()) {
      state.date = todayKey();
      state.used = { slides: 0, excel: 0, word: 0, spec: 0, schema: 0 };
    }
    state.used[tool] = Number(state.used[tool] || 0) + 1;
    saveState();
  }

  function $(id) { return document.getElementById(id); }

  function toast(msg, isErr) {
    const el = $("apToast");
    if (!el) return;
    el.textContent = msg;
    el.className = isErr ? "toast err" : "toast";
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.hidden = true; }, 4500);
  }

  function downloadBlob(data, filename, mime) {
    const blob = new Blob([data], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function safeFile(name, fallback) {
    return String(name || fallback).replace(/[\\/:*?"<>|]+/g, "_").replace(/\s+/g, "_").slice(0, 64) || fallback;
  }

  function isProtectedCell(val) {
    const s = String(val == null ? "" : val).trim();
    return /^0\d+$/.test(s) || /^\d{12,}$/.test(s);
  }

  // Exportable programmatic helpers (also used by Node vm smoke tests!)
  const API = {
    compileSlides(md, opts) {
      const deck = __AP_MODS.slideParser.parseMarkdownToDeck(md || SAMPLE_SLIDES);
      const bytes = __AP_MODS.pptxBuilder.buildPptxBytes(deck, opts || { themeId: "navy", includeNotes: true });
      return { deck, bytes };
    },
    compileExcel(raw, filename, opts) {
      const sheets = __AP_MODS.dataImporters.fileToSheets(raw || SAMPLE_EXCEL.csv, filename || "data.csv");
      const bytes = __AP_MODS.xlsxBuilder.buildXlsxBytes(sheets, opts || { preserveLeadingZeros: true, parseNumbers: true, freezeHeader: true });
      return { sheets, bytes };
    },
    compileWord(md, opts) {
      const blocks = __AP_MODS.parsers.parseMarkdownToBlocks(md || SAMPLE_WORD);
      const title = (blocks.find((b) => b.type === "heading") || {}).text || "Chat2Office_Document";
      const conv = { title, platform: "AgentPulse Suite", blocks, messages: [{ id: "m1", role: "assistant", blocks }] };
      const bytes = __AP_MODS.docxBuilder.buildDocxBytes(conv, opts || { template: "academic", includePrompts: false });
      return { conv, bytes };
    },
    compileSpec(raw, maxEndpoints) {
      const spec = __AP_MODS.apiSpecParser.parseApiSpec(raw || SAMPLE_SPEC.openapi);
      const sheets = __AP_MODS.apiSpecParser.specToSheets(spec, { maxEndpoints: maxEndpoints || Infinity });
      const xlsxBytes = __AP_MODS.xlsxBuilder.buildXlsxBytes(sheets, { preserveLeadingZeros: true, parseNumbers: true, freezeHeader: true });
      const conv = __AP_MODS.apiSpecParser.specToDocxConversation(spec, __AP_MODS.parsers.parseMarkdownToBlocks, { maxEndpoints: maxEndpoints || Infinity });
      const docxBytes = __AP_MODS.docxBuilder.buildDocxBytes(conv, { template: "executive", includePrompts: false });
      return { spec, sheets, xlsxBytes, docxBytes };
    },
    compileSchema(raw, maxTables) {
      const schema = __AP_MODS.schemaParser.parseSchema(raw || SAMPLE_SCHEMA.mysql);
      const sheets = __AP_MODS.schemaParser.schemaToSheets(schema, { maxTables: maxTables || Infinity });
      const mermaid = __AP_MODS.schemaParser.schemaToMermaidEr(schema, { maxTables: maxTables || Infinity });
      const xlsxBytes = __AP_MODS.xlsxBuilder.buildXlsxBytes(sheets, { preserveLeadingZeros: true, parseNumbers: true, freezeHeader: true });
      const conv = __AP_MODS.schemaParser.schemaToDocxConversation(schema, __AP_MODS.parsers.parseMarkdownToBlocks, { maxTables: maxTables || Infinity });
      const docxBytes = __AP_MODS.docxBuilder.buildDocxBytes(conv, { template: "academic", includePrompts: false });
      return { schema, sheets, mermaid, xlsxBytes, docxBytes };
    },
    compileTypes(raw, maxTypes) {
      const spec = __AP_MODS.typeParser.parseTypes(raw || SAMPLE_TYPES.jsonschema);
      const sheets = __AP_MODS.typeParser.typesToSheets(spec, { maxTypes: maxTypes || Infinity });
      const mermaid = __AP_MODS.typeParser.typesToMermaidClass(spec, { maxTypes: maxTypes || Infinity });
      const xlsxBytes = __AP_MODS.xlsxBuilder.buildXlsxBytes(sheets, { preserveLeadingZeros: true, parseNumbers: true, freezeHeader: true });
      const conv = __AP_MODS.typeParser.typesToDocxConversation(spec, __AP_MODS.parsers.parseMarkdownToBlocks, { maxTypes: maxTypes || Infinity });
      const docxBytes = __AP_MODS.docxBuilder.buildDocxBytes(conv, { template: "academic", includePrompts: false });
      return { spec, sheets, mermaid, xlsxBytes, docxBytes };
    },
    bundleUrl: BUNDLE_URL,
  };

  if (typeof window !== "undefined") {
    window.AgentPulseSuiteAPI = API;
  }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k) el.textContent = t(k);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const k = el.getAttribute("data-i18n-ph");
      if (k) el.setAttribute("placeholder", t(k));
    });
    renderQuota();
    renderThemes();
    renderSlidesPreview();
    renderWordSummary();
    renderSpecPreview();
    renderSchemaPreview();
    renderTypesPreview();
  }

  function renderQuota() {
    const badge = $("quotaBadge");
    if (!badge) return;
    if (state.isPro) {
      badge.textContent = t("proActive");
      badge.className = "quota-pill pro";
    } else {
      const rem = canUse(activeTab).remaining;
      badge.textContent = `${t("freeStatusPrefix")} (${activeTab.toUpperCase()}): ${rem}/${FREE_DAILY_LIMITS[activeTab]}`;
      badge.className = "quota-pill";
    }
    const licSt = $("licStatus");
    if (licSt) {
      licSt.textContent = state.isPro && state.licenseKey ? `PRO: ${state.licenseKey.slice(0, 8)}…` : "";
    }
  }

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tab);
    });
    document.querySelectorAll("[data-panel]").forEach((p) => {
      p.classList.toggle("active", p.getAttribute("data-panel") === tab);
    });
    renderQuota();
  }

  function renderThemes() {
    const wrap = $("themePicker");
    if (!wrap) return;
    wrap.replaceChildren();
    Object.values(__AP_MODS.pptxBuilder.THEMES).forEach((th) => {
      const locked = th.pro && !state.isPro;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn" + (selectedTheme === th.id ? " active" : "");
      const sw = document.createElement("span");
      sw.className = "swatch";
      [th.coverBg, th.accent, th.accent2].forEach((hex) => {
        const dot = document.createElement("i");
        dot.style.background = "#" + hex;
        sw.appendChild(dot);
      });
      const txt = document.createElement("span");
      txt.textContent = (th.label.split(" ")[1] || th.label) + (locked ? " (Pro)" : "");
      btn.append(sw, txt);
      btn.addEventListener("click", () => {
        if (locked) {
          toast(t("proThemeLocked"), true);
          return;
        }
        selectedTheme = th.id;
        renderThemes();
      });
      wrap.appendChild(btn);
    });
  }

  function renderSlidesPreview() {
    const list = $("slidesPreviewList");
    if (!list) return;
    list.replaceChildren();
    parsedDeck = __AP_MODS.slideParser.parseMarkdownToDeck($("slidesInput").value || SAMPLE_SLIDES);
    const activeCount = parsedDeck.slides.filter((s) => s.selected !== false).length;
    $("slidesMeta").textContent = `${activeCount} slides`;
    parsedDeck.slides.forEach((s, i) => {
      const card = document.createElement("div");
      card.className = "mini-card";
      const head = document.createElement("div");
      head.className = "mini-card-head";
      const num = document.createElement("span");
      num.className = "meta-sm";
      num.textContent = String(i + 1).padStart(2, "0");
      const title = document.createElement("strong");
      title.textContent = s.title || `Slide ${i + 1}`;
      title.style.flex = "1";
      const tag = document.createElement("span");
      tag.className = "badge";
      tag.textContent = s.layout;
      head.append(num, title, tag);
      card.appendChild(head);
      if (s.notes) {
        const note = document.createElement("div");
        note.className = "meta-sm";
        note.textContent = s.notes.slice(0, 90);
        card.appendChild(note);
      }
      list.appendChild(card);
    });
  }

  function renderExcelPreview() {
    const tabs = $("excelSheetTabs");
    const wrap = $("excelTableWrap");
    if (!tabs || !wrap) return;
    tabs.replaceChildren();
    wrap.replaceChildren();
    const raw = ($("excelInput").value || "").trim();
    if (!raw) { $("excelMeta").textContent = "0 rows"; excelSheets = []; return; }
    const fakeName = excelMode === "jsonl" ? "data.jsonl" : excelMode === "md" ? "table.md" : "data.csv";
    try {
      excelSheets = __AP_MODS.dataImporters.fileToSheets(raw, fakeName);
    } catch (err) {
      excelSheets = [];
      $("excelMeta").textContent = `Error: ${err.message}`;
      return;
    }
    if (activeSheetIdx >= excelSheets.length) activeSheetIdx = 0;
    excelSheets.forEach((sh, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn" + (idx === activeSheetIdx ? " active" : "");
      b.textContent = `${sh.name} (${Math.max(0, sh.rows.length - 1)})`;
      b.addEventListener("click", () => { activeSheetIdx = idx; renderExcelPreview(); });
      tabs.appendChild(b);
    });
    const sh = excelSheets[activeSheetIdx];
    const rows = (sh && sh.rows) || [];
    $("excelMeta").textContent = `${excelSheets.length} sheet(s) · ${Math.max(0, rows.length - 1)} row(s)`;
    const tbl = document.createElement("table");
    tbl.className = "preview-tbl";
    const maxR = Math.min(rows.length, 15);
    for (let r = 0; r < maxR; r++) {
      const tr = document.createElement("tr");
      (rows[r] || []).forEach((c) => {
        const cell = document.createElement(r === 0 ? "th" : "td");
        const val = String(c == null ? "" : c);
        cell.textContent = val;
        if (r > 0 && $("optZero").checked && isProtectedCell(val)) {
          cell.className = "safe-text";
        }
        tr.appendChild(cell);
      });
      tbl.appendChild(tr);
    }
    wrap.appendChild(tbl);
  }

  function renderWordSummary() {
    const grid = $("wordStats");
    if (!grid) return;
    grid.replaceChildren();
    const blocks = __AP_MODS.parsers.parseMarkdownToBlocks(($("wordInput").value || "").trim());
    const counts = { heading: 0, math_block: 0, math_inline: 0, table: 0, code_block: 0 };
    blocks.forEach((b) => {
      if (b.type in counts) counts[b.type] += 1;
      if (Array.isArray(b.inlines)) b.inlines.forEach((n) => { if (n.type === "math_inline") counts.math_inline += 1; });
      if (b.type === "list") (b.items || []).forEach((it) => it.forEach((n) => { if (n.type === "math_inline") counts.math_inline += 1; }));
    });
    [
      [lang === "zh" ? "标题层级" : "Headings", counts.heading],
      [lang === "zh" ? "块级 OMML 公式" : "Display OMML", counts.math_block],
      [lang === "zh" ? "行内公式" : "Inline Math", counts.math_inline],
      [lang === "zh" ? "表格 & 代码块" : "Tables + Code", counts.table + counts.code_block],
    ].forEach(([lbl, num]) => {
      const tile = document.createElement("div");
      tile.className = "stat-tile";
      const n = document.createElement("div");
      n.className = "num";
      n.textContent = String(num);
      const l = document.createElement("div");
      l.className = "lbl";
      l.textContent = lbl;
      tile.append(n, l);
      grid.appendChild(tile);
    });
  }

  function renderSpecPreview() {
    const list = $("specList");
    if (!list) return;
    list.replaceChildren();
    try {
      parsedSpec = __AP_MODS.apiSpecParser.parseApiSpec($("specInput").value || SAMPLE_SPEC.openapi);
      $("specMeta").textContent = `${parsedSpec.format} · ${parsedSpec.title} v${parsedSpec.version} · ${parsedSpec.endpoints.length} endpoints`;
      parsedSpec.endpoints.forEach((e) => {
        const card = document.createElement("div");
        card.className = "mini-card";
        const head = document.createElement("div");
        head.className = "mini-card-head";
        const m = document.createElement("span");
        m.className = `badge badge-${String(e.method || "get").toLowerCase()}`;
        m.textContent = e.method;
        const p = document.createElement("code");
        p.textContent = e.path;
        p.style.fontWeight = "700";
        const s = document.createElement("span");
        s.className = "meta-sm";
        s.textContent = e.summary || "";
        head.append(m, p, s);
        card.appendChild(head);
        list.appendChild(card);
      });
    } catch (err) {
      parsedSpec = null;
      $("specMeta").textContent = `Parse error: ${err.message}`;
    }
  }

  function renderSchemaPreview() {
    const list = $("schemaList");
    if (!list) return;
    list.replaceChildren();
    try {
      parsedSchema = __AP_MODS.schemaParser.parseSchema($("schemaInput").value || SAMPLE_SCHEMA.mysql);
      $("schemaMeta").textContent = `${parsedSchema.format} · ${parsedSchema.tables.length} tables · ${parsedSchema.foreignKeys.length} FK`;
      parsedSchema.tables.forEach((tbl) => {
        const card = document.createElement("div");
        card.className = "mini-card";
        const head = document.createElement("div");
        head.className = "mini-card-head";
        const tag = document.createElement("span");
        tag.className = "badge badge-pro";
        tag.textContent = `${tbl.columns.length} cols`;
        const name = document.createElement("code");
        name.textContent = tbl.name;
        name.style.fontWeight = "700";
        const cmt = document.createElement("span");
        cmt.className = "meta-sm";
        cmt.textContent = tbl.comment || "";
        head.append(tag, name, cmt);
        card.appendChild(head);
        list.appendChild(card);
      });
    } catch (err) {
      parsedSchema = null;
      $("schemaMeta").textContent = `Parse error: ${err.message}`;
    }
  }

  function renderTypesPreview() {
    const list = $("typesList");
    if (!list) return;
    list.replaceChildren();
    try {
      parsedTypes = __AP_MODS.typeParser.parseTypes($("typesInput").value || SAMPLE_TYPES.jsonschema);
      $("typesMeta").textContent = `${parsedTypes.format} · ${parsedTypes.types.length} types · ${parsedTypes.relations.length} refs`;
      parsedTypes.types.forEach((tp) => {
        const card = document.createElement("div");
        card.className = "mini-card";
        const head = document.createElement("div");
        head.className = "mini-card-head";
        const tag = document.createElement("span");
        tag.className = "badge badge-pro";
        tag.textContent = `${tp.kind} · ${tp.fields.length}`;
        const name = document.createElement("code");
        name.textContent = tp.name;
        name.style.fontWeight = "700";
        const cmt = document.createElement("span");
        cmt.className = "meta-sm";
        cmt.textContent = tp.description || "";
        head.append(tag, name, cmt);
        card.appendChild(head);
        list.appendChild(card);
      });
    } catch (err) {
      parsedTypes = null;
      $("typesMeta").textContent = `Parse error: ${err.message}`;
    }
  }

  async function activateKey() {
    const input = $("licInput");
    const status = $("licStatus");
    const key = String((input && input.value) || "").trim();
    if (key.length < 8) {
      status.textContent = t("errShortKey");
      toast(t("errShortKey"), true);
      return;
    }
    status.textContent = "Checking Creem…";
    try {
      const res = await fetch(ACTIVATE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, instance_name: "AgentPulse Portable Suite" }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.status === "active" || data.activated === true || data.id)) {
        state.isPro = true;
        state.licenseKey = key;
        saveState();
        renderThemes();
        toast("Pro License Activated! Unlimited exports unlocked across all 5 engines.");
        return;
      }
      const msg = Array.isArray(data.message) ? data.message.join("; ") : (data.message || data.error || `HTTP ${res.status}`);
      status.textContent = msg;
      toast(msg, true);
    } catch (err) {
      const msg = `Network error: ${err.message}`;
      status.textContent = msg;
      toast(msg, true);
    }
  }

  function init() {
    if (typeof document === "undefined" || !$("slidesInput")) return;

    // Seed samples
    $("slidesInput").value = SAMPLE_SLIDES;
    $("excelInput").value = SAMPLE_EXCEL.csv;
    $("wordInput").value = SAMPLE_WORD;
    $("specInput").value = SAMPLE_SPEC.openapi;
    if ($("schemaInput")) $("schemaInput").value = SAMPLE_SCHEMA.mysql;
    if ($("typesInput")) $("typesInput").value = SAMPLE_TYPES.jsonschema;

    // Tab switching
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });

    // Honor URL hash (#slides, #excel, #word, #spec, #schema, #types)
    const h = String(window.location.hash || "").replace(/^#/, "");
    if (["slides", "excel", "word", "spec", "schema", "types"].includes(h)) activeTab = h;

    // Hide self-download links when opened locally from file://
    if (window.location.protocol === "file:") {
      const dlRow = $("portableDownloadLinks");
      if (dlRow) dlRow.hidden = true;
    }

    $("langToggle").addEventListener("click", () => {
      lang = lang === "zh" ? "en" : "zh";
      saveState();
      applyI18n();
    });

    // Live previews
    $("slidesInput").addEventListener("input", renderSlidesPreview);
    $("excelInput").addEventListener("input", renderExcelPreview);
    $("optZero").addEventListener("change", renderExcelPreview);
    $("wordInput").addEventListener("input", renderWordSummary);
    $("specInput").addEventListener("input", renderSpecPreview);
    if ($("schemaInput")) $("schemaInput").addEventListener("input", renderSchemaPreview);
    if ($("typesInput")) $("typesInput").addEventListener("input", renderTypesPreview);

    // Samples & local file opens
    $("slidesSampleBtn").addEventListener("click", () => { $("slidesInput").value = SAMPLE_SLIDES; renderSlidesPreview(); });
    $("slidesFileInput").addEventListener("change", async (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      $("slidesInput").value = await f.text(); renderSlidesPreview();
    });
    document.querySelectorAll("[data-excel-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        excelMode = btn.getAttribute("data-excel-sample");
        document.querySelectorAll("[data-excel-sample]").forEach((b) => b.classList.toggle("active", b === btn));
        $("excelInput").value = SAMPLE_EXCEL[excelMode];
        activeSheetIdx = 0;
        renderExcelPreview();
      });
    });
    $("excelFileInput").addEventListener("change", async (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const ext = (f.name.split(".").pop() || "").toLowerCase();
      excelMode = (ext === "json" || ext === "jsonl" || ext === "ndjson") ? "jsonl" : (ext === "md" ? "md" : "csv");
      $("excelInput").value = await f.text(); activeSheetIdx = 0; renderExcelPreview();
    });
    $("wordSampleBtn").addEventListener("click", () => { $("wordInput").value = SAMPLE_WORD; renderWordSummary(); });
    $("wordFileInput").addEventListener("change", async (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      $("wordInput").value = await f.text(); renderWordSummary();
    });
    document.querySelectorAll("[data-spec-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const kind = btn.getAttribute("data-spec-sample");
        document.querySelectorAll("[data-spec-sample]").forEach((b) => b.classList.toggle("active", b === btn));
        $("specInput").value = SAMPLE_SPEC[kind];
        renderSpecPreview();
      });
    });
    $("specFileInput").addEventListener("change", async (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      $("specInput").value = await f.text(); renderSpecPreview();
    });
    document.querySelectorAll("[data-schema-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const kind = btn.getAttribute("data-schema-sample");
        document.querySelectorAll("[data-schema-sample]").forEach((b) => b.classList.toggle("active", b === btn));
        $("schemaInput").value = SAMPLE_SCHEMA[kind];
        renderSchemaPreview();
      });
    });
    if ($("schemaFileInput")) {
      $("schemaFileInput").addEventListener("change", async (e) => {
        const f = e.target.files && e.target.files[0]; if (!f) return;
        $("schemaInput").value = await f.text(); renderSchemaPreview();
      });
    }
    document.querySelectorAll("[data-types-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const kind = btn.getAttribute("data-types-sample");
        document.querySelectorAll("[data-types-sample]").forEach((b) => b.classList.toggle("active", b === btn));
        $("typesInput").value = SAMPLE_TYPES[kind];
        renderTypesPreview();
      });
    });
    if ($("typesFileInput")) {
      $("typesFileInput").addEventListener("change", async (e) => {
        const f = e.target.files && e.target.files[0]; if (!f) return;
        $("typesInput").value = await f.text(); renderTypesPreview();
      });
    }

    // Slide templates & exports
    $("dlPptxBtn").addEventListener("click", () => {
      if (!canUse("slides").allowed) { toast(t("limitReached"), true); return; }
      const deck = __AP_MODS.slideParser.parseMarkdownToDeck($("slidesInput").value || SAMPLE_SLIDES);
      const outDeck = state.isPro ? deck : { ...deck, slides: deck.slides.slice(0, FREE_CAPS.slidesMax) };
      const bytes = __AP_MODS.pptxBuilder.buildPptxBytes(outDeck, { themeId: selectedTheme, includeNotes: $("optNotes").checked });
      downloadBlob(bytes, safeFile(deck.title, "slidesnap_deck") + ".pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation");
      recordUse("slides");
      toast(`Downloaded ${outDeck.slides.length}-slide native PowerPoint (.pptx).`);
    });
    $("dlSlidesMdBtn").addEventListener("click", () => {
      const deck = __AP_MODS.slideParser.parseMarkdownToDeck($("slidesInput").value || SAMPLE_SLIDES);
      downloadBlob(__AP_MODS.slideParser.deckToMarkdown(deck), safeFile(deck.title, "slidesnap_outline") + ".md", "text/markdown;charset=utf-8");
    });

    // Excel exports
    $("dlXlsxBtn").addEventListener("click", () => {
      if (!canUse("excel").allowed) { toast(t("limitReached"), true); return; }
      if (!excelSheets.length) { toast("No rows detected.", true); return; }
      const outSheets = state.isPro ? excelSheets : excelSheets.map((sh) => ({ ...sh, rows: sh.rows.slice(0, FREE_CAPS.rowsMax + 1) }));
      const bytes = __AP_MODS.xlsxBuilder.buildXlsxBytes(outSheets, {
        preserveLeadingZeros: $("optZero").checked,
        parseNumbers: $("optNum").checked,
        freezeHeader: $("optFreeze").checked,
      });
      downloadBlob(bytes, "tablesnap_safe_export.xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      recordUse("excel");
      toast(`Downloaded safe ${outSheets.length}-sheet Excel (.xlsx).`);
    });
    $("dlCsvBtn").addEventListener("click", () => {
      const sh = excelSheets[activeSheetIdx]; if (!sh) return;
      downloadBlob(__AP_MODS.tableExporters.buildCsvString(sh.rows), safeFile(sh.name, "table") + ".csv", "text/csv;charset=utf-8");
    });
    $("copyTsvBtn").addEventListener("click", async () => {
      const sh = excelSheets[activeSheetIdx]; if (!sh) return;
      try { await navigator.clipboard.writeText(__AP_MODS.tableExporters.buildTsvString(sh.rows)); toast("Copied TSV."); }
      catch { toast("Clipboard blocked; export CSV instead.", true); }
    });
    $("dlJsonBtn").addEventListener("click", () => {
      const sh = excelSheets[activeSheetIdx]; if (!sh) return;
      downloadBlob(__AP_MODS.tableExporters.buildJsonExport(sh.rows), safeFile(sh.name, "table") + ".json", "application/json;charset=utf-8");
    });

    // Word exports
    $("wordTplSelect").addEventListener("change", (e) => { wordTemplate = e.target.value; });
    $("dlDocxBtn").addEventListener("click", () => {
      if (!canUse("word").allowed) { toast(t("limitReached"), true); return; }
      const blocks = __AP_MODS.parsers.parseMarkdownToBlocks($("wordInput").value || SAMPLE_WORD);
      const title = (blocks.find((b) => b.type === "heading") || {}).text || "Chat2Office_Document";
      const conv = { title, platform: "AgentPulse Suite", blocks, messages: [{ id: "w1", role: "assistant", blocks }] };
      const bytes = __AP_MODS.docxBuilder.buildDocxBytes(conv, { template: state.isPro ? wordTemplate : "academic", includePrompts: false });
      downloadBlob(bytes, safeFile(title, "chat2office_doc") + ".docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
      recordUse("word");
      toast("Downloaded native Word (.docx) with editable OMML equations.");
    });
    $("dlWordMdBtn").addEventListener("click", () => {
      const blocks = __AP_MODS.parsers.parseMarkdownToBlocks($("wordInput").value || SAMPLE_WORD);
      const title = (blocks.find((b) => b.type === "heading") || {}).text || "Chat2Office_Document";
      const conv = { title, platform: "AgentPulse Suite", blocks, messages: [{ id: "w1", role: "assistant", blocks }] };
      downloadBlob(__AP_MODS.wordExporters.buildMarkdownExport(conv), safeFile(title, "chat2office") + ".md", "text/markdown;charset=utf-8");
    });
    $("dlWordPdfBtn").addEventListener("click", () => {
      const blocks = __AP_MODS.parsers.parseMarkdownToBlocks($("wordInput").value || SAMPLE_WORD);
      const title = (blocks.find((b) => b.type === "heading") || {}).text || "Chat2Office_Document";
      const conv = { title, platform: "AgentPulse Suite", blocks, messages: [{ id: "w1", role: "assistant", blocks }] };
      const html = __AP_MODS.wordExporters.buildPrintablePdfHtml(conv);
      const win = window.open("", "_blank");
      if (win) { win.document.write(html); win.document.close(); }
      else toast("Pop-up blocked — allow pop-ups or export .docx.", true);
    });

    // SpecSnap exports
    $("dlSpecDocxBtn").addEventListener("click", () => {
      if (!canUse("spec").allowed) { toast(t("limitReached"), true); return; }
      if (!parsedSpec) { toast("Fix API spec syntax first.", true); return; }
      const cap = state.isPro ? Infinity : FREE_CAPS.endpointsMax;
      const conv = __AP_MODS.apiSpecParser.specToDocxConversation(parsedSpec, __AP_MODS.parsers.parseMarkdownToBlocks, { maxEndpoints: cap });
      const bytes = __AP_MODS.docxBuilder.buildDocxBytes(conv, { template: "executive", includePrompts: false });
      downloadBlob(bytes, safeFile(parsedSpec.title, "api_spec") + ".docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
      recordUse("spec");
      toast(`Downloaded Word API specification (.docx).`);
    });
    $("dlSpecXlsxBtn").addEventListener("click", () => {
      if (!canUse("spec").allowed) { toast(t("limitReached"), true); return; }
      if (!parsedSpec) { toast("Fix API spec syntax first.", true); return; }
      const cap = state.isPro ? Infinity : FREE_CAPS.endpointsMax;
      const sheets = __AP_MODS.apiSpecParser.specToSheets(parsedSpec, { maxEndpoints: cap });
      const bytes = __AP_MODS.xlsxBuilder.buildXlsxBytes(sheets, { preserveLeadingZeros: true, parseNumbers: true, freezeHeader: true });
      downloadBlob(bytes, safeFile(parsedSpec.title, "api_qa_matrix") + ".xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      recordUse("spec");
      toast("Downloaded 4-sheet Excel API QA matrix (.xlsx).");
    });
    $("dlSpecMdBtn").addEventListener("click", () => {
      if (!parsedSpec) return;
      downloadBlob(__AP_MODS.apiSpecParser.specToMarkdown(parsedSpec), safeFile(parsedSpec.title, "api_spec") + ".md", "text/markdown;charset=utf-8");
    });

    // SchemaSnap exports
    if ($("dlSchemaDocxBtn")) {
      $("dlSchemaDocxBtn").addEventListener("click", () => {
        if (!canUse("schema").allowed) { toast(t("limitReached"), true); return; }
        if (!parsedSchema) { toast("Fix SQL / Prisma / DBML syntax first.", true); return; }
        const cap = state.isPro ? Infinity : FREE_CAPS.tablesMax;
        const conv = __AP_MODS.schemaParser.schemaToDocxConversation(parsedSchema, __AP_MODS.parsers.parseMarkdownToBlocks, { maxTables: cap });
        const bytes = __AP_MODS.docxBuilder.buildDocxBytes(conv, { template: "academic", includePrompts: false });
        downloadBlob(bytes, safeFile(parsedSchema.title, "data_dictionary") + ".docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
        recordUse("schema");
        toast("Downloaded Word Data Dictionary (.docx).");
      });
    }
    if ($("dlSchemaXlsxBtn")) {
      $("dlSchemaXlsxBtn").addEventListener("click", () => {
        if (!canUse("schema").allowed) { toast(t("limitReached"), true); return; }
        if (!parsedSchema) { toast("Fix SQL / Prisma / DBML syntax first.", true); return; }
        const cap = state.isPro ? Infinity : FREE_CAPS.tablesMax;
        const sheets = __AP_MODS.schemaParser.schemaToSheets(parsedSchema, { maxTables: cap });
        const bytes = __AP_MODS.xlsxBuilder.buildXlsxBytes(sheets, { preserveLeadingZeros: true, parseNumbers: true, freezeHeader: true });
        downloadBlob(bytes, safeFile(parsedSchema.title, "data_dictionary") + ".xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        recordUse("schema");
        toast("Downloaded 4-sheet Excel Data Dictionary (.xlsx).");
      });
    }
    if ($("dlSchemaMdBtn")) {
      $("dlSchemaMdBtn").addEventListener("click", () => {
        if (!parsedSchema) return;
        downloadBlob(__AP_MODS.schemaParser.schemaToMarkdown(parsedSchema), safeFile(parsedSchema.title, "data_dictionary") + ".md", "text/markdown;charset=utf-8");
      });
    }
    if ($("copySchemaMermaidBtn")) {
      $("copySchemaMermaidBtn").addEventListener("click", async () => {
        if (!parsedSchema) return;
        try { await navigator.clipboard.writeText(__AP_MODS.schemaParser.schemaToMermaidEr(parsedSchema)); toast("Copied Mermaid erDiagram."); }
        catch { toast("Clipboard blocked; export .md instead.", true); }
      });
    }

    // TypeSnap exports
    if ($("dlTypesDocxBtn")) {
      $("dlTypesDocxBtn").addEventListener("click", () => {
        if (!canUse("types").allowed) { toast(t("limitReached"), true); return; }
        if (!parsedTypes) { toast("Fix JSON Schema / TypeScript / Zod syntax first.", true); return; }
        const cap = state.isPro ? Infinity : FREE_CAPS.typesMax;
        const conv = __AP_MODS.typeParser.typesToDocxConversation(parsedTypes, __AP_MODS.parsers.parseMarkdownToBlocks, { maxTypes: cap });
        const bytes = __AP_MODS.docxBuilder.buildDocxBytes(conv, { template: "academic", includePrompts: false });
        downloadBlob(bytes, safeFile(parsedTypes.title, "types_spec") + ".docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
        recordUse("types");
        toast("Downloaded Word Field Spec (.docx).");
      });
    }
    if ($("dlTypesXlsxBtn")) {
      $("dlTypesXlsxBtn").addEventListener("click", () => {
        if (!canUse("types").allowed) { toast(t("limitReached"), true); return; }
        if (!parsedTypes) { toast("Fix JSON Schema / TypeScript / Zod syntax first.", true); return; }
        const cap = state.isPro ? Infinity : FREE_CAPS.typesMax;
        const sheets = __AP_MODS.typeParser.typesToSheets(parsedTypes, { maxTypes: cap });
        const bytes = __AP_MODS.xlsxBuilder.buildXlsxBytes(sheets, { preserveLeadingZeros: true, parseNumbers: true, freezeHeader: true });
        downloadBlob(bytes, safeFile(parsedTypes.title, "types_matrix") + ".xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        recordUse("types");
        toast("Downloaded 4-sheet Excel Field Matrix (.xlsx).");
      });
    }
    if ($("dlTypesMdBtn")) {
      $("dlTypesMdBtn").addEventListener("click", () => {
        if (!parsedTypes) return;
        downloadBlob(__AP_MODS.typeParser.typesToMarkdown(parsedTypes), safeFile(parsedTypes.title, "types_spec") + ".md", "text/markdown;charset=utf-8");
      });
    }
    if ($("copyTypesMermaidBtn")) {
      $("copyTypesMermaidBtn").addEventListener("click", async () => {
        if (!parsedTypes) return;
        try { await navigator.clipboard.writeText(__AP_MODS.typeParser.typesToMermaidClass(parsedTypes)); toast("Copied Mermaid classDiagram."); }
        catch { toast("Clipboard blocked; export .md instead.", true); }
      });
    }

    // License activation
    $("licActivateBtn").addEventListener("click", activateKey);

    applyI18n();
    switchTab(activeTab);
    renderExcelPreview();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }
})();
