# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Web admin OrderSlip (aplikasi nota/pesanan) untuk dua peran: **Owner** (dashboard, riwayat nota, barang, kontak, profil usaha) dan **SuperAdmin** (daftar usaha dan pengguna). Web tidak membuat nota baru; itu tetap di aplikasi HP. Web untuk melihat, mengelola, dan mencetak (`window.print()`).

Repo bersebelahan: `../orderslip-backend` (ASP.NET Core) dan `../orderslip-mobile` (Flutter).

Teks UI memakai bahasa Indonesia sehari-hari, sama dengan aplikasi HP ("Tandai lunas", "Hapus", "Simpan").

## Perintah

Node `^22.18.0 || >=24.12.0`.

```sh
npm run dev          # Vite dev server; /api diproxy ke localhost:5171 (ubah lewat API_PROXY di .env.development.local)
npm run build        # type-check + vite build (paralel)
npm run type-check   # vue-tsc --build
npm run lint         # oxlint lalu eslint, keduanya --fix (mengubah file)
npm run format       # prettier, hanya src/
node src/core/utils/slip-rules.check.ts   # cek aturan Total Qty dan nomor WhatsApp
node src/core/utils/xlsx.check.ts         # cek penulis file .xlsx
```

Belum ada test runner.

## Status kode

Semua halaman di desain sudah dibuat. Yang sengaja belum ada ditandai komentar `shortcut:` di kode:

- Kolom "Belum dibayar" per kontak dihitung di web (satu permintaan nota per kontak).
- Template usaha hanya baca, datanya `src/data/templates.json`.
- Cari nota dan ekspor (.xlsx, `core/utils/xlsx.ts`) dikerjakan di browser dengan mengambil semua halaman.
- Badge pembayaran menampilkan `DownPayment` dan `Credit` sebagai "Belum dibayar".
- Pemilih tanggal dan bulan adalah `<select>` bergaya (`AppSelect picker`); daftar pilihannya baru bergaya di browser yang mendukung `appearance: base-select`.

## Sumber rencana dan desain

- `docs/FOLDER_STRUCTURE.md`: struktur folder target, tabel route, guard, aturan kode.
- `docs/KOMPONEN.md`: pemetaan desain → komponen Vue, perilaku dialog, responsif, aksesibilitas. Baca sebelum membuat UI.
- `C:\FigCraft\Order Slip.figcraft`: file desain (buka lewat MCP figcraft). Aturan validasi, API, dan perilaku tiap halaman ada di anotasi "Catatan developer".
- `C:\FigCraft\handoff\main.css`: isi untuk `src/assets/main.css` (token `@theme`).

## Arsitektur

- Alur data `page → service → http`. Halaman tidak memanggil axios langsung. `core/api/http.ts` memegang instance axios, interceptor token, dan penanganan 401.
- `core/` tidak tahu soal fitur. `features/<nama>/{pages,components}` tidak boleh mengimpor fitur lain; komponen yang dipakai dua fitur pindah ke `components/`.
- Pinia hanya untuk state lintas halaman (auth, profil usaha).
- Route membawa `meta: { layout, roles }`. Guard: belum login → `/login`; sudah login membuka `/login` atau peran tidak cocok → beranda sesuai peran.
- Komponen/halaman PascalCase; file TS kebab-case berakhiran jenis (`slip.service.ts`, `auth.store.ts`). Halaman ±200 baris.
- Warna dan ukuran lewat token (`bg-primary`, `h-control`), bukan nilai arbitrer.
- Breakpoint: `lg` untuk SideNav (di bawahnya TopBar + drawer, target sentuh minimal 44px); di bawah `lg` tabel diganti kartu (2 kolom di `md`).

## Keputusan saat dokumen berbeda

- Nama komponen/halaman mengikuti `KOMPONEN.md`; susunan folder mengikuti `FOLDER_STRUCTURE.md`.
- Beranda Owner `/dashboard`; `/` dialihkan sesuai peran.
- Dialog memakai SweetAlert2 (`composables/useAlert.ts`); drawer form memakai `<dialog>`.
- `/admin/templates` dibuat walau masih usulan.
- Komponen yang dipakai dua fitur ada di `components/` (mis. `components/slip/`).
- Data yang dipakai dua fitur ada di `src/data/` (mis. `templates.json`).
- Total Qty hanya baris barang, bukan satuan `rp`. Web menghitungnya sendiri dari baris nota (`core/utils/slip-rules.ts`); `totalQty` API dan Ringkasan memakai aturan yang sama.

## Kontrak backend

- URL dev `http://localhost:5171`. Dokumentasi API interaktif di `/scalar`.
- CORS backend memakai daftar putih: variabel lingkungan `Cors__AllowedOrigins` (origin web, dipisah koma; kosong = semua origin asing ditolak). Dev aman karena proxy Vite (`VITE_API_URL` kosong). Produksi (Vercel): `VITE_API_URL` di `.env.production`, origin API yang sama di `connect-src` pada `vercel.json`, dan origin web di `Cors__AllowedOrigins`. API memasang header keamanan sendiri (nosniff, CSP, HSTS); web memasangnya lewat `vercel.json`. Menambah sumber luar (font, gambar, API) berarti menambahnya ke CSP.
- Endpoint `/api/admin/*` (usaha, pengguna, buat akun, aktif/nonaktif, reset password) dan `POST /api/auth/change-password` ada di backend. Akun Super admin pertama dibuat dari `SuperAdmin:Email`/`SuperAdmin:Password` saat API menyala. Setelah reset, `user.mustChangePassword` true: guard hanya mengizinkan `/change-password`. Akun nonaktif langsung ditolak di setiap permintaan (cek `IsActive` saat validasi token); reset/ganti password memutus sesi lama (klaim `pwd` di token; `change-password` membalas token baru).
- Klaim JWT: `sub`, `email`, `name`, `role` (`Owner` | `SuperAdmin`), `business_id`.
- Error bisnis berbentuk `{ "error": "..." }`; error 500 berbentuk ProblemDetails (`detail`); body yang tidak valid dibalas 400 otomatis dari `[ApiController]` berbentuk ValidationProblemDetails (`errors`). Login gagal juga membalas 401, jadi interceptor "sesi habis" harus mengecualikannya.
- Enum dikirim sebagai string. Definisinya di `../orderslip-backend/OrderSlip.Domain/Enums/Enums.cs`; `PaymentStatus` punya empat nilai (`Unpaid`, `DownPayment`, `Credit`, `Paid`).

## Default working styles

- Always use `caveman` skill at `ultra` level for every response in this project.
- Always use `ponytail` at `full` level for every task in this project.
- Automatically use `ui-ux-pro-max` for UI/UX, frontend design, styling, layout, component, and visual tasks.
- Automatically use `using-agent-skills` for discovering and applying the right workflow skill for any task.
- Do not require slash commands to activate these defaults.
- Stop Caveman when the user says `stop caveman` or `normal mode`.
- Stop Ponytail when the user says `stop ponytail` or `normal mode`.
- Respone menggunakan bahasa indonesia

### Available Skills for Prompting

The following skills are available and can be automatically discovered when needed:

- `api-and-interface-design` - Guides stable API and interface design
- `banner-design` - Design banners for social media, ads, website heroes
- `brand` - Brand voice, visual identity, messaging frameworks
- `browser-testing-with-devtools` - Tests in real browsers via Chrome DevTools
- `ci-cd-and-automation` - Automates CI/CD pipeline setup
- `code-review-and-quality` - Conducts multi-axis code review
- `code-simplification` - Simplifies code for clarity
- `constraint-driven-development` - Establishes quality bar as a written contract
- `context-engineering` - Optimizes agent context setup
- `debugging-and-error-recovery` - Systematic root-cause debugging
- `deprecation-and-migration` - Manages deprecation and migration
- `design-system` - Token architecture, component specifications
- `design` - Comprehensive design skill: brand identity, design tokens
- `documentation-and-adrs` - Records decisions and documentation
- `doubt-driven-development` - Subjects every non-trivial decision to adversarial review
- `frontend-ui-engineering` - Builds production-quality, accessible user interfaces
- `git-workflow-and-versioning` - Structures git workflow practices
- `idea-refine` - Refines raw ideas into sharp, actionable concepts
- `incremental-implementation` - Delivers changes incrementally in thin, verifiable slices
- `interview-me` - Extracts what the user actually wants
- `observability-and-instrumentation` - Instruments code for production visibility
- `performance-optimization` - Optimizes application performance
- `planning-and-task-breakdown` - Breaks work into ordered tasks
- `ponytail-audit` - Whole-repo audit for over-engineering
- `ponytail-debt` - Harvests ponytail deferrals into a debt ledger
- `ponytail-gain` - Show ponytail's measured impact as a compact scoreboard
- `ponytail-help` - Quick-reference card for all ponytail modes, skills, and commands
- `ponytail-review` - Code review focused exclusively on over-engineering
- `security-and-hardening` - Hardens code against vulnerabilities
- `shipping-and-launch` - Prepares production launches
- `slides` - Create strategic HTML presentations with Chart.js
- `source-driven-development` - Grounds implementation decisions in official documentation
- `spec-driven-development` - Creates specs before coding
- `test-driven-development` - Drives development with tests using the red-green-refactor loop
- `ui-styling` - Create beautiful, accessible user interfaces with shadcn/ui

### Skill Usage Guide

To use a specific skill when you want to work on a particular type of task:

1. **Identify your development phase**: Use `using-agent-skills` to discover which skill is appropriate for your task
2. **Specify the skill in your prompt**: Start your prompt with `Skill: <skill-name>`
3. **The skill will be automatically loaded and applied**: Based on your task requirements

For example:

- `Skill: frontend-ui-engineering Build a responsive dashboard component`
- `Skill: test-driven-development Write tests for the user authentication flow`
- `Skill: api-and-interface-design Design a RESTful API for the orders endpoint`
