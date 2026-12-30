import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const htmlPath = path.join(ROOT, "dist/AgentPulse_Portable_Suite_v1.2.0.html");
const tmpOut = path.join(process.env.AP_TEST_OUT || path.join("E:\\Temp\\CodexTests", `suite_test_${Date.now()}`));
fs.mkdirSync(tmpOut, { recursive: true });

// 1. Assert zero external CDN references & zero innerHTML in portable single-file HTML
const html = fs.readFileSync(htmlPath, "utf8");
assert.ok(!/<script[^>]+src=/i.test(html), "Must have zero external <script src>");
assert.ok(!/<link[^>]+rel=["']stylesheet["']/i.test(html), "Must have zero external CSS");
assert.ok(!/\.innerHTML\s*=/.test(html), "Must not assign innerHTML anywhere");

// 2. Execute inline scripts inside a minimal Node VM simulating file:// offline browser
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
assert.equal(scripts.length, 2, "Expected exactly 2 inline scripts (modules + UI)");

const windowObj = { location: { protocol: "file:", hash: "" }, navigator: { language: "en-US" } };
const ctx = vm.createContext({
  window: windowObj,
  console,
  TextEncoder,
  TextDecoder,
  Uint8Array,
  Uint32Array,
  Int32Array,
  DataView,
  ArrayBuffer,
  Map,
  Set,
  Date,
  Math,
  JSON,
  RegExp,
  Error,
  setTimeout,
  clearTimeout,
  localStorage: { getItem: () => null, setItem: () => {} },
});
vm.runInContext(scripts[0], ctx);
vm.runInContext(scripts[1], ctx);

const api = windowObj.AgentPulseSuiteAPI;
assert.ok(api, "AgentPulseSuiteAPI should attach to window");

const s = api.compileSlides();
assert.ok(s.bytes instanceof Uint8Array && s.bytes.length > 10000, "PPTX bytes valid");
assert.equal(s.bytes[0], 0x50); assert.equal(s.bytes[1], 0x4b);
fs.writeFileSync(path.join(tmpOut, "suite_test.pptx"), s.bytes);

const e = api.compileExcel();
assert.ok(e.bytes instanceof Uint8Array && e.bytes.length > 3000, "XLSX bytes valid");
assert.equal(e.bytes[0], 0x50); assert.equal(e.bytes[1], 0x4b);
fs.writeFileSync(path.join(tmpOut, "suite_test.xlsx"), e.bytes);

const w = api.compileWord();
assert.ok(w.bytes instanceof Uint8Array && w.bytes.length > 5000, "DOCX bytes valid");
assert.equal(w.bytes[0], 0x50); assert.equal(w.bytes[1], 0x4b);
fs.writeFileSync(path.join(tmpOut, "suite_test.docx"), w.bytes);

const sp = api.compileSpec();
assert.ok(sp.xlsxBytes.length > 5000 && sp.docxBytes.length > 5000, "SpecSnap outputs valid");
fs.writeFileSync(path.join(tmpOut, "suite_spec.xlsx"), sp.xlsxBytes);
fs.writeFileSync(path.join(tmpOut, "suite_spec.docx"), sp.docxBytes);

const sc = api.compileSchema();
assert.ok(sc.xlsxBytes.length > 5000 && sc.docxBytes.length > 5000 && sc.mermaid.includes("erDiagram"), "SchemaSnap outputs valid");
fs.writeFileSync(path.join(tmpOut, "suite_schema.xlsx"), sc.xlsxBytes);
fs.writeFileSync(path.join(tmpOut, "suite_schema.docx"), sc.docxBytes);

const tp = api.compileTypes();
assert.ok(tp.xlsxBytes.length > 5000 && tp.docxBytes.length > 5000 && tp.mermaid.includes("classDiagram"), "TypeSnap outputs valid");
fs.writeFileSync(path.join(tmpOut, "suite_types.xlsx"), tp.xlsxBytes);
fs.writeFileSync(path.join(tmpOut, "suite_types.docx"), tp.docxBytes);

// 3. Test standalone zero-dependency CLI across all 6 subcommands
const sampleMd = path.join(tmpOut, "sample.md");
const sampleCsv = path.join(tmpOut, "sample.csv");
const sampleSpec = path.join(tmpOut, "openapi.json");
const sampleSql = path.join(tmpOut, "schema.sql");
const sampleTs = path.join(tmpOut, "types.ts");
fs.writeFileSync(sampleMd, "# Hello\n\n$$\nE = mc^2\n$$\n\n- Point A\n- Point B\n", "utf8");
fs.writeFileSync(sampleCsv, "SKU,OrderID,Price\n004819,123456789012345678,$19.90\n", "utf8");
fs.writeFileSync(sampleSpec, JSON.stringify({ openapi: "3.0.0", info: { title: "Demo", version: "1.0" }, paths: { "/ping": { get: { summary: "Ping", responses: { "200": { description: "ok" } } } } } }), "utf8");
fs.writeFileSync(sampleSql, "CREATE TABLE users (id BIGINT PRIMARY KEY, code VARCHAR(16) DEFAULT '004819');\nCREATE TABLE orders (id BIGINT PRIMARY KEY, user_id BIGINT, FOREIGN KEY (user_id) REFERENCES users(id));\n", "utf8");
fs.writeFileSync(sampleTs, "export interface Order { id: string; sku: string; items?: Item[]; }\nexport interface Item { code: string; qty: number; }\n", "utf8");

const cli = path.join(ROOT, "cli/agentpulse-cli.mjs");
execFileSync(process.execPath, [cli, "slides", sampleMd, path.join(tmpOut, "cli.pptx")]);
execFileSync(process.execPath, [cli, "excel", sampleCsv, path.join(tmpOut, "cli.xlsx")]);
execFileSync(process.execPath, [cli, "word", sampleMd, path.join(tmpOut, "cli.docx")]);
execFileSync(process.execPath, [cli, "spec", sampleSpec, path.join(tmpOut, "cli_spec")]);
execFileSync(process.execPath, [cli, "schema", sampleSql, path.join(tmpOut, "cli_schema")]);
execFileSync(process.execPath, [cli, "types", sampleTs, path.join(tmpOut, "cli_types")]);

for (const f of ["cli.pptx", "cli.xlsx", "cli.docx", "cli_spec.docx", "cli_spec.xlsx", "cli_schema.docx", "cli_schema.xlsx", "cli_schema_er.mmd", "cli_types.docx", "cli_types.xlsx", "cli_types_class.mmd"]) {
  assert.ok(fs.existsSync(path.join(tmpOut, f)) && fs.statSync(path.join(tmpOut, f)).size > 50, `Missing ${f}`);
}

console.log(`ALL_SUITE_TESTS_PASS out=${tmpOut} pptx=${s.bytes.length} xlsx=${e.bytes.length} docx=${w.bytes.length} spec_xlsx=${sp.xlsxBytes.length} spec_docx=${sp.docxBytes.length} schema_xlsx=${sc.xlsxBytes.length} schema_docx=${sc.docxBytes.length} types_xlsx=${tp.xlsxBytes.length} types_docx=${tp.docxBytes.length}`);
