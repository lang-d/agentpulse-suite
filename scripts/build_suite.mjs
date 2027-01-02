import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const WS = path.resolve(ROOT, "..");
const VERSION = "1.2.1";
const SITE_URL = "https://lang-d.github.io/agentpulse-suite";
const INDEXNOW_KEY = "8d4f2a9c7e1b46a39d0c5e8b2f1a7c34";
const BUNDLE_URL = "https://www.creem.io/product/prod_7CgK5zqZ88SZP57m7xjuJk";
const STORE_URL = "https://www.creem.io/stores/chat2office";

const MODULES = [
  { id: "omml", file: path.join(WS, "engine3_chat2office_ext/docs/app/omml.js"), imports: {} },
  { id: "parsers", file: path.join(WS, "engine3_chat2office_ext/docs/app/parsers.js"), imports: {} },
  { id: "docxBuilder", file: path.join(WS, "engine3_chat2office_ext/docs/app/docx_builder.js"), imports: { "./omml.js": "omml" } },
  { id: "wordExporters", file: path.join(WS, "engine3_chat2office_ext/docs/app/exporters.js"), imports: {} },
  { id: "dataUtils", file: path.join(WS, "engine4_tablesnap_ext/docs/app/data_utils.js"), imports: {} },
  { id: "dataImporters", file: path.join(WS, "engine4_tablesnap_ext/docs/app/data_importers.js"), imports: {} },
  { id: "xlsxBuilder", file: path.join(WS, "engine4_tablesnap_ext/docs/app/xlsx_builder.js"), imports: { "./data_utils.js": "dataUtils" } },
  { id: "tableExporters", file: path.join(WS, "engine4_tablesnap_ext/docs/app/exporters.js"), imports: {} },
  { id: "zipBuilder", file: path.join(WS, "engine5_slidesnap_ext/docs/app/zip_builder.js"), imports: {} },
  { id: "slideParser", file: path.join(WS, "engine5_slidesnap_ext/docs/app/slide_parser.js"), imports: {} },
  { id: "pptxBuilder", file: path.join(WS, "engine5_slidesnap_ext/docs/app/pptx_builder.js"), imports: { "./zip_builder.js": "zipBuilder", "./slide_parser.js": "slideParser" } },
  { id: "apiSpecParser", file: path.join(WS, "engine8_specsnap/docs/app/api_spec_parser.js"), imports: {} },
  { id: "schemaParser", file: path.join(WS, "engine11_schemasnap/src/schema_parser.js"), imports: {} },
  { id: "typeParser", file: path.join(WS, "engine12_typesnap/src/type_parser.js"), imports: {} },
];

function wrapModule(mod) {
  let code = fs.readFileSync(mod.file, "utf8");
  // Rewrite static ES imports to local __AP_MODS references
  code = code.replace(/^\s*import\s*\{([^}]+)\}\s*from\s*["']([^"']+)["'];?\s*$/gm, (_, names, spec) => {
    const depId = mod.imports[spec];
    if (!depId) throw new Error(`Unmapped import ${spec} in ${mod.id}`);
    return `const { ${names.trim()} } = __AP_MODS.${depId};`;
  });
  const exports = [];
  code = code.replace(/^\s*export\s+function\s+([A-Za-z0-9_]+)\s*\(/gm, (_, name) => {
    exports.push(name);
    return `function ${name}(`;
  });
  code = code.replace(/^\s*export\s+const\s+([A-Za-z0-9_]+)\s*=/gm, (_, name) => {
    exports.push(name);
    return `const ${name} =`;
  });
  if (/^\s*export\s/m.test(code)) {
    throw new Error(`Unhandled export syntax remaining in ${mod.id}`);
  }
  return `__AP_MODS.${mod.id} = (function () {\n${code}\nreturn { ${exports.join(", ")} };\n})();\n`;
}

function escapeInlineScript(js) {
  return js.replace(/<\/script>/gi, "<\\/script>");
}

function buildAppBodyHtml() {
  return `
<div class="ny27-bar" style="background:linear-gradient(90deg,#7c2d12,#b45309,#0f766e);color:#fff;font:600 12.5px/1.35 system-ui,-apple-system,sans-serif;text-align:center;padding:8px 14px;">🎉 New Year 2027 Price Drop (ends Jan 6 · max 25): <strong style="color:#fde68a;">$14.90</strong> All-Access 6-Tool Pro (tax incl.) · Extra 20% off w/ <code style="background:rgba(255,255,255,.22);padding:2px 6px;border-radius:4px;font-weight:800;letter-spacing:.4px;">NEWYEAR27</code> → <strong style="color:#fde68a;">$11.92</strong> · <a href="${BUNDLE_URL}" target="_blank" rel="noopener" style="color:#fef08a;text-decoration:underline;font-weight:700;">Claim offer →</a></div>
<header class="topbar">
  <div class="topbar-inner">
    <a class="brand" href="#slides">
      <span class="brand-mark">AP</span>
      <span class="brand-text">
        <strong>AgentPulse Portable Suite v${VERSION}</strong>
        <span data-i18n="brandSub">Zero-Install Local Office &amp; API Toolkit</span>
      </span>
    </a>
    <div class="top-actions">
      <span class="pill-offline" data-i18n="offlinePill">100% Local Processing · No Uploads</span>
      <button type="button" class="lang-btn" id="langToggle" data-i18n="langLabel">中文</button>
      <a class="cta-top" href="${BUNDLE_URL}" target="_blank" rel="noopener" data-i18n="topCta">Pro $11.92 w/ NEWYEAR27</a>
    </div>
  </div>
</header>

<main class="wrap">
  <section class="hero-strip">
    <div>
      <h1 data-i18n="heroTitle">Six Zero-Dependency Office Engines. One Portable HTML File.</h1>
      <p data-i18n="heroDesc">Runs straight inside your browser or offline from a USB drive — no browser extension install, no server uploads, no monthly subscription.</p>
    </div>
    <div class="hero-badges">
      <span class="quota-pill" id="quotaBadge">Free today</span>
      <span id="portableDownloadLinks" class="btn-group">
        <a class="btn-dl-portable" href="./AgentPulse_Portable_Suite_v${VERSION}.html" download="AgentPulse_Portable_Suite_v${VERSION}.html" data-i18n="dlPortable">Download Offline HTML</a>
        <a class="btn" href="https://github.com/lang-d/agentpulse-suite/releases/latest" target="_blank" rel="noopener" data-i18n="dlZip">Download ZIP + CLI</a>
      </span>
    </div>
  </section>

  <nav class="tabs" aria-label="AgentPulse Tools">
    <button type="button" class="tab-card active" data-tab="slides">
      <strong data-i18n="tabSlidesTitle">SlideSnap · PPTX</strong>
      <span data-i18n="tabSlidesSub">Markdown / AI → Editable PowerPoint</span>
    </button>
    <button type="button" class="tab-card" data-tab="excel">
      <strong data-i18n="tabExcelTitle">TableSnap · XLSX</strong>
      <span data-i18n="tabExcelSub">CSV / JSONL / MD → Safe Excel</span>
    </button>
    <button type="button" class="tab-card" data-tab="word">
      <strong data-i18n="tabWordTitle">Chat2Office · DOCX</strong>
      <span data-i18n="tabWordSub">AI Chat &amp; LaTeX → Word OMML</span>
    </button>
    <button type="button" class="tab-card" data-tab="spec">
      <strong data-i18n="tabSpecTitle">SpecSnap · API Docs</strong>
      <span data-i18n="tabSpecSub">OpenAPI / Postman → Word &amp; Excel</span>
    </button>
    <button type="button" class="tab-card" data-tab="schema">
      <strong data-i18n="tabSchemaTitle">SchemaSnap · DB Dict</strong>
      <span data-i18n="tabSchemaSub">SQL / Prisma / DBML → Word &amp; Excel</span>
    </button>
    <button type="button" class="tab-card" data-tab="types">
      <strong data-i18n="tabTypesTitle">TypeSnap · Type Spec</strong>
      <span data-i18n="tabTypesSub">JSON Schema / TS / Zod → Word &amp; Excel</span>
    </button>
  </nav>

  <!-- SLIDES PANEL -->
  <section class="panel active" data-panel="slides">
    <div class="grid-2">
      <div>
        <div class="toolbar">
          <label class="field-label" for="slidesInput" data-i18n="slidesLabel">Markdown Deck Outline</label>
          <div class="btn-group">
            <button type="button" class="btn" id="slidesSampleBtn" data-i18n="sampleBtn">Load Sample</button>
            <label class="btn file-btn"><span data-i18n="uploadBtn">Open Local File</span><input type="file" id="slidesFileInput" accept=".md,.txt"></label>
          </div>
        </div>
        <textarea class="editor" id="slidesInput" spellcheck="false"></textarea>
        <div class="theme-grid" id="themePicker"></div>
        <div class="opts-row">
          <label><input type="checkbox" id="optNotes" checked> <span data-i18n="optNotes">Include Speaker Notes</span></label>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-primary" id="dlPptxBtn" data-i18n="dlPptx">Export Native .pptx</button>
          <button type="button" class="btn" id="dlSlidesMdBtn" data-i18n="dlMd">Export .md</button>
        </div>
      </div>
      <div class="side-box">
        <div class="side-head">
          <strong data-i18n="slidesPreview">Detected Slides</strong>
          <span class="meta-sm" id="slidesMeta">0 slides</span>
        </div>
        <div class="preview-list" id="slidesPreviewList"></div>
      </div>
    </div>
  </section>

  <!-- EXCEL PANEL -->
  <section class="panel" data-panel="excel">
    <div class="grid-2">
      <div>
        <div class="toolbar">
          <label class="field-label" for="excelInput" data-i18n="excelLabel">CSV / TSV / JSONL / Markdown Table</label>
          <div class="btn-group">
            <button type="button" class="btn active" data-excel-sample="csv">CSV</button>
            <button type="button" class="btn" data-excel-sample="jsonl">JSONL</button>
            <button type="button" class="btn" data-excel-sample="md">MD</button>
            <label class="btn file-btn"><span data-i18n="uploadBtn">Open Local File</span><input type="file" id="excelFileInput" accept=".csv,.tsv,.json,.jsonl,.ndjson,.md,.txt"></label>
          </div>
        </div>
        <textarea class="editor" id="excelInput" spellcheck="false"></textarea>
        <div class="opts-row">
          <label><input type="checkbox" id="optZero" checked> <span data-i18n="optZero">Protect Leading Zeros &amp; 12+ Digit IDs</span></label>
          <label><input type="checkbox" id="optNum" checked> <span data-i18n="optNum">Parse Numbers / Currency / %</span></label>
          <label><input type="checkbox" id="optFreeze" checked> <span data-i18n="optFreeze">Freeze Header Row</span></label>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-primary" id="dlXlsxBtn" data-i18n="dlXlsx">Export Safe .xlsx</button>
          <button type="button" class="btn" id="dlCsvBtn" data-i18n="dlCsv">CSV (UTF-8 BOM)</button>
          <button type="button" class="btn" id="copyTsvBtn" data-i18n="copyTsv">Copy TSV</button>
          <button type="button" class="btn" id="dlJsonBtn" data-i18n="dlJson">JSON</button>
        </div>
      </div>
      <div class="side-box">
        <div class="side-head">
          <strong data-i18n="excelPreview">Safe Excel Preview</strong>
          <span class="meta-sm" id="excelMeta">0 rows</span>
        </div>
        <div class="btn-group" id="excelSheetTabs" style="margin-bottom:8px;"></div>
        <div class="tbl-wrap" id="excelTableWrap"></div>
      </div>
    </div>
  </section>

  <!-- WORD PANEL -->
  <section class="panel" data-panel="word">
    <div class="grid-2">
      <div>
        <div class="toolbar">
          <label class="field-label" for="wordInput" data-i18n="wordLabel">AI Response / Technical Markdown (with $LaTeX$)</label>
          <div class="btn-group">
            <button type="button" class="btn" id="wordSampleBtn" data-i18n="sampleBtn">Load Sample</button>
            <label class="btn file-btn"><span data-i18n="uploadBtn">Open Local File</span><input type="file" id="wordFileInput" accept=".md,.txt"></label>
          </div>
        </div>
        <textarea class="editor" id="wordInput" spellcheck="false"></textarea>
        <div class="opts-row">
          <label>Template:
            <select id="wordTplSelect" class="btn">
              <option value="academic">Academic (Free)</option>
              <option value="executive">Executive (Pro)</option>
              <option value="compact">Compact (Pro)</option>
            </select>
          </label>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-primary" id="dlDocxBtn" data-i18n="dlDocx">Export Editable .docx (OMML)</button>
          <button type="button" class="btn" id="dlWordMdBtn" data-i18n="dlMd">Export .md</button>
          <button type="button" class="btn" id="dlWordPdfBtn" data-i18n="dlPdfHtml">Print / PDF View</button>
        </div>
      </div>
      <div class="side-box">
        <div class="side-head">
          <strong data-i18n="wordPreview">Parsed Structure Summary</strong>
          <span class="badge badge-pro">OMML Math</span>
        </div>
        <div class="stat-grid" id="wordStats"></div>
      </div>
    </div>
  </section>

  <!-- SPECSNAP PANEL -->
  <section class="panel" data-panel="spec">
    <div class="grid-2">
      <div>
        <div class="toolbar">
          <label class="field-label" for="specInput" data-i18n="specLabel">OpenAPI 3.x (JSON/YAML), Swagger 2.0, or Postman v2.1</label>
          <div class="btn-group">
            <button type="button" class="btn active" data-spec-sample="openapi">OpenAPI JSON</button>
            <button type="button" class="btn" data-spec-sample="yaml">YAML</button>
            <button type="button" class="btn" data-spec-sample="postman">Postman</button>
            <label class="btn file-btn"><span data-i18n="uploadBtn">Open Local File</span><input type="file" id="specFileInput" accept=".json,.yaml,.yml,.txt"></label>
          </div>
        </div>
        <textarea class="editor" id="specInput" spellcheck="false"></textarea>
        <div class="action-bar">
          <button type="button" class="btn btn-primary" id="dlSpecDocxBtn" data-i18n="dlSpecDocx">Export Word API Spec (.docx)</button>
          <button type="button" class="btn btn-emerald" id="dlSpecXlsxBtn" data-i18n="dlSpecXlsx">Export 4-Sheet Excel QA (.xlsx)</button>
          <button type="button" class="btn" id="dlSpecMdBtn" data-i18n="dlMd">Export .md</button>
        </div>
      </div>
      <div class="side-box">
        <div class="side-head">
          <strong data-i18n="specPreview">Parsed API Endpoints</strong>
          <span class="meta-sm" id="specMeta">0 endpoints</span>
        </div>
        <div class="preview-list" id="specList"></div>
      </div>
    </div>
  </section>

  <!-- SCHEMASNAP PANEL -->
  <section class="panel" data-panel="schema">
    <div class="grid-2">
      <div>
        <div class="toolbar">
          <label class="field-label" for="schemaInput" data-i18n="schemaLabel">SQL DDL (MySQL/PG/SQLite), Prisma schema, or DBML</label>
          <div class="btn-group">
            <button type="button" class="btn active" data-schema-sample="mysql">MySQL</button>
            <button type="button" class="btn" data-schema-sample="postgres">PostgreSQL</button>
            <button type="button" class="btn" data-schema-sample="prisma">Prisma</button>
            <button type="button" class="btn" data-schema-sample="dbml">DBML</button>
            <label class="btn file-btn"><span data-i18n="uploadBtn">Open Local File</span><input type="file" id="schemaFileInput" accept=".sql,.prisma,.dbml,.txt"></label>
          </div>
        </div>
        <textarea class="editor" id="schemaInput" spellcheck="false"></textarea>
        <div class="action-bar">
          <button type="button" class="btn btn-primary" id="dlSchemaDocxBtn" data-i18n="dlSchemaDocx">Export Word Data Dictionary (.docx)</button>
          <button type="button" class="btn btn-emerald" id="dlSchemaXlsxBtn" data-i18n="dlSchemaXlsx">Export 4-Sheet Excel Dict (.xlsx)</button>
          <button type="button" class="btn" id="dlSchemaMdBtn" data-i18n="dlMd">Export .md</button>
          <button type="button" class="btn" id="copySchemaMermaidBtn" data-i18n="copyMermaid">Copy Mermaid ER</button>
        </div>
      </div>
      <div class="side-box">
        <div class="side-head">
          <strong data-i18n="schemaPreview">Parsed Database Tables</strong>
          <span class="meta-sm" id="schemaMeta">0 tables</span>
        </div>
        <div class="preview-list" id="schemaList"></div>
      </div>
    </div>
  </section>

  <!-- TYPESNAP PANEL -->
  <section class="panel" data-panel="types">
    <div class="grid-2">
      <div>
        <div class="toolbar">
          <label class="field-label" for="typesInput" data-i18n="typesLabel">JSON Schema (Draft-07/2020-12), TypeScript interfaces/enums, or Zod</label>
          <div class="btn-group">
            <button type="button" class="btn active" data-types-sample="jsonschema">JSON Schema</button>
            <button type="button" class="btn" data-types-sample="typescript">TypeScript</button>
            <button type="button" class="btn" data-types-sample="zod">Zod</button>
            <label class="btn file-btn"><span data-i18n="uploadBtn">Open Local File</span><input type="file" id="typesFileInput" accept=".json,.ts,.tsx,.txt"></label>
          </div>
        </div>
        <textarea class="editor" id="typesInput" spellcheck="false"></textarea>
        <div class="action-bar">
          <button type="button" class="btn btn-primary" id="dlTypesDocxBtn" data-i18n="dlTypesDocx">Export Word Field Spec (.docx)</button>
          <button type="button" class="btn btn-emerald" id="dlTypesXlsxBtn" data-i18n="dlTypesXlsx">Export 4-Sheet Excel Matrix (.xlsx)</button>
          <button type="button" class="btn" id="dlTypesMdBtn" data-i18n="dlMd">Export .md</button>
          <button type="button" class="btn" id="copyTypesMermaidBtn" data-i18n="copyClassMermaid">Copy Mermaid Class</button>
        </div>
      </div>
      <div class="side-box">
        <div class="side-head">
          <strong data-i18n="typesPreview">Parsed Types &amp; Schemas</strong>
          <span class="meta-sm" id="typesMeta">0 types</span>
        </div>
        <div class="preview-list" id="typesList"></div>
      </div>
    </div>
  </section>

  <!-- UNIFIED LICENSE -->
  <section class="license-card">
    <div class="license-grid">
      <div>
        <h2 data-i18n="licTitle">One Lifetime Key Unlocks All 6 Tools (Web, Portable HTML, VS Code, Edge &amp; Firefox)</h2>
        <p data-i18n="licDesc">Free tier lets you test real exports every day with zero sign-up. Need unlimited decks, rows, endpoints, tables, types, and all Pro themes? Grab the All-Access Pro Bundle ($14.90 once, $11.92 w/ NEWYEAR27 until Jan 6 · tax included · 14-day full refund · Cards, Apple Pay &amp; Alipay — SpecSnap, SchemaSnap &amp; TypeSnap included).</p>
        <div class="single-links">
          <span data-i18n="singlePrefix">Or buy one tool individually:</span>
          <a href="https://www.creem.io/product/prod_6ISWKwTudwTnpB5vGsYQwN" target="_blank" rel="noopener">Chat2Office ($4.90)</a>
          <a href="https://www.creem.io/product/prod_79DNaxPBOszkiGXMWEFqNv" target="_blank" rel="noopener">TableSnap ($6.90)</a>
          <a href="https://www.creem.io/product/prod_2MrXJfu2EbZ429RIB7BkLB" target="_blank" rel="noopener">SlideSnap ($7.90)</a>
          <a href="${BUNDLE_URL}" target="_blank" rel="noopener">All-Access + SpecSnap + SchemaSnap + TypeSnap ($14.90)</a>
        </div>
      </div>
      <div>
        <div class="key-row">
          <input type="text" id="licInput" data-i18n-ph="licPlaceholder" placeholder="Enter Creem License Key">
          <button type="button" class="btn btn-primary" id="licActivateBtn" data-i18n="licActivate">Activate Pro Key</button>
          <a class="btn btn-emerald" href="${BUNDLE_URL}" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center;" data-i18n="licBuy">Get Bundle — $14.90 Once</a>
        </div>
        <div class="meta-sm" id="licStatus" style="margin-top:6px;"></div>
      </div>
    </div>
  </section>

  <section class="seo-band">
    <article class="seo-card">
      <h3 data-i18n="card1Title">IT-Friendly &amp; Air-Gapped Ready</h3>
      <p data-i18n="card1Desc">Works inside locked-down corporate, finance, legal, and school laptops where extensions and cloud converters are blocked.</p>
    </article>
    <article class="seo-card">
      <h3 data-i18n="card2Title">Zero Data Corruption</h3>
      <p data-i18n="card2Desc">TableSnap preserves leading-zero SKUs and 18-digit order IDs. Chat2Office outputs native editable Word OMML equations.</p>
    </article>
    <article class="seo-card">
      <h3 data-i18n="card3Title">One-Time Pricing, No SaaS Lock-In</h3>
      <p data-i18n="card3Desc">Replace monthly cloud subscriptions with a single $14.90 lifetime license across Portable HTML, Edge/Firefox, and VS Code.</p>
    </article>
  </section>

  <footer>
    <span>AgentPulse Studio · Local-first Office &amp; API Suite</span>
    <a href="https://slidesnap.doushahelp.win/" target="_blank" rel="noopener">SlideSnap</a>
    <a href="https://tablesnap.doushahelp.win/" target="_blank" rel="noopener">TableSnap</a>
    <a href="https://chat2office.doushahelp.win/" target="_blank" rel="noopener">Chat2Office</a>
    <a href="https://lang-d.github.io/specsnap/" target="_blank" rel="noopener">SpecSnap</a>
    <a href="https://lang-d.github.io/schemasnap/" target="_blank" rel="noopener">SchemaSnap</a>
    <a href="https://lang-d.github.io/typesnap/" target="_blank" rel="noopener">TypeSnap</a>
    <a href="${STORE_URL}" target="_blank" rel="noopener">Storefront</a>
    <a href="https://github.com/lang-d/agentpulse-suite" target="_blank" rel="noopener">GitHub</a>
    <a href="https://lang-d.github.io/agentpulse-suite/offline-office-suite-zh.html">中文说明</a>
  </footer>
</main>
<div class="toast" id="apToast" hidden></div>
`;
}

function buildJsonLd(title, desc, url, isZh) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: title,
        description: desc,
        url,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Windows, macOS, Linux, Web Browser (Offline HTML)",
        inLanguage: isZh ? "zh-CN" : "en",
        offers: [
          { "@type": "Offer", price: "0", priceCurrency: "USD", name: "Free Daily Tier" },
          { "@type": "Offer", price: "14.90", priceCurrency: "USD", name: "All-Access Pro Lifetime Bundle", url: BUNDLE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: isZh ? [
          { "@type": "Question", name: "真的可以不联网、不装插件直接使用吗？", acceptedAnswer: { "@type": "Answer", text: "可以。下载单文件 AgentPulse_Portable_Suite_v1.2.1.html 后双击即可在任何现代浏览器中离线运行，所有 PPTX、XLSX 和 DOCX 均在本机内存生成，零外部 CDN，零文档上传。" } },
          { "@type": "Question", name: "一个永久授权码能用在哪些端？", acceptedAnswer: { "@type": "Answer", text: "$14.90 全家桶永久买断码（用码 NEWYEAR27 折后 $11.92）可同时解锁本离线 HTML 套件、在线网页版、Edge/Firefox 浏览器扩展及 VS Code 扩展的全部 6 大工具。" } },
        ] : [
          { "@type": "Question", name: "Does this really work offline without installing an extension?", acceptedAnswer: { "@type": "Answer", text: "Yes. Download the single AgentPulse_Portable_Suite_v1.2.1.html file and double-click it in any modern browser. All PPTX, XLSX, and DOCX files compile locally in memory with zero CDN requests and zero file uploads." } },
          { "@type": "Question", name: "What does the $14.90 lifetime license cover?", acceptedAnswer: { "@type": "Answer", text: "One Creem license key unlocks unlimited exports across SlideSnap, TableSnap, Chat2Office, SpecSnap, SchemaSnap, and TypeSnap on this Portable Suite, Web apps, Edge/Firefox extensions, and VS Code." } },
        ],
      },
    ],
  });
}

function buildHtmlPage({ title, desc, canonical, lang = "en", css, bundleJs, uiJs, notice = "" }) {
  const isZh = lang === "zh-CN";
  const noticeBar = notice
    ? `<div style="max-width:1240px;margin:10px auto 0;padding:8px 20px 0;"><div style="background:#eff6ff;border:1px solid #bfdbfe;color:#1e3a8a;border-radius:8px;padding:8px 12px;font-size:12.5px;">${notice}</div></div>`
    : "";
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${SITE_URL}/assets/screenshot_01_hero_1280x800.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${SITE_URL}/assets/screenshot_01_hero_1280x800.png">
  <script type="application/ld+json">${buildJsonLd(title, desc, canonical, isZh)}</script>
  <style>${css}</style>
</head>
<body>
${noticeBar}
${buildAppBodyHtml()}
<script>
const __AP_MODS = Object.create(null);
${escapeInlineScript(bundleJs)}
</script>
<script>
${escapeInlineScript(uiJs)}
</script>
</body>
</html>
`;
}

function ensureDir(p) { fs.mkdirSync(p, { recursive: true }); }

function main() {
  const distDir = path.join(ROOT, "dist");
  const docsDir = path.join(ROOT, "docs");
  const cliLib = path.join(ROOT, "cli/lib");
  ensureDir(distDir);
  ensureDir(docsDir);
  ensureDir(cliLib);

  // Copy clean ESM modules for standalone Node CLI
  for (const mod of MODULES) {
    fs.copyFileSync(mod.file, path.join(cliLib, `${mod.id}.js`));
  }
  // Fix internal imports in cli/lib copies to match renamed filenames
  const remap = {
    "./omml.js": "./omml.js",
    "./data_utils.js": "./dataUtils.js",
    "./zip_builder.js": "./zipBuilder.js",
    "./slide_parser.js": "./slideParser.js",
  };
  for (const mod of MODULES) {
    const dest = path.join(cliLib, `${mod.id}.js`);
    let code = fs.readFileSync(dest, "utf8");
    for (const [from, to] of Object.entries(remap)) {
      code = code.replaceAll(`"${from}"`, `"${to}"`).replaceAll(`'${from}'`, `'${to}'`);
    }
    fs.writeFileSync(dest, code, "utf8");
  }

  const bundleJs = MODULES.map(wrapModule).join("\n");
  const css = fs.readFileSync(path.join(ROOT, "src/suite.css"), "utf8");
  const uiJs = fs.readFileSync(path.join(ROOT, "src/suite_ui.js"), "utf8");

  // 1. Standalone single-file portable HTML
  const portableName = `AgentPulse_Portable_Suite_v${VERSION}.html`;
  const mainHtml = buildHtmlPage({
    title: "AgentPulse Portable Suite — Offline Markdown to PPTX, Excel, Word OMML, OpenAPI & SQL Data Dictionary",
    desc: "Zero-install single-file HTML toolkit that converts Markdown, AI chats with LaTeX equations, CSV/JSONL, OpenAPI/Swagger/Postman specs, and SQL DDL/Prisma/DBML schemas into native .pptx, .xlsx, and .docx locally in your browser.",
    canonical: `${SITE_URL}/`,
    lang: "en",
    css,
    bundleJs,
    uiJs,
  });
  const portablePath = path.join(distDir, portableName);
  fs.writeFileSync(portablePath, mainHtml, "utf8");
  fs.writeFileSync(path.join(docsDir, portableName), mainHtml, "utf8");
  fs.writeFileSync(path.join(docsDir, "index.html"), mainHtml, "utf8");

  // 2. SEO landing pages (each opens straight to the relevant working tool!)
  const seoPages = [
    {
      slug: "offline-markdown-to-powerpoint.html",
      lang: "en",
      hash: "#slides",
      title: "Offline Markdown to PowerPoint (.pptx) Generator — No Install, No Upload | AgentPulse",
      desc: "Convert Markdown outlines and AI answers into native editable 16:9 PowerPoint (.pptx) decks with tables, KPI cards, and speaker notes entirely offline.",
      notice: "Focused Tool: <strong>Offline Markdown → PowerPoint (.pptx)</strong>. Download this single HTML file to run on locked-down office laptops with zero server uploads. <a href=\"./#slides\">Jump to PPTX tab →</a>",
    },
    {
      slug: "offline-csv-json-to-excel.html",
      lang: "en",
      hash: "#excel",
      title: "Offline CSV & JSONL to Excel (.xlsx) Converter — Keep Leading Zeros | AgentPulse",
      desc: "Safely convert CSV, TSV, nested JSONL, and Markdown tables into multi-sheet Excel (.xlsx) without losing leading-zero SKUs or 18-digit order IDs.",
      notice: "Focused Tool: <strong>Offline CSV / JSONL → Safe Excel (.xlsx)</strong>. Cells highlighted in yellow stay exact text strings so Excel never strips zeros. <a href=\"./#excel\">Jump to Excel tab →</a>",
    },
    {
      slug: "offline-ai-chat-latex-to-word.html",
      lang: "en",
      hash: "#word",
      title: "Offline AI Chat & LaTeX to Word (.docx) Editable OMML Equations | AgentPulse",
      desc: "Export ChatGPT, Claude, Gemini, or DeepSeek Markdown responses containing LaTeX math straight into native editable Word OMML equations offline.",
      notice: "Focused Tool: <strong>Offline AI Chat &amp; LaTeX → Word (.docx)</strong>. Outputs native double-click editable OMML equations, never blurry screenshots. <a href=\"./#word\">Jump to Word tab →</a>",
    },
    {
      slug: "offline-openapi-swagger-to-word-excel.html",
      lang: "en",
      hash: "#spec",
      title: "Offline OpenAPI, Swagger & Postman to Word (.docx) & Excel (.xlsx) | AgentPulse",
      desc: "Turn OpenAPI 3.x (JSON/YAML), Swagger 2.0, and Postman v2.1 collections into editable Word API specs and 4-sheet Excel QA matrices completely offline.",
      notice: "Focused Tool: <strong>Offline OpenAPI / Swagger / Postman → Word &amp; 4-Sheet Excel</strong>. Ideal for client handover packs and QA sign-off sheets. <a href=\"./#spec\">Jump to API Docs tab →</a>",
    },
    {
      slug: "offline-sql-to-word-excel-data-dictionary.html",
      lang: "en",
      hash: "#schema",
      title: "Offline SQL DDL, Prisma & DBML to Word (.docx) & Excel (.xlsx) Data Dictionary | AgentPulse",
      desc: "Turn MySQL, PostgreSQL, SQLite CREATE TABLE DDL, Prisma schema.prisma, and DBML files into editable Word data dictionaries, 4-sheet Excel workbooks, and Mermaid erDiagram offline.",
      notice: "Focused Tool: <strong>Offline SQL / Prisma / DBML → Word &amp; 4-Sheet Excel Data Dictionary + Mermaid ER</strong>. Zero database upload required. <a href=\"./#schema\">Jump to DB Dict tab →</a>",
    },
    {
      slug: "offline-json-schema-typescript-zod-to-word-excel.html",
      lang: "en",
      hash: "#types",
      title: "Offline JSON Schema, TypeScript & Zod to Word (.docx) & Excel (.xlsx) | AgentPulse",
      desc: "Convert JSON Schema Draft-07/2020-12, TypeScript interfaces/enums, and Zod schemas into editable Word field specs, 4-sheet Excel matrices, and Mermaid classDiagram offline.",
      notice: "Focused Tool: <strong>Offline JSON Schema / TypeScript / Zod → Word &amp; 4-Sheet Excel Field Matrix + Mermaid Class</strong>. Zero uploads. <a href=\"./#types\">Jump to Type Spec tab →</a>",
    },
    {
      slug: "offline-office-suite-zh.html",
      lang: "zh-CN",
      hash: "#slides",
      title: "离线免安装办公转换套件 — Markdown转PPT、CSV转Excel防丢零、DeepSeek转Word公式、Swagger与SQL数据字典 | AgentPulse",
      desc: "单文件 HTML 离线运行，内网电脑无需装插件、无需上传文件：支持 Markdown/AI 转原生可编辑 PPTX、CSV/JSONL 转防丢前导零 XLSX、LaTeX 转 Word 可编辑公式、OpenAPI/Postman 转 Word 与 Excel、SQL/Prisma/DBML 转数据库设计说明书与 Mermaid ER。",
      notice: "中文专页：<strong>100% 本地离线单文件 HTML 套件（五合一）</strong>。点击右上角「中文」或直接使用下方 5 个工具选项卡，支持下载本地离线版在公司/高校内网电脑双击即用。",
    },
  ];

  for (const p of seoPages) {
    const html = buildHtmlPage({
      title: p.title,
      desc: p.desc,
      canonical: `${SITE_URL}/${p.slug}`,
      lang: p.lang,
      css,
      bundleJs,
      uiJs: uiJs.replace(
        'if (["slides", "excel", "word", "spec", "schema", "types"].includes(h)) activeTab = h;',
        `if (["slides", "excel", "word", "spec", "schema", "types"].includes(h)) activeTab = h; else activeTab = "${p.hash.slice(1)}";`
      ) + (p.lang === "zh-CN" ? '\n(function(){ try { if(!localStorage.getItem("agentpulse_suite_state_v1")){ const b=document.getElementById("langToggle"); if(b && b.textContent==="中文") b.click(); } } catch(e){} })();\n' : ""),
      notice: p.notice,
    });
    fs.writeFileSync(path.join(docsDir, p.slug), html, "utf8");
  }

  // 3. SEO infra files
  fs.writeFileSync(path.join(docsDir, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, "utf8");
  fs.writeFileSync(path.join(docsDir, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`, "utf8");
  const urls = [`${SITE_URL}/`, ...seoPages.map((p) => `${SITE_URL}/${p.slug}`)];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(docsDir, "sitemap.xml"), sitemap, "utf8");
  fs.writeFileSync(
    path.join(docsDir, "README.md"),
    `# AgentPulse Portable Suite\n\nLive suite & downloads: ${SITE_URL}/\n\nAll-Access Pro Bundle ($14.90 one-time, $11.92 w/ NEWYEAR27): ${BUNDLE_URL}\n`,
    "utf8"
  );

  // 4. Create ZIP archive with Portable HTML + CLI + Quick Start docs
  const zipStage = path.join(ROOT, "dist_stage");
  fs.rmSync(zipStage, { recursive: true, force: true });
  ensureDir(path.join(zipStage, "cli/lib"));
  fs.copyFileSync(portablePath, path.join(zipStage, portableName));
  fs.copyFileSync(path.join(ROOT, "cli/agentpulse-cli.mjs"), path.join(zipStage, "cli/agentpulse-cli.mjs"));
  for (const mod of MODULES) {
    fs.copyFileSync(path.join(cliLib, `${mod.id}.js`), path.join(zipStage, "cli/lib", `${mod.id}.js`));
  }
  fs.writeFileSync(
    path.join(zipStage, "README.txt"),
    [
      `AgentPulse Portable Suite v${VERSION}`,
      "======================================",
      "",
      "1) ZERO-INSTALL GUI:",
      `   Double-click ${portableName} in Chrome, Edge, Firefox, or Safari.`,
      "   Works completely offline (file://) with zero uploads and zero external CDNs.",
      "",
      "2) OPTIONAL NODE CLI (Node >= 18, zero npm dependencies):",
      "   node cli/agentpulse-cli.mjs slides deck.md out.pptx",
      "   node cli/agentpulse-cli.mjs excel  orders.csv out.xlsx",
      "   node cli/agentpulse-cli.mjs word   notes.md out.docx",
      "   node cli/agentpulse-cli.mjs spec   openapi.json out_prefix",
      "   node cli/agentpulse-cli.mjs schema schema.sql out_prefix",
      "   node cli/agentpulse-cli.mjs types  schema.ts out_prefix",
      "",
      "3) PRO LICENSE (Optional — one-time $14.90 lifetime bundle, $11.92 w/ NEWYEAR27):",
      `   ${BUNDLE_URL}`,
      "   Unlocks unlimited decks, rows, endpoints, and all themes across",
      "   this Portable Suite, Web apps, Edge/Firefox extensions, and VS Code.",
      "",
    ].join("\n"),
    "utf8"
  );
  fs.writeFileSync(
    path.join(zipStage, "QUICK_START_ZH.txt"),
    [
      `AgentPulse 离线便携办公套件 v${VERSION}`,
      "======================================",
      "",
      `1) 免安装网页界面：直接双击打开 ${portableName}，支持断网/内网环境运行，绝不上传任何文档。`,
      "2) 可选 Node 命令行工具（零依赖，需 Node >= 18）：",
      "   node cli/agentpulse-cli.mjs slides deck.md out.pptx",
      "   node cli/agentpulse-cli.mjs excel  orders.csv out.xlsx",
      "   node cli/agentpulse-cli.mjs word   notes.md out.docx",
      "   node cli/agentpulse-cli.mjs spec   openapi.json out_prefix",
      "   node cli/agentpulse-cli.mjs schema schema.sql out_prefix",
      "   node cli/agentpulse-cli.mjs types  schema.ts out_prefix",
      `3) 全家桶永久授权（一次性 $14.90，用码 NEWYEAR27 折后 $11.92，一码多端通用）：${BUNDLE_URL}`,
      "",
    ].join("\n"),
    "utf8"
  );
  const zipPath = path.join(distDir, `AgentPulse_Portable_Suite_v${VERSION}.zip`);
  fs.rmSync(zipPath, { force: true });
  execFileSync("powershell.exe", [
    "-NoProfile",
    "-Command",
    `Compress-Archive -Path '${zipStage}\\*' -DestinationPath '${zipPath}' -CompressionLevel Optimal -Force`,
  ]);
  fs.rmSync(zipStage, { recursive: true, force: true });

  const htmlBytes = fs.statSync(portablePath).size;
  const zipBytes = fs.statSync(zipPath).size;
  console.log(`BUILT_OK html=${htmlBytes}B (${(htmlBytes / 1024).toFixed(1)}KB) zip=${zipBytes}B (${(zipBytes / 1024).toFixed(1)}KB) pages=${seoPages.length + 1}`);
}

main();
