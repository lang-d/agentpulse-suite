#!/usr/bin/env node
/**
 * AgentPulse Zero-Dependency Node CLI (Node >= 18)
 * Usage:
 *   node cli/agentpulse-cli.mjs slides <input.md> [output.pptx] [--theme=navy|slate|editorial|emerald] [--no-notes]
 *   node cli/agentpulse-cli.mjs excel  <input.csv|tsv|json|jsonl|md> [output.xlsx]
 *   node cli/agentpulse-cli.mjs word   <input.md> [output.docx] [--template=academic|executive|compact]
 *   node cli/agentpulse-cli.mjs spec   <openapi.json|yaml|postman.json> [output_prefix]
 *   node cli/agentpulse-cli.mjs schema <schema.sql|prisma|dbml> [output_prefix]
 *   node cli/agentpulse-cli.mjs types  <schema.json|types.ts|zod.ts> [output_prefix]
 */
import fs from "node:fs";
import path from "node:path";
import { parseMarkdownToDeck } from "./lib/slideParser.js";
import { buildPptxBytes } from "./lib/pptxBuilder.js";
import { fileToSheets } from "./lib/dataImporters.js";
import { buildXlsxBytes } from "./lib/xlsxBuilder.js";
import { parseMarkdownToBlocks } from "./lib/parsers.js";
import { buildDocxBytes } from "./lib/docxBuilder.js";
import { parseApiSpec, specToSheets, specToDocxConversation } from "./lib/apiSpecParser.js";
import { parseSchema, schemaToSheets, schemaToDocxConversation, schemaToMermaidEr } from "./lib/schemaParser.js";
import { parseTypes, typesToSheets, typesToDocxConversation, typesToMermaidClass } from "./lib/typeParser.js";

function main() {
  const args = process.argv.slice(2);
  const cmd = (args[0] || "").toLowerCase();
  const input = args[1];
  const output = args[2];
  const flags = args.slice(3);

  if (!cmd || !input || !["slides", "excel", "word", "spec", "schema", "types"].includes(cmd)) {
    console.log("AgentPulse Portable CLI (zero dependencies)\n");
    console.log("  slides <in.md> [out.pptx] [--theme=navy] [--no-notes]");
    console.log("  excel  <in.csv|tsv|json|jsonl|md> [out.xlsx]");
    console.log("  word   <in.md> [out.docx] [--template=academic]");
    console.log("  spec   <openapi.json|yaml|postman.json> [out_prefix]");
    console.log("  schema <in.sql|prisma|dbml> [out_prefix]");
    console.log("  types  <in.json|ts|zod.txt> [out_prefix]");
    process.exit(cmd === "--help" || cmd === "-h" ? 0 : 1);
  }

  const raw = fs.readFileSync(input, "utf8");
  const base = path.basename(input, path.extname(input));

  if (cmd === "slides") {
    const themeFlag = flags.find((f) => f.startsWith("--theme="));
    const themeId = themeFlag ? themeFlag.split("=")[1] : "navy";
    const includeNotes = !flags.includes("--no-notes");
    const deck = parseMarkdownToDeck(raw, { deckTitle: base });
    const bytes = buildPptxBytes(deck, { themeId, includeNotes });
    const outFile = output && !output.startsWith("--") ? output : `${base}.pptx`;
    fs.writeFileSync(outFile, bytes);
    console.log(`OK slides -> ${outFile} (${deck.slides.length} slides, ${bytes.length} bytes)`);
    return;
  }

  if (cmd === "excel") {
    const sheets = fileToSheets(raw, path.basename(input));
    const bytes = buildXlsxBytes(sheets, { preserveLeadingZeros: true, parseNumbers: true, freezeHeader: true });
    const outFile = output && !output.startsWith("--") ? output : `${base}.xlsx`;
    fs.writeFileSync(outFile, bytes);
    console.log(`OK excel -> ${outFile} (${sheets.length} sheet(s), ${bytes.length} bytes)`);
    return;
  }

  if (cmd === "word") {
    const tplFlag = flags.find((f) => f.startsWith("--template="));
    const template = tplFlag ? tplFlag.split("=")[1] : "academic";
    const blocks = parseMarkdownToBlocks(raw);
    const title = blocks.find((b) => b.type === "heading")?.text || base;
    const conv = { title, platform: "AgentPulse CLI", blocks, messages: [{ id: "cli1", role: "assistant", blocks }] };
    const bytes = buildDocxBytes(conv, { template, includePrompts: false });
    const outFile = output && !output.startsWith("--") ? output : `${base}.docx`;
    fs.writeFileSync(outFile, bytes);
    console.log(`OK word -> ${outFile} (${bytes.length} bytes)`);
    return;
  }

  if (cmd === "spec") {
    const spec = parseApiSpec(raw);
    const prefix = output && !output.startsWith("--") ? output : `${base}_api`;
    const sheets = specToSheets(spec);
    const xlsxBytes = buildXlsxBytes(sheets, { preserveLeadingZeros: true, parseNumbers: true, freezeHeader: true });
    const conv = specToDocxConversation(spec, parseMarkdownToBlocks);
    const docxBytes = buildDocxBytes(conv, { template: "executive", includePrompts: false });
    fs.writeFileSync(`${prefix}.xlsx`, xlsxBytes);
    fs.writeFileSync(`${prefix}.docx`, docxBytes);
    console.log(`OK spec -> ${prefix}.docx (${docxBytes.length} bytes) & ${prefix}.xlsx (${xlsxBytes.length} bytes, ${spec.endpoints.length} endpoints)`);
    return;
  }

  if (cmd === "schema") {
    const schema = parseSchema(raw);
    const prefix = output && !output.startsWith("--") ? output : `${base}_dict`;
    const sheets = schemaToSheets(schema);
    const xlsxBytes = buildXlsxBytes(sheets, { preserveLeadingZeros: true, parseNumbers: true, freezeHeader: true });
    const conv = schemaToDocxConversation(schema, parseMarkdownToBlocks);
    const docxBytes = buildDocxBytes(conv, { template: "academic", includePrompts: false });
    const mmd = schemaToMermaidEr(schema);
    fs.writeFileSync(`${prefix}.xlsx`, xlsxBytes);
    fs.writeFileSync(`${prefix}.docx`, docxBytes);
    fs.writeFileSync(`${prefix}_er.mmd`, mmd, "utf8");
    console.log(`OK schema -> ${prefix}.docx (${docxBytes.length} bytes), ${prefix}.xlsx (${xlsxBytes.length} bytes), ${prefix}_er.mmd (${schema.tables.length} tables)`);
    return;
  }

  if (cmd === "types") {
    const spec = parseTypes(raw);
    const prefix = output && !output.startsWith("--") ? output : `${base}_types`;
    const sheets = typesToSheets(spec);
    const xlsxBytes = buildXlsxBytes(sheets, { preserveLeadingZeros: true, parseNumbers: true, freezeHeader: true });
    const conv = typesToDocxConversation(spec, parseMarkdownToBlocks);
    const docxBytes = buildDocxBytes(conv, { template: "academic", includePrompts: false });
    const mmd = typesToMermaidClass(spec);
    fs.writeFileSync(`${prefix}.xlsx`, xlsxBytes);
    fs.writeFileSync(`${prefix}.docx`, docxBytes);
    fs.writeFileSync(`${prefix}_class.mmd`, mmd, "utf8");
    console.log(`OK types -> ${prefix}.docx (${docxBytes.length} bytes), ${prefix}.xlsx (${xlsxBytes.length} bytes), ${prefix}_class.mmd (${spec.types.length} types)`);
  }
}

main();
