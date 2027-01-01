# AgentPulse Portable Suite v1.1.0
[All 6 Pro Tools — $14.90 (was $24.90 · $11.92 w/ NEWYEAR27)](https://www.creem.io/product/prod_7CgK5zqZ88SZP57m7xjuJk) · [Portable Suite on itch.io](https://lang-d.itch.io/agentpulse-portable-suite) · [LobeHub MCP](https://lobehub.com/mcp/lang-d-agentpulse-office-mcp) · [Creem Storefront](https://www.creem.io/stores/chat2office) · [Offline Suite](https://lang-d.github.io/agentpulse-suite/) · [MCP Server](https://github.com/lang-d/agentpulse-office-mcp)


**Six zero-dependency Office, API, Database & Type engines inside ONE portable single-file HTML + zero-dependency Node CLI.**

> **New Year 2027 Price Drop (through Jan 6, no code needed):** All-Access Pro Bundle is now **`$14.90` one-time** (was `$24.90` · tax included · extra 20% off w/ `NEWYEAR27` -> **`$11.92`**). Singles from **`$4.90`**. **[All-Access Pro Bundle (All 6 Tools + MCP)](https://www.creem.io/product/prod_7CgK5zqZ88SZP57m7xjuJk)** · [Portable Suite on itch.io](https://lang-d.itch.io/agentpulse-portable-suite) · [LobeHub MCP](https://lobehub.com/mcp/lang-d-agentpulse-office-mcp) · [Creem Storefront](https://www.creem.io/stores/chat2office)

Works completely offline (even double-clicked from `file://` on a USB drive or IT-locked corporate laptop) — **no browser extension install, no server uploads, no external CDNs, no monthly SaaS subscription**.

- **Live Web Suite & Downloads**: https://lang-d.github.io/agentpulse-suite/
- **中文专页**: https://lang-d.github.io/agentpulse-suite/offline-office-suite-zh.html
- **Latest Release (HTML + ZIP + CLI)**: https://github.com/lang-d/agentpulse-suite/releases/latest
- **All-Access Pro Lifetime Bundle (`$14.90` one-time, SpecSnap, SchemaSnap & TypeSnap included)**: https://www.creem.io/product/prod_7CgK5zqZ88SZP57m7xjuJk

## What's Included

| Engine | Input | Native Output | Standout Guarantee |
| :--- | :--- | :--- | :--- |
| **SlideSnap** | Markdown / AI outlines | Editable 16:9 PowerPoint (`.pptx`) | KPI cards, native `<a:tbl>` tables, code panels, speaker notes, 4 executive themes |
| **TableSnap** | CSV, TSV, nested JSONL, Markdown tables | Multi-sheet Excel (`.xlsx`), UTF-8 BOM CSV, TSV, JSON | Preserves leading-zero SKUs (`004819`) & 18-digit order IDs (`123456789012345678`) as exact text |
| **Chat2Office** | AI responses / Markdown with `$LaTeX$` | Editable Word (`.docx`) + Print/PDF view | Native double-click editable Word OMML equations (`<m:oMath>`), never blurry images |
| **SpecSnap** | OpenAPI 3.x (JSON/YAML), Swagger 2.0, Postman v2.1 | Word API spec (`.docx`) + 4-sheet Excel QA matrix (`.xlsx`) | `Endpoints`, `Parameters`, `Responses`, `Schemas` sheets + client handover doc |
| **SchemaSnap** | SQL DDL (MySQL, PostgreSQL, SQLite), Prisma `schema.prisma`, DBML | Word Data Dictionary (`.docx`) + 4-sheet Excel (`.xlsx`) + Mermaid `erDiagram` | `Tables`, `Columns`, `Indexes`, `ForeignKeys` sheets + ER diagram |
| **TypeSnap** | JSON Schema (Draft-07/2020-12), TypeScript interfaces/enums, Zod schemas | Word Field Spec (`.docx`) + 4-sheet Excel (`.xlsx`) + Mermaid `classDiagram` | `Types`, `Fields`, `Constraints`, `Relations` sheets + class diagram |

## Zero-Dependency Node CLI (`Node >= 18`)

```bash
node cli/agentpulse-cli.mjs slides deck.md out.pptx --theme=navy
node cli/agentpulse-cli.mjs excel  orders.csv out.xlsx
node cli/agentpulse-cli.mjs word   notes.md out.docx --template=academic
node cli/agentpulse-cli.mjs spec   openapi.json out_prefix
node cli/agentpulse-cli.mjs schema schema.sql out_prefix
node cli/agentpulse-cli.mjs types  schema.ts out_prefix
```

## Individual Companion Extensions & Web Apps

- **SlideSnap**: [Web App](https://slidesnap.doushahelp.win/) · [Edge (Live)](https://microsoftedge.microsoft.com/addons/detail/ebnaglgofhehjlhjbkelanbhbnkljkjp) · [VS Code](https://marketplace.visualstudio.com/items?itemName=agentpulsestudio.slidesnap-pptx) · [Individual Pro (`$7.90`)](https://www.creem.io/product/prod_2MrXJfu2EbZ429RIB7BkLB)
- **TableSnap**: [Web App](https://tablesnap.doushahelp.win/) · [Edge (Live)](https://microsoftedge.microsoft.com/addons/detail/mgcbgaiglliaoaccajflippglcknllco) · [VS Code](https://marketplace.visualstudio.com/items?itemName=agentpulsestudio.tablesnap-xlsx) · [Individual Pro (`$6.90`)](https://www.creem.io/product/prod_79DNaxPBOszkiGXMWEFqNv)
- **Chat2Office**: [Web App](https://chat2office.doushahelp.win/) · [Edge (Live)](https://microsoftedge.microsoft.com/addons/detail/ajikefgbneajdcgdaogkfiflieachjco) · [VS Code](https://marketplace.visualstudio.com/items?itemName=agentpulsestudio.chat2office-docx) · [Individual Pro (`$4.90`)](https://www.creem.io/product/prod_6ISWKwTudwTnpB5vGsYQwN)
- **SpecSnap**: [Web App](https://lang-d.github.io/specsnap/) · [Edge (Live)](https://microsoftedge.microsoft.com/addons/detail/jfaclaalhbdfppnmmooedmpfmlkheifh) · [VS Code (Live)](https://marketplace.visualstudio.com/items?itemName=agentpulsestudio.specsnap-api) · [Included in All-Access Bundle (`$14.90`)](https://www.creem.io/product/prod_7CgK5zqZ88SZP57m7xjuJk)
- **SchemaSnap**: [Web App](https://lang-d.github.io/schemasnap/) · [Release v1.0.0 (`.vsix` / `.zip`)](https://github.com/lang-d/schemasnap/releases/tag/v1.0.0) · Firefox AMO in review · [Included in All-Access Bundle (`$14.90`)](https://www.creem.io/product/prod_7CgK5zqZ88SZP57m7xjuJk)
- **TypeSnap**: [Web App](https://lang-d.github.io/typesnap/) · [GitHub](https://github.com/lang-d/typesnap) · [Included in All-Access Bundle (`$14.90`)](https://www.creem.io/product/prod_7CgK5zqZ88SZP57m7xjuJk)
- **MCP Server (`io.github.lang-d/agentpulse-office-mcp` `v1.2.0`, 7 tools)**: [GitHub](https://github.com/lang-d/agentpulse-office-mcp) · [One-Click `.mcpb`](https://github.com/lang-d/agentpulse-office-mcp/releases/download/v1.2.0/agentpulse-office-mcp-1.2.0.mcpb)

## Privacy & Pricing

- **Free Daily Tier**: Real binary exports every day with zero account or credit card required.
- **Pro Lifetime Key (`$14.90` once)**: Unlocks unlimited decks, rows, endpoints, and all Pro themes across Portable HTML, Web apps, Edge/Firefox extensions, and VS Code.
- **Local-First Guarantee**: Documents never leave your device. The only outbound network request happens if you manually enter a license key to activate Pro via Creem's keyless client endpoint (`api.creem.io/v1/client/licenses/activate`).
