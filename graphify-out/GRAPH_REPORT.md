# Graph Report - orderslip-web  (2026-12-10)

## Corpus Check
- Corpus is ~752 words - fits in a single context window. You may not need a graph.

## Summary
- 122 nodes · 132 edges · 14 communities (11 shown, 3 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 41,264 input · 0 output

## Community Hubs (Navigation)
- Dev Tooling Dependencies
- Package Manifest
- App Bootstrap and State
- README Dev Workflow
- NPM Scripts
- App TypeScript Config
- Runtime Dependencies
- Oxlint Config
- ESLint Config
- Vite Build Config
- Prettier Config
- Root TypeScript Config
- Node Engine Requirement

## God Nodes (most connected - your core abstractions)
1. `scripts` - 10 edges
2. `orderslip-web` - 10 edges
3. `compilerOptions` - 4 edges
4. `pinia` - 3 edges
5. `vue` - 3 edges
6. `Vite` - 3 edges
7. `Vue (Official) / Volar extension` - 3 edges
8. `vue-tsc type checking` - 3 edges
9. `index.html (app entry page)` - 3 edges
10. `env` - 2 edges

## Surprising Connections (you probably didn't know these)
- `index.html (app entry page)` --conceptually_related_to--> `Vite`  [INFERRED]
  index.html → README.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Type support for .vue files** — readme_vue_tsc, readme_volar, readme_typescript [EXTRACTED 1.00]

## Communities (14 total, 3 thin omitted)

### Community 0 - "Dev Tooling Dependencies"
Cohesion: 0.10
Nodes (21): devDependencies, eslint, eslint-config-prettier, eslint-plugin-oxlint, eslint-plugin-vue, jiti, npm-run-all2, oxlint (+13 more)

### Community 1 - "Package Manifest"
Cohesion: 0.10
Nodes (19): name, private, type, version, axios, chart.js, jiti, lucide-vue-next (+11 more)

### Community 2 - "App Bootstrap and State"
Cohesion: 0.21
Nodes (8): #app mount element, index.html (app entry page), pinia, vue, vue-router, app, router, useCounterStore

### Community 3 - "README Dev Workflow"
Cohesion: 0.23
Nodes (11): ESLint linting (npm run lint), npm run build (type-check, compile, minify), npm run dev (hot-reload development), orderslip-web, TypeScript, Vite, Vite Configuration Reference, Vue (Official) / Volar extension (+3 more)

### Community 4 - "NPM Scripts"
Cohesion: 0.20
Nodes (10): scripts, build, build-only, dev, format, lint, lint:eslint, lint:oxlint (+2 more)

### Community 5 - "App TypeScript Config"
Cohesion: 0.22
Nodes (8): @vue/tsconfig/tsconfig.dom.json, compilerOptions, noUncheckedIndexedAccess, paths, tsBuildInfoFile, exclude, extends, include

### Community 6 - "Runtime Dependencies"
Cohesion: 0.25
Nodes (8): dependencies, axios, chart.js, lucide-vue-next, pinia, vue, vue-chartjs, vue-router

### Community 7 - "Oxlint Config"
Cohesion: 0.29
Nodes (6): categories, correctness, env, browser, plugins, $schema

### Community 8 - "ESLint Config"
Cohesion: 0.33
Nodes (5): eslint, eslint-config-prettier, eslint-plugin-oxlint, eslint-plugin-vue, @vue/eslint-config-typescript

### Community 9 - "Vite Build Config"
Cohesion: 0.33
Nodes (4): @tailwindcss/vite, vite, vite-plugin-vue-devtools, @vitejs/plugin-vue

### Community 10 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, $schema, semi, singleQuote

## Knowledge Gaps
- **20 isolated node(s):** `axios`, `chart.js`, `lucide-vue-next`, `vue-chartjs`, `@tsconfig/node24` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 82 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `Dev Tooling Dependencies` to `Package Manifest`?**
  _High betweenness centrality (0.236) - this node is a cross-community bridge._
- **What connects `axios`, `chart.js`, `lucide-vue-next` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dev Tooling Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `index.html (app entry page)` connect `App Bootstrap and State` to `README Dev Workflow`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `Package Manifest` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `Vite` connect `README Dev Workflow` to `App Bootstrap and State`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._