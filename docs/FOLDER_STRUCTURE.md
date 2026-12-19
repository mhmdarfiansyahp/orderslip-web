# OrderSlip Web – Struktur Folder

Web admin untuk OrderSlip. Satu aplikasi melayani dua peran:

- **Owner** (pemilik usaha): dashboard, riwayat nota, barang, kontak, profil usaha. Fiturnya sama dengan aplikasi mobile, dalam tampilan layar lebar.
- **SuperAdmin**: daftar semua usaha dan pengguna.

Repo: `orderslip-web` (terpisah dari backend dan mobile).
Stack: Vue 3 + Vite + TypeScript + Tailwind CSS 4 + Pinia + Vue Router + Axios.

---

## Setup

```bash
npm create vue@latest orderslip-web
#   TypeScript: Yes · Vue Router: Yes · Pinia: Yes · ESLint + Prettier: Yes
#   Vitest: opsional · JSX / E2E: No

cd orderslip-web
npm install axios lucide-vue-next chart.js vue-chartjs sweetalert2 html-to-image
npm install -D tailwindcss @tailwindcss/vite
```

Saat dev, `VITE_API_URL` dikosongkan dan Vite meneruskan `/api` ke backend (bawaan `http://localhost:5171`). Untuk backend lain, buat `.env.development.local` (tidak ikut git):

```
API_PROXY=https://alamat-server
```

Saat deploy ke Vercel, isi `VITE_API_URL` dengan URL API dan izinkan origin web di CORS backend (lihat Activity Plan F10.1).

---

## Struktur

```
orderslip-web/
├── .env.development
├── .env.production                 // VITE_API_URL produksi
├── index.html
├── vite.config.ts                  // plugin vue + tailwindcss, alias '@' → src, proxy /api
├── vercel.json                     // rewrite semua path ke index.html (SPA)
├── public/
│   └── favicon.svg                 // logo OrderSlip
└── src/
    ├── main.ts                     // createApp + pinia + router + import main.css
    ├── App.vue                     // pilih layout dari route.meta, lalu <RouterView />
    │
    ├── assets/
    │   ├── main.css                // @import "tailwindcss" + @theme + aturan cetak
    │   └── logo.svg
    │
    ├── core/                       // tidak tahu apa-apa soal fitur
    │   ├── config.ts               // apiUrl dari import.meta.env.VITE_API_URL
    │   ├── api/
    │   │   ├── http.ts             // instance axios + interceptor token + 401 → sesi habis
    │   │   └── api-error.ts        // { error: "..." } dari API → pesan untuk UI
    │   ├── auth/
    │   │   └── token-storage.ts    // simpan/baca/hapus token (localStorage)
    │   ├── router/
    │   │   ├── index.ts            // createRouter + guard login & role
    │   │   └── routes.ts           // daftar route (lihat tabel di bawah)
    │   └── utils/
    │       ├── format.ts           // rupiah, qty koma, tanggal Indonesia (Intl)
    │       ├── debounce.ts         // untuk kotak cari
    │       ├── xlsx.ts              // ekspor riwayat nota ke Excel, tanpa pustaka
    │       ├── xlsx.check.ts       // cek: node src/core/utils/xlsx.check.ts
    │       ├── slip-rules.ts       // Total Qty dan nomor WhatsApp
    │       └── slip-rules.check.ts // cek: node src/core/utils/slip-rules.check.ts
    │
    ├── data/
    │   └── templates.json          // template usaha (dipakai items dan admin)
    │
    ├── types/                      // bentuk data dari API (sama dengan model mobile)
    │   └── enums, auth, unit, item, contact, business, slip, paged, dashboard, admin (.ts)
    │
    ├── services/                   // satu file = satu kelompok endpoint, hanya memanggil API
    │   └── auth, unit, item, contact, slip, business, dashboard, admin (.service.ts)
    │
    ├── stores/
    │   └── auth.store.ts           // user saat ini, role, login(), logout()
    │
    ├── layouts/
    │   ├── AuthLayout.vue          // halaman login, tanpa menu
    │   ├── OwnerLayout.vue         // menu: Ringkasan, Riwayat, Barang, Kontak, Profil Usaha
    │   └── AdminLayout.vue         // menu: Usaha, Pengguna, Template
    │
    ├── components/                 // komponen umum, dipakai banyak fitur
    │   ├── ui/                     // AppButton, AppInput, MoneyInput, AppSelect, AppToggle, AppTabs,
    │   │                           // AppDrawer (form), AppLogo, StatusBadge, PaymentBadge, StatCard,
    │   │                           // DataTable, Pagination, SearchBox, EmptyState
    │   ├── layout/                 // AppShell, SideNav, TopBar, PageHeader
    │   └── slip/                   // SlipRow, SlipTableHead, SlipSkeletonRow (dipakai dashboard dan slips)
    │
    ├── composables/                // logika reaktif yang bisa dipakai ulang
    │   ├── useAlert.ts             // dialog SweetAlert2: sukses, konfirmasi hapus, gagal, sesi habis
    │   ├── useAsync.ts             // bungkus pemanggilan service + loading/error
    │   ├── useMarkPaid.ts          // tandai lunas + urungkan
    │   ├── useUnsavedGuard.ts      // "Tinggalkan tanpa menyimpan?"
    │   ├── useAdminList.ts
    │   └── useUserActive.ts
    │
    └── features/                   // satu folder per fitur; halaman + komponen khususnya
        ├── NotFoundPage.vue
        ├── auth/pages/             // LoginPage
        ├── dashboard/              // Owner › Ringkasan
        │   ├── pages/              // DashboardPage
        │   └── components/         // MonthlyChart, TopItems
        ├── slips/                  // Owner › Riwayat nota
        │   ├── pages/              // SlipListPage, SlipDetailPage
        │   ├── components/         // SlipFilters, NotaView (pratinjau, cetak, PNG), NotaZoom (perbesar di HP/tablet)
        │   ├── useSlipList.ts      // filter di URL, data, muat lagi, ekspor
        │   └── nota-png.ts         // unduh gambar nota
        ├── items/                  // Owner › Barang & Satuan
        │   ├── pages/              // ItemListPage
        │   ├── components/         // ItemRow, ItemFormDrawer
        │   └── seed-template.ts    // "Isi dari template Warung makan"
        ├── contacts/               // Owner › Kontak penerima
        │   ├── pages/              // ContactListPage
        │   └── components/         // ContactRow, ContactFormDrawer
        ├── business/               // Owner › Profil Usaha (kop nota)
        │   ├── pages/              // BusinessProfilePage
        │   └── components/         // LetterheadPreview, LogoField
        └── admin/                  // SuperAdmin
            ├── pages/              // BusinessListPage, BusinessDetailPage, UserListPage,
            │                       // TemplateListPage, TemplateEditPage
            ├── components/         // BusinessRow, UserRow, UserFormDrawer, TemplateCard
            └── templates.ts
```

---

## Route

| Path | Halaman | Layout | Role |
| --- | --- | --- | --- |
| `/login` | LoginPage | AuthLayout | tamu |
| `/` | → redirect sesuai role | – | – |
| `/dashboard` | DashboardPage | OwnerLayout | Owner |
| `/slips` | SlipListPage | OwnerLayout | Owner |
| `/slips/:id` | SlipDetailPage | OwnerLayout | Owner |
| `/items` | ItemListPage | OwnerLayout | Owner |
| `/contacts` | ContactListPage | OwnerLayout | Owner |
| `/business` | BusinessProfilePage | OwnerLayout | Owner |
| `/admin/businesses` | BusinessListPage | AdminLayout | SuperAdmin |
| `/admin/businesses/:id` | BusinessDetailPage | AdminLayout | SuperAdmin |
| `/admin/users` | UserListPage | AdminLayout | SuperAdmin |
| `/admin/templates` | TemplateListPage (usulan) | AdminLayout | SuperAdmin |
| `/admin/templates/:id` | TemplateEditPage (usulan) | AdminLayout | SuperAdmin |
| `/:pathMatch(.*)*` | NotFound | – | – |

Setiap route menyimpan role di `meta`:

```ts
{ path: '/dashboard', component: () => import('@/features/dashboard/pages/DashboardPage.vue'),
  meta: { layout: 'owner', roles: ['Owner'] } }
```

Guard di `router/index.ts`:

1. Belum login dan route bukan `/login` → ke `/login`.
2. Sudah login dan buka `/login` → ke beranda sesuai role (`/dashboard` atau `/admin/businesses`).
3. Role tidak ada di `meta.roles` → ke beranda sesuai role.

Role dibaca dari klaim `role` di JWT. Klaimnya sama dengan backend: `sub`, `email`, `name`, `role`, `business_id`.

---

## Aturan

1. **Alur data selalu `page → service → http`.** Halaman tidak boleh memanggil `axios` langsung. Store hanya untuk state lintas halaman (login, profil usaha). Data satu halaman cukup disimpan di halaman itu atau lewat composable.
2. **Fitur boleh memakai `components/`, `composables/`, `services/`, dan `types/`,** tapi tidak boleh mengimpor dari folder fitur lain. Kalau ada komponen yang dibutuhkan dua fitur, pindahkan ke `components/`.
3. **Panjang file.** Halaman ±200 baris. Kalau lebih panjang, pecah ke `components/` milik fitur itu (pelajaran dari `new_slip_screen.dart`).
4. **Nama file.** Komponen dan halaman pakai PascalCase (`SlipListPage.vue`). File TS biasa pakai kebab-case dengan akhiran (`slip.service.ts`, `auth.store.ts`).
5. **Token warna dan ukuran** ditulis sekali di `assets/main.css` (`@theme`), diambil dari `mobile/docs/DESIGN.md`, misalnya `--color-primary: #2563EB`. Di template pakai `bg-primary`, bukan `bg-[#2563EB]`.
6. **Teks tetap bahasa sehari-hari,** sama dengan mobile: "Tandai lunas", "Hapus", "Simpan".
7. **Rahasia tidak masuk repo.** `.env*` hanya berisi URL API. Token login disimpan di browser, bukan di kode.

---

## Catatan

- Endpoint SuperAdmin (`/api/admin/*`) dan seed akun SuperAdmin sudah ada di branch `feat/admin-api` backend (BE-10). Reset password dan Ganti password belum ada.
- Web tidak membuat nota baru. Pembuatan nota tetap di aplikasi mobile. Web untuk melihat, mengelola, dan mencetak (`NotaView` + `window.print()`).
- Token di `localStorage` paling sederhana untuk portofolio. Kalau nanti dipakai banyak usaha, pertimbangkan cookie `HttpOnly` dari backend.
