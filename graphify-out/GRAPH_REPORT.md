# Graph Report - orderslip-web  (2026-12-17)

## Corpus Check
- Corpus is ~24,076 words - fits in a single context window. You may not need a graph.

## Summary
- 646 nodes · 1407 edges · 39 communities (33 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.88)
- Token cost: 192,865 input · 0 output

## Community Hubs (Navigation)
- Nota dan Alert
- Routes dan Halaman Umum
- Kontak dan Aturan Nota
- Format dan Baris Data
- Barang dan Template
- Shell dan Form User
- SuperAdmin List
- Profil Usaha
- Auth dan HTTP
- Slip Service dan PNG
- Dev Dependencies
- Filter dan Input
- Chart Bulanan
- Package Metadata
- Fitur dan Layout (Docs)
- Tooling README
- Dashboard Data
- Dokumen Proyek
- Halaman Dashboard
- Aturan Arsitektur
- Runtime Dependencies
- NPM Scripts
- Kontrak Backend
- TSConfig App
- SideNav
- Oxlint Config
- App Drawer
- ESLint Config
- Vite Config
- Prettier Config
- Helper Bulan
- Favicon
- Stack dan Entry HTML
- TSConfig Root
- Auth Feature (Docs)
- Node Engine
- Vercel Config

## God Nodes (most connected - your core abstractions)
1. `vue` - 39 edges
2. `errorMessage()` - 37 edges
3. `alertError()` - 31 edges
4. `lucide-vue-next` - 25 edges
5. `alertSuccess()` - 22 edges
6. `vue-router` - 18 edges
7. `KOMPONEN.md (design to code mapping)` - 18 edges
8. `useAsync()` - 15 edges
9. `confirmDanger()` - 14 edges
10. `useAuthStore` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Architecture rules` --semantically_similar_to--> `Data flow page -> service -> http`  [INFERRED] [semantically similar]
  docs/FOLDER_STRUCTURE.md → CLAUDE.md
- `Architecture rules` --semantically_similar_to--> `Feature folder isolation`  [INFERRED] [semantically similar]
  docs/FOLDER_STRUCTURE.md → CLAUDE.md
- `Total Qty computed in web` --semantically_similar_to--> `Total Qty rule excludes rp rows (7 Des 2026)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/KOMPONEN.md
- `Responsive breakpoints lg/md` --semantically_similar_to--> `Responsive layout rules`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/KOMPONEN.md
- `Vercel deployment` --conceptually_related_to--> `Backend API contract`  [INFERRED]
  docs/FOLDER_STRUCTURE.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Type support for .vue files** — readme_vue_tsc, readme_volar, readme_typescript [EXTRACTED 1.00]
- **Owner feature pages under OwnerLayout** — docs_folder_structure_feature_dashboard, docs_folder_structure_feature_slips, docs_folder_structure_feature_items, docs_folder_structure_feature_contacts, docs_folder_structure_feature_business, docs_folder_structure_owner_layout [EXTRACTED 1.00]
- **Auth and session flow** — docs_folder_structure_feature_auth, src_stores_auth_store, docs_folder_structure_token_storage, docs_folder_structure_http_client, docs_folder_structure_router_guard, docs_komponen_session_expired [INFERRED 0.85]

## Communities (39 total, 6 thin omitted)

### Community 0 - "Nota dan Alert"
Cohesion: 0.08
Nodes (55): alertError(), alertSessionExpired(), alertSuccess(), base, confirmDanger(), target(), useAsync(), reload() (+47 more)

### Community 1 - "Routes dan Halaman Umum"
Cohesion: 0.06
Nodes (37): vue-router, OrderSlip Logo (receipt with amber send badge), Logo palette: blue gradient #3B82F6 to #1E40AF, accent #2563EB, amber #F59E0B, Receipt / nota with zigzag edge, line items and totals, Amber circular paper-plane send badge, props, variants, tones (+29 more)

### Community 2 - "Kontak dan Aturan Nota"
Cohesion: 0.07
Nodes (37): arisan, item(), lines, formatWhatsApp(), isValidWhatsApp(), normalizeWhatsApp(), buildXlsx(), Cell (+29 more)

### Community 3 - "Format dan Baris Data"
Cohesion: 0.07
Nodes (30): Feature: slips, NotaView print via window.print(), SlipCard.vue, auth, props, router, id, model (+22 more)

### Community 4 - "Barang dan Template"
Cohesion: 0.10
Nodes (33): addUnit(), emit, errors, form, moveTo(), nameError, nameTouched, newUnit (+25 more)

### Community 5 - "Shell dan Form User"
Cohesion: 0.07
Nodes (26): lucide-vue-next, layout, layouts, route, drawer, open, route, autoId (+18 more)

### Community 6 - "SuperAdmin List"
Cohesion: 0.10
Nodes (25): model, from, pages, props, to, totalPages, useAdminList(), debounce() (+17 more)

### Community 7 - "Profil Usaha"
Cohesion: 0.09
Nodes (25): busy, error, input, pick(), props, show(), url, auth (+17 more)

### Community 8 - "Auth dan HTTP"
Cohesion: 0.14
Nodes (18): axios, pinia, sweetalert2, onUnauthorized(), claims(), clearSession(), loadSession(), saveSession() (+10 more)

### Community 9 - "Slip Service dan PNG"
Cohesion: 0.15
Nodes (17): html-to-image, busy, dialog, image, open(), props, renderNota(), deleteSlip() (+9 more)

### Community 10 - "Dev Dependencies"
Cohesion: 0.10
Nodes (21): devDependencies, eslint, eslint-config-prettier, eslint-plugin-oxlint, eslint-plugin-vue, jiti, npm-run-all2, oxlint (+13 more)

### Community 11 - "Filter dan Input"
Cohesion: 0.12
Nodes (15): vue, id, model, id, model, id, input, model (+7 more)

### Community 12 - "Chart Bulanan"
Cohesion: 0.14
Nodes (16): chart.js, vue-chartjs, rupiah(), asTable, compact, css, data, decorations (+8 more)

### Community 13 - "Package Metadata"
Cohesion: 0.12
Nodes (15): name, private, type, version, jiti, npm-run-all2, oxlint, prettier (+7 more)

### Community 14 - "Fitur dan Layout (Docs)"
Cohesion: 0.18
Nodes (10): Missing /api/admin/* endpoints, Owner Role, SuperAdmin Role, Business templates (templates.json, read-only), AdminLayout, Feature: admin (SuperAdmin), Feature: business profile, Feature: contacts (+2 more)

### Community 15 - "Tooling README"
Cohesion: 0.23
Nodes (11): ESLint linting (npm run lint), npm run build (type-check, compile, minify), npm run dev (hot-reload development), orderslip-web, TypeScript, Vite, Vite Configuration Reference, Vue (Official) / Volar extension (+3 more)

### Community 16 - "Dashboard Data"
Cohesion: 0.20
Nodes (9): http, max, props, skeletonLines, top, DashboardSummary, MonthlyTotal, TopItem (+1 more)

### Community 17 - "Dokumen Proyek"
Cohesion: 0.25
Nodes (9): orderslip-mobile (Flutter), OrderSlip Web Admin, Route table, KOMPONEN.md (design to code mapping), AppTabs.vue (tab/chip), DataTable.vue (loading skeleton), FigCraft design file (Order Slip.figcraft), Owner home after login: / (per KOMPONEN.md) (+1 more)

### Community 18 - "Halaman Dashboard"
Cohesion: 0.20
Nodes (7): Feature: dashboard, { busyId, pay }, { data, error, loading, reload }, months, previous, selected, getDashboard()

### Community 19 - "Aturan Arsitektur"
Cohesion: 0.22
Nodes (4): core/api/http.ts axios instance, Services layer, Session expired dialog (401 -> /login?next), useAlert.ts (SweetAlert2)

### Community 20 - "Runtime Dependencies"
Cohesion: 0.20
Nodes (10): dependencies, axios, chart.js, html-to-image, lucide-vue-next, pinia, sweetalert2, vue (+2 more)

### Community 21 - "NPM Scripts"
Cohesion: 0.20
Nodes (10): scripts, build, build-only, dev, format, lint, lint:eslint, lint:oxlint (+2 more)

### Community 22 - "Kontrak Backend"
Cohesion: 0.22
Nodes (7): Backend API contract, JWT claims (sub, email, name, role, business_id), orderslip-backend (ASP.NET Core), PaymentStatus enum (Unpaid, DownPayment, Credit, Paid), Router guard rules, Vercel deployment, Vite /api proxy (API_PROXY)

### Community 23 - "TSConfig App"
Cohesion: 0.22
Nodes (8): @vue/tsconfig/tsconfig.dom.json, compilerOptions, noUncheckedIndexedAccess, paths, tsBuildInfoFile, exclude, extends, include

### Community 24 - "SideNav"
Cohesion: 0.25
Nodes (7): TopBar.vue + drawer menu, auth, displayName, isOwner, logout(), route, router

### Community 25 - "Oxlint Config"
Cohesion: 0.29
Nodes (6): categories, correctness, env, browser, plugins, $schema

### Community 26 - "App Drawer"
Cohesion: 0.29
Nodes (5): close(), dialog, emit, props, summary

### Community 27 - "ESLint Config"
Cohesion: 0.33
Nodes (5): eslint, eslint-config-prettier, eslint-plugin-oxlint, eslint-plugin-vue, @vue/eslint-config-typescript

### Community 28 - "Vite Config"
Cohesion: 0.33
Nodes (4): @tailwindcss/vite, vite, vite-plugin-vue-devtools, @vitejs/plugin-vue

### Community 29 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, $schema, semi, singleQuote

### Community 30 - "Helper Bulan"
Cohesion: 0.40
Nodes (5): monthName(), recentMonths(), range, change, notFound

### Community 31 - "Favicon"
Cohesion: 0.50
Nodes (4): OrderSlip Favicon (receipt with price tag badge), Amber Circular Badge with White Pointer Icon, OrderSlip Icon Palette (blue gradient, #2563EB, #F59E0B), Receipt/Nota Illustration with Zigzag Edge

### Community 33 - "Stack dan Entry HTML"
Cohesion: 0.67
Nodes (3): Stack: Vue 3, Vite, TypeScript, Tailwind 4, Pinia, Vue Router, Axios, index.html SPA entry, Inter font (Google Fonts)

## Ambiguous Edges - Review These
- `Route table` → `Owner home after login: / (per KOMPONEN.md)`  [AMBIGUOUS]
  docs/KOMPONEN.md · relation: conceptually_related_to

## Knowledge Gaps
- **30 isolated node(s):** `@tsconfig/node24`, `@types/node`, `@vue/tsconfig`, `jiti`, `npm-run-all2` (+25 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 292 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vue` connect `Filter dan Input` to `Nota dan Alert`, `Routes dan Halaman Umum`, `Kontak dan Aturan Nota`, `Format dan Baris Data`, `Barang dan Template`, `Shell dan Form User`, `SuperAdmin List`, `Profil Usaha`, `Auth dan HTTP`, `Slip Service dan PNG`, `Chart Bulanan`, `Package Metadata`, `Dashboard Data`, `Halaman Dashboard`, `SideNav`, `App Drawer`?**
  _High betweenness centrality (0.238) - this node is a cross-community bridge._
- **What connects `@tsconfig/node24`, `@types/node`, `@vue/tsconfig` to the rest of the system?**
  _30 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Nota dan Alert` be split into smaller, more focused modules?**
  _Cohesion score 0.08438228438228439 - nodes in this community are weakly interconnected._
- **Why does `lucide-vue-next` connect `Shell dan Form User` to `Nota dan Alert`, `Routes dan Halaman Umum`, `Kontak dan Aturan Nota`, `Format dan Baris Data`, `Barang dan Template`, `SuperAdmin List`, `Profil Usaha`, `Slip Service dan PNG`, `Filter dan Input`, `Package Metadata`, `Halaman Dashboard`, `SideNav`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `Routes dan Halaman Umum` be split into smaller, more focused modules?**
  _Cohesion score 0.05725490196078432 - nodes in this community are weakly interconnected._
- **Why does `KOMPONEN.md (design to code mapping)` connect `Dokumen Proyek` to `Routes dan Halaman Umum`, `Format dan Baris Data`, `Shell dan Form User`, `SuperAdmin List`, `Filter dan Input`, `Aturan Arsitektur`, `SideNav`, `App Drawer`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Route table` and `Owner home after login: / (per KOMPONEN.md)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._