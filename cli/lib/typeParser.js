/**
 * TypeSnap — Zero-Dependency JSON Schema / TypeScript / Zod Parser
 * Supported input formats:
 *   1. JSON Schema (Draft-07 / 2020-12: $defs, definitions, properties, required, enum, format, default, min/max, pattern, $ref)
 *   2. TypeScript interfaces, type object literals & string/numeric enums (JSDoc /** *\/, inline // comments, ?, readonly, extends)
 *   3. Zod schemas (z.object({...}), z.enum([...]), .optional(), .nullable(), .default(...), .describe(...), .min()/.max()/.email()/.uuid())
 *
 * Outputs:
 *   - Normalized schema { format, title, types, relations }
 *   - 4-sheet Excel Field Matrix (Types, Fields, Constraints, Relations)
 *   - Mermaid classDiagram block
 *   - Clean Markdown (.md) & Word (.docx) Technical Specification
 */

function stripQuotes(s) {
  const t = String(s || "").trim();
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'")) || (t.startsWith("`") && t.endsWith("`"))) {
    return t.slice(1, -1).replace(/\\"/g, '"').replace(/\\'/g, "'");
  }
  return t;
}

function cleanDoc(raw) {
  return String(raw || "")
    .replace(/^\/\*\*?/, "")
    .replace(/\*\/$/, "")
    .split(/\r?\n/)
    .map((ln) => ln.replace(/^\s*\*\s?/, "").replace(/^\s*\/\/\s?/, "").trim())
    .filter((ln) => ln && !ln.startsWith("@"))
    .join(" ")
    .trim();
}

function extractBalanced(text, openIdx, openCh = "{", closeCh = "}") {
  let depth = 0;
  let inS = false, inD = false, inB = false, inLine = false, inBlock = false;
  for (let i = openIdx; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    const prev = text[i - 1];
    if (inLine) { if (ch === "\n") inLine = false; continue; }
    if (inBlock) { if (ch === "*" && next === "/") { inBlock = false; i++; } continue; }
    if (inS) { if (ch === "'" && prev !== "\\") inS = false; continue; }
    if (inD) { if (ch === '"' && prev !== "\\") inD = false; continue; }
    if (inB) { if (ch === "`" && prev !== "\\") inB = false; continue; }
    if (ch === "/" && next === "/") { inLine = true; i++; continue; }
    if (ch === "/" && next === "*") { inBlock = true; i++; continue; }
    if (ch === "'") { inS = true; continue; }
    if (ch === '"') { inD = true; continue; }
    if (ch === "`") { inB = true; continue; }
    if (ch === openCh) depth++;
    else if (ch === closeCh) {
      depth--;
      if (depth === 0) return { content: text.slice(openIdx + 1, i), endIdx: i };
    }
  }
  return null;
}

function splitTopLevel(body, seps = [",", ";"]) {
  const out = [];
  let cur = "";
  let dBrace = 0, dParen = 0, dBrack = 0, dAngle = 0;
  let inS = false, inD = false, inB = false, inLine = false, inBlock = false;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    const next = body[i + 1];
    const prev = body[i - 1];
    if (inLine) { cur += ch; if (ch === "\n") inLine = false; continue; }
    if (inBlock) { cur += ch; if (ch === "*" && next === "/") { cur += next; inBlock = false; i++; } continue; }
    if (inS) { cur += ch; if (ch === "'" && prev !== "\\") inS = false; continue; }
    if (inD) { cur += ch; if (ch === '"' && prev !== "\\") inD = false; continue; }
    if (inB) { cur += ch; if (ch === "`" && prev !== "\\") inB = false; continue; }
    if (ch === "/" && next === "/") { inLine = true; cur += ch + next; i++; continue; }
    if (ch === "/" && next === "*") { inBlock = true; cur += ch + next; i++; continue; }
    if (ch === "'") { inS = true; cur += ch; continue; }
    if (ch === '"') { inD = true; cur += ch; continue; }
    if (ch === "`") { inB = true; cur += ch; continue; }
    if (ch === "{") dBrace++;
    else if (ch === "}") dBrace = Math.max(0, dBrace - 1);
    else if (ch === "(") dParen++;
    else if (ch === ")") dParen = Math.max(0, dParen - 1);
    else if (ch === "[") dBrack++;
    else if (ch === "]") dBrack = Math.max(0, dBrack - 1);
    else if (ch === "<") dAngle++;
    else if (ch === ">") dAngle = Math.max(0, dAngle - 1);
    else if (dBrace === 0 && dParen === 0 && dBrack === 0 && dAngle === 0 && seps.includes(ch)) {
      if (cur.trim()) out.push(cur.trim());
      cur = "";
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function refName(ref) {
  const parts = String(ref || "").split("/");
  return parts[parts.length - 1] || "";
}

function formatJsonSchemaType(prop, relations, ownerName, fieldName) {
  if (!prop || typeof prop !== "object") return "any";
  if (prop.$ref) {
    const target = refName(prop.$ref);
    if (target) relations.push({ from: ownerName, field: fieldName, to: target, kind: "references" });
    return target || "object";
  }
  if (Array.isArray(prop.enum)) return `enum(${prop.enum.map((v) => JSON.stringify(v)).join(" | ")})`;
  if (prop.const !== undefined) return JSON.stringify(prop.const);
  if (prop.type === "array") {
    const item = prop.items ? formatJsonSchemaType(prop.items, relations, ownerName, fieldName) : "any";
    return `${item}[]`;
  }
  if (Array.isArray(prop.anyOf)) return prop.anyOf.map((x) => formatJsonSchemaType(x, relations, ownerName, fieldName)).join(" | ");
  if (Array.isArray(prop.oneOf)) return prop.oneOf.map((x) => formatJsonSchemaType(x, relations, ownerName, fieldName)).join(" | ");
  if (Array.isArray(prop.type)) return prop.type.join(" | ");
  return prop.type || (prop.properties ? "object" : "any");
}

function collectJsonConstraints(prop) {
  const out = [];
  if (prop.format) out.push(`format=${prop.format}`);
  if (prop.minLength !== undefined) out.push(`minLength=${prop.minLength}`);
  if (prop.maxLength !== undefined) out.push(`maxLength=${prop.maxLength}`);
  if (prop.minimum !== undefined) out.push(`min=${prop.minimum}`);
  if (prop.maximum !== undefined) out.push(`max=${prop.maximum}`);
  if (prop.pattern) out.push(`pattern=${prop.pattern}`);
  if (prop.minItems !== undefined) out.push(`minItems=${prop.minItems}`);
  if (prop.maxItems !== undefined) out.push(`maxItems=${prop.maxItems}`);
  if (Array.isArray(prop.enum)) out.push(`enum=[${prop.enum.join(", ")}]`);
  if (prop.uniqueItems) out.push("uniqueItems=true");
  return out;
}

function parseJsonSchema(rawText) {
  const doc = JSON.parse(rawText);
  if (!doc || typeof doc !== "object") throw new Error("Invalid JSON Schema object.");
  const types = [];
  const relations = [];

  function visitObject(name, node) {
    if (!node || typeof node !== "object") return;
    const reqSet = new Set(Array.isArray(node.required) ? node.required : []);
    const fields = [];
    const props = node.properties || {};
    for (const [fname, prop] of Object.entries(props)) {
      if (!prop || typeof prop !== "object") continue;
      const nullable = Array.isArray(prop.type) ? prop.type.includes("null") : Boolean(prop.nullable);
      const tStr = formatJsonSchemaType(prop, relations, name, fname);
      const cons = collectJsonConstraints(prop);
      fields.push({
        name: fname,
        type: tStr,
        required: reqSet.has(fname),
        nullable,
        readonly: Boolean(prop.readOnly),
        defaultValue: prop.default !== undefined ? String(typeof prop.default === "string" ? prop.default : JSON.stringify(prop.default)) : "",
        constraints: cons.join("; "),
        description: String(prop.description || prop.title || "").trim(),
      });
    }
    const kind = Array.isArray(node.enum) ? "enum" : "object";
    if (fields.length || kind === "enum") {
      types.push({
        name,
        kind,
        extends: "",
        description: String(node.description || "").trim(),
        fields: kind === "enum"
          ? node.enum.map((v) => ({ name: String(v), type: typeof v, required: true, nullable: false, readonly: true, defaultValue: "", constraints: "enum", description: "" }))
          : fields,
      });
    }
  }

  const rootName = String(doc.title || "RootSchema").replace(/[^A-Za-z0-9_]/g, "") || "RootSchema";
  if (doc.properties || Array.isArray(doc.enum)) visitObject(rootName, doc);
  const defs = { ...(doc.definitions || {}), ...(doc.$defs || {}) };
  for (const [dName, dNode] of Object.entries(defs)) {
    visitObject(dName, dNode);
  }

  return {
    format: "JSON Schema",
    title: doc.title || `${rootName} Specification`,
    types,
    relations,
  };
}

function getPrecedingDoc(text, idx) {
  const before = text.slice(Math.max(0, idx - 600), idx);
  const jsdoc = before.match(/(\/\*\*[\s\S]*?\*\/)\s*(?:export\s+(?:default\s+)?)?$/);
  if (jsdoc) return cleanDoc(jsdoc[1]);
  const lineMatch = before.match(/((?:^\s*\/\/[^\n]*\n)+)\s*(?:export\s+(?:default\s+)?)?$/m);
  if (lineMatch) return cleanDoc(lineMatch[1]);
  return "";
}

function detectTypeRefs(typeExpr, knownNames, owner, field, relations) {
  const tokens = String(typeExpr || "").match(/\b[A-Z][A-Za-z0-9_]*\b/g) || [];
  const skip = new Set(["String", "Number", "Boolean", "Date", "Record", "Array", "Partial", "Required", "Readonly", "Pick", "Omit", "Map", "Set", "Promise", "Unknown", "Any", "Never", "Object"]);
  const seen = new Set();
  for (const tok of tokens) {
    if (tok !== owner && knownNames.has(tok) && !skip.has(tok) && !seen.has(tok)) {
      seen.add(tok);
      relations.push({ from: owner, field, to: tok, kind: "references" });
    }
  }
}

function parseZod(rawText) {
  const text = String(rawText || "").replace(/\r\n/g, "\n");
  const types = [];
  const relations = [];

  // z.object({...})
  const objRe = /(?:export\s+)?(?:const|let|var)\s+(\w+)\s*=\s*z\.object\s*\(\s*\{/g;
  let m;
  while ((m = objRe.exec(text)) !== null) {
    const name = m[1];
    const openBrace = text.indexOf("{", m.index + m[0].length - 1);
    const blk = extractBalanced(text, openBrace, "{", "}");
    if (!blk) continue;
    const doc = getPrecedingDoc(text, m.index);
    const fields = [];
    for (const rawEntry of splitTopLevel(blk.content, [","])) {
      let leadDoc = "";
      let entry = rawEntry;
      const jm = entry.match(/^\s*(\/\*\*[\s\S]*?\*\/)\s*/);
      if (jm) { leadDoc = cleanDoc(jm[1]); entry = entry.slice(jm[0].length); }
      const lm = entry.match(/^\s*((?:\/\/[^\n]*\n\s*)+)/);
      if (lm) { leadDoc = cleanDoc(lm[1]); entry = entry.slice(lm[0].length); }
      const trailM = entry.match(/\/\/([^\n]*)$/);
      if (trailM && !leadDoc) leadDoc = trailM[1].trim();
      entry = entry.replace(/\/\/[^\n]*$/gm, "").trim();
      if (!entry) continue;
      const colon = entry.indexOf(":");
      if (colon === -1) continue;
      const fname = stripQuotes(entry.slice(0, colon).trim());
      const expr = entry.slice(colon + 1).trim();
      if (!fname || !expr) continue;

      const isOptional = /\.optional\s*\(\s*\)/.test(expr);
      const isNullable = /\.nullable\s*\(\s*\)/.test(expr);
      const isNullish = /\.nullish\s*\(\s*\)/.test(expr);
      const defM = expr.match(/\.default\s*\(([^)]*)\)/);
      const descM = expr.match(/\.describe\s*\(\s*(["'`])([\s\S]*?)\1\s*\)/);

      const cons = [];
      for (const rule of ["email", "uuid", "url", "cuid", "datetime", "int", "positive", "nonnegative"]) {
        if (new RegExp(`\\.${rule}\\s*\\(`).test(expr)) cons.push(rule);
      }
      const minM = expr.match(/\.min\s*\(\s*([^,)]+)/);
      const maxM = expr.match(/\.max\s*\(\s*([^,)]+)/);
      const lenM = expr.match(/\.length\s*\(\s*([^,)]+)/);
      const regM = expr.match(/\.regex\s*\(\s*(\/[^/]+\/[gimsuy]*)/);
      if (minM) cons.push(`min=${minM[1].trim()}`);
      if (maxM) cons.push(`max=${maxM[1].trim()}`);
      if (lenM) cons.push(`length=${lenM[1].trim()}`);
      if (regM) cons.push(`regex=${regM[1]}`);

      let baseType = "unknown";
      const enumM = expr.match(/^z\.enum\s*\(\s*\[([^\]]*)\]/);
      const arrM = expr.match(/^z\.array\s*\(\s*([^,)]+)/);
      const primM = expr.match(/^z\.(\w+)/);
      if (enumM) {
        const vals = enumM[1].split(",").map((x) => stripQuotes(x)).filter(Boolean);
        baseType = `enum(${vals.join(" | ")})`;
        cons.push(`enum=[${vals.join(", ")}]`);
      } else if (arrM) {
        baseType = `${arrM[1].replace(/^z\./, "").replace(/\(\)$/, "")}[]`;
      } else if (primM) {
        baseType = primM[1] === "literal" ? `literal(${expr.slice(expr.indexOf("(") + 1, expr.indexOf(")"))})` : primM[1];
      } else {
        baseType = expr.split(".")[0].trim();
      }

      fields.push({
        name: fname,
        type: baseType,
        required: !(isOptional || isNullish || Boolean(defM)),
        nullable: isNullable || isNullish,
        readonly: /\.readonly\s*\(\s*\)/.test(expr),
        defaultValue: defM ? stripQuotes(defM[1].trim()) : "",
        constraints: cons.join("; "),
        description: descM ? descM[2].trim() : leadDoc,
      });
    }
    types.push({ name, kind: "zod-object", extends: "", description: doc, fields });
  }

  // Standalone z.enum([...])
  const enumRe = /(?:export\s+)?(?:const|let|var)\s+(\w+)\s*=\s*z\.enum\s*\(\s*\[([^\]]*)\]/g;
  while ((m = enumRe.exec(text)) !== null) {
    const vals = m[2].split(",").map((x) => stripQuotes(x)).filter(Boolean);
    types.push({
      name: m[1],
      kind: "zod-enum",
      extends: "",
      description: getPrecedingDoc(text, m.index),
      fields: vals.map((v) => ({ name: v, type: "string", required: true, nullable: false, readonly: true, defaultValue: "", constraints: "enum", description: "" })),
    });
  }

  const known = new Set(types.map((t) => t.name));
  for (const t of types) {
    for (const f of t.fields) detectTypeRefs(f.type, known, t.name, f.name, relations);
  }

  return {
    format: "Zod Schema",
    title: types.length ? `${types[0].name} Specification` : "Zod Specification",
    types,
    relations,
  };
}

function parseTypeScript(rawText) {
  const text = String(rawText || "").replace(/\r\n/g, "\n");
  const types = [];
  const relations = [];

  // interface Foo extends Bar { ... }
  const ifaceRe = /(?:export\s+)?(?:default\s+)?interface\s+(\w+)(?:<[^>]+>)?(?:\s+extends\s+([^{]+))?\s*\{/g;
  let m;
  while ((m = ifaceRe.exec(text)) !== null) {
    const name = m[1];
    const ext = (m[2] || "").trim();
    const openBrace = text.indexOf("{", m.index + m[0].length - 1);
    const blk = extractBalanced(text, openBrace, "{", "}");
    if (!blk) continue;
    const doc = getPrecedingDoc(text, m.index);
    const fields = parseTsObjectBody(blk.content);
    types.push({ name, kind: "interface", extends: ext, description: doc, fields });
    if (ext) {
      ext.split(",").map((e) => e.trim().split("<")[0]).filter(Boolean).forEach((parent) => {
        relations.push({ from: name, field: "extends", to: parent, kind: "extends" });
      });
    }
  }

  // type Foo = { ... }
  const typeObjRe = /(?:export\s+)?type\s+(\w+)(?:<[^>]+>)?\s*=\s*\{/g;
  while ((m = typeObjRe.exec(text)) !== null) {
    const name = m[1];
    const openBrace = text.indexOf("{", m.index + m[0].length - 1);
    const blk = extractBalanced(text, openBrace, "{", "}");
    if (!blk) continue;
    types.push({ name, kind: "type", extends: "", description: getPrecedingDoc(text, m.index), fields: parseTsObjectBody(blk.content) });
  }

  // enum Foo { A = 'a', B = 'b' }
  const enumRe = /(?:export\s+)?(?:const\s+)?enum\s+(\w+)\s*\{/g;
  while ((m = enumRe.exec(text)) !== null) {
    const name = m[1];
    const openBrace = text.indexOf("{", m.index + m[0].length - 1);
    const blk = extractBalanced(text, openBrace, "{", "}");
    if (!blk) continue;
    const fields = [];
    for (const rawItem of splitTopLevel(blk.content, [","])) {
      const clean = rawItem.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*$/gm, "").trim();
      if (!clean) continue;
      const eq = clean.indexOf("=");
      const k = (eq === -1 ? clean : clean.slice(0, eq)).trim();
      const v = eq === -1 ? "" : stripQuotes(clean.slice(eq + 1).trim());
      fields.push({ name: k, type: v ? (isNaN(Number(v)) ? "string" : "number") : "enum-member", required: true, nullable: false, readonly: true, defaultValue: v, constraints: "enum", description: "" });
    }
    types.push({ name, kind: "enum", extends: "", description: getPrecedingDoc(text, m.index), fields });
  }

  const known = new Set(types.map((t) => t.name));
  for (const t of types) {
    for (const f of t.fields) detectTypeRefs(f.type, known, t.name, f.name, relations);
  }

  return {
    format: "TypeScript",
    title: types.length ? `${types[0].name} Type Specification` : "TypeScript Specification",
    types,
    relations,
  };
}

function parseTsObjectBody(body) {
  const fields = [];
  // Normalize newline-separated fields without semicolons safely
  const rawLines = splitTopLevel(body, [";", ","]);
  const entries = [];
  for (const chunk of rawLines) {
    // Split multi-field newline blocks while keeping JSDoc attached to next field
    const parts = chunk.split(/\n(?=\s*(?:\/\*\*|\/\/|readonly\s+|["']?\w+["']?\??\s*:))/);
    let pendingDoc = "";
    for (const p of parts) {
      const pt = p.trim();
      if (!pt) continue;
      if ((pt.startsWith("/**") && pt.endsWith("*/")) || /^\/\/[^\n]*$/.test(pt)) {
        pendingDoc = (pendingDoc ? pendingDoc + " " : "") + cleanDoc(pt);
        continue;
      }
      entries.push((pendingDoc ? `/** ${pendingDoc} */\n` : "") + pt);
      pendingDoc = "";
    }
  }
  for (const rawEntry of entries) {
    let doc = "";
    let entry = rawEntry;
    const jm = entry.match(/^\s*(\/\*\*[\s\S]*?\*\/)\s*/);
    if (jm) { doc = cleanDoc(jm[1]); entry = entry.slice(jm[0].length); }
    const lm = entry.match(/^\s*((?:\/\/[^\n]*\n\s*)+)/);
    if (lm) { doc = (doc ? doc + " " : "") + cleanDoc(lm[1]); entry = entry.slice(lm[0].length); }
    const trailM = entry.match(/\/\/([^\n]*)$/);
    if (trailM && !doc) doc = trailM[1].trim();
    entry = entry.replace(/\/\/[^\n]*$/gm, "").trim();
    if (!entry) continue;
    const fm = entry.match(/^(readonly\s+)?(["']?[A-Za-z0-9_$]+["']?)(\?)?\s*:\s*([\s\S]+)$/);
    if (!fm) continue;
    const tStr = fm[4].trim();
    const nullable = /\bnull\b/.test(tStr);
    fields.push({
      name: stripQuotes(fm[2]),
      type: tStr,
      required: !fm[3],
      nullable,
      readonly: Boolean(fm[1]),
      defaultValue: "",
      constraints: fm[1] ? "readonly" : "",
      description: doc,
    });
  }
  return fields;
}

export function parseTypes(rawText = "") {
  const txt = String(rawText || "").trim();
  if (!txt) throw new Error("Paste JSON Schema, TypeScript interfaces/types, or Zod schemas first.");

  let res;
  if (txt.startsWith("{")) res = parseJsonSchema(txt);
  else if (/\bz\.(?:object|enum|array|string|number|schema)\s*\(/.test(txt)) res = parseZod(txt);
  else res = parseTypeScript(txt);

  if (!res.types.length) {
    throw new Error("No types/schemas detected. Supported: JSON Schema (object/definitions/$defs), TypeScript interface/type/enum, Zod z.object/z.enum.");
  }
  return res;
}

export function typesToMermaidClass(spec, { maxTypes = Infinity } = {}) {
  const list = (spec.types || []).slice(0, maxTypes);
  const allowed = new Set(list.map((t) => t.name));
  const lines = ["classDiagram"];
  for (const t of list) {
    lines.push(`  class ${t.name} {`);
    if (t.kind.includes("enum")) lines.push("    <<enumeration>>");
    for (const f of t.fields) {
      const safeT = f.type.replace(/[^A-Za-z0-9_\[\]|]+/g, "_").slice(0, 32) || "any";
      const opt = f.required ? "" : "?";
      lines.push(`    +${safeT} ${f.name}${opt}`);
    }
    lines.push("  }");
  }
  for (const r of spec.relations || []) {
    if (allowed.has(r.from) && allowed.has(r.to)) {
      lines.push(r.kind === "extends" ? `  ${r.to} <|-- ${r.from}` : `  ${r.from} --> ${r.to} : ${r.field}`);
    }
  }
  return lines.join("\n");
}

export function typesToSheets(spec, { maxTypes = Infinity } = {}) {
  const list = (spec.types || []).slice(0, maxTypes);
  const allowed = new Set(list.map((t) => t.name));

  const typeRows = [
    ["Type Name", "Kind", "Fields", "Extends", "Description"],
    ...list.map((t) => [t.name, t.kind, t.fields.length, t.extends || "-", t.description || ""]),
  ];

  const fieldRows = [
    ["Type", "Field", "Data Type", "Required", "Nullable", "Readonly", "Default", "Constraints", "Description"],
  ];
  const constraintRows = [
    ["Type", "Field", "Rule / Constraint", "Default"],
  ];
  for (const t of list) {
    for (const f of t.fields) {
      fieldRows.push([
        t.name,
        f.name,
        f.type,
        f.required ? "YES" : "NO",
        f.nullable ? "YES" : "NO",
        f.readonly ? "YES" : "NO",
        f.defaultValue || "",
        f.constraints || "",
        f.description || "",
      ]);
      if (f.constraints) {
        constraintRows.push([t.name, f.name, f.constraints, f.defaultValue || ""]);
      }
    }
  }

  const relRows = [
    ["From Type", "Field / Edge", "To Type", "Relation"],
    ...(spec.relations || [])
      .filter((r) => allowed.has(r.from) || allowed.has(r.to))
      .map((r) => [r.from, r.field, r.to, r.kind]),
  ];

  return [
    { name: "Types", rows: typeRows },
    { name: "Fields", rows: fieldRows },
    { name: "Constraints", rows: constraintRows },
    { name: "Relations", rows: relRows },
  ];
}

export function typesToMarkdown(spec, { maxTypes = Infinity } = {}) {
  const list = (spec.types || []).slice(0, maxTypes);
  const allowed = new Set(list.map((t) => t.name));
  const lines = [
    `# ${spec.title}`,
    "",
    `> Source Format: ${spec.format} | Types: ${list.length} | Relations: ${(spec.relations || []).filter((r) => allowed.has(r.from)).length}`,
    "",
    "## Type Overview",
    "",
    "| Type | Kind | Fields | Extends | Description |",
    "| --- | --- | --- | --- | --- |",
  ];
  for (const t of list) {
    lines.push(`| \`${t.name}\` | ${t.kind} | ${t.fields.length} | ${t.extends || "-"} | ${(t.description || "-").replace(/\|/g, "/")} |`);
  }
  lines.push("", "## Field Matrix", "");
  for (const t of list) {
    lines.push(`### ${t.kind === "enum" || t.kind === "zod-enum" ? "Enum" : "Type"}: \`${t.name}\``, "");
    if (t.description) lines.push(t.description, "");
    lines.push("| Field | Type | Required | Nullable | Default | Constraints | Description |", "| --- | --- | --- | --- | --- | --- | --- |");
    for (const f of t.fields) {
      lines.push(`| \`${f.name}\` | \`${f.type.replace(/\|/g, "/")}\` | ${f.required ? "YES" : "NO"} | ${f.nullable ? "YES" : "NO"} | ${f.defaultValue || "-"} | ${(f.constraints || "-").replace(/\|/g, "/")} | ${(f.description || "-").replace(/\|/g, "/")} |`);
    }
    lines.push("");
  }
  lines.push("## Class Diagram (Mermaid)", "", "```mermaid", typesToMermaidClass(spec, { maxTypes }), "```", "");
  return lines.join("\n").trim() + "\n";
}

export function typesToDocxConversation(spec, parseMarkdownToBlocks, options = {}) {
  const md = typesToMarkdown(spec, options);
  const blocks = parseMarkdownToBlocks(md);
  return {
    title: `${spec.title} — Field Matrix`,
    platform: `${spec.format} · TypeSnap`,
    messages: [{ id: "type1", role: "assistant", blocks }],
  };
}
