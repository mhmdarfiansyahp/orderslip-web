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
npm install axios lucide-vue-next chart.js vue-chartjs
npm install -D tailwindcss @tailwindcss/vite
```

File `.env.development` (jangan di-commit kalau berisi rahasia; URL API boleh):

```
VITE_API_URL=http://localhost:5171
```

Saat deploy ke Vercel, isi `VITE_API_URL` dengan URL Render. Backend harus mengizinkan origin web di CORS (lihat Activity Plan F10.1).

---

## Struktur

```
orderslip-web/
├── .env.development
├── .env.production                 // VITE_API_URL produksi
├── index.html
├── vite.config.ts                  // plugin vue + tailwindcss, alias '@' → src
├── vercel.json                     // rewrite semua path ke index.html (SPA)
├── public/
│   └── favicon.svg                 // logo OrderSlip
└── src/
    ├── main.ts                     // createApp + pinia + router + import main.css
    ├── App.vue                     // hanya <RouterView />
    │
    ├── assets/
    │   ├── main.css                // @import "tailwindcss" + @theme (token dari DESIGN.md)
    │   └── logo.svg
    │
    ├── core/                       // tidak tahu apa-apa soal fitur
    │   ├── config.ts               // apiUrl dari import.meta.env.VITE_API_URL
    │   ├── api/
    │   │   ├── http.ts             // instance axios + interceptor token + 401 → logout
    │   │   └── api-error.ts        // { error: "..." } dari API → pesan untuk UI
    │   ├── auth/
    │   │   └── token-storage.ts    // simpan/baca/hapus token (localStorage)
    │   ├── router/
    │   │   ├── index.ts            // createRouter + guard login & role
    │   │   └── routes.ts           // daftar route (lihat tabel di bawah)
    │   └── utils/
    │       ├── format.ts           // rupiah, qty koma, tanggal Indonesia (Intl)
    │       └── debounce.ts         // untuk kotak cari
    │
    ├── types/                      // bentuk data dari API (sama dengan model mobile)
    │   ├── enums.ts                // SlipStatus, PaymentStatus, LineType, ContactType, Role
    │   ├── auth.ts                 // LoginRequest, AuthResponse, User
    │   ├── unit.ts
    │   ├── item.ts
    │   ├── contact.ts
    │   ├── business.ts
    │   ├── slip.ts                 // Slip, SlipLine, SlipSummary
    │   ├── paged.ts                // PagedResult<T>
    │   ├── dashboard.ts
    │   └── admin.ts                // AdminBusiness, AdminUser (SuperAdmin)
    │
    ├── services/                   // satu file = satu kelompok endpoint, hanya memanggil API
    │   ├── auth.service.ts         // /api/auth
    │   ├── unit.service.ts         // /api/units
    │   ├── item.service.ts         // /api/items
    │   ├── contact.service.ts      // /api/contacts
    │   ├── slip.service.ts         // /api/slips
    │   ├── business.service.ts     // /api/business
    │   ├── dashboard.service.ts    // /api/dashboard
    │   └── admin.service.ts        // /api/admin/* (dibuat di backend BE-10)
    │
    ├── stores/                     // Pinia: hanya state yang dipakai lintas halaman
    │   ├── auth.store.ts           // user saat ini, role, login(), logout()
    │   └── business.store.ts       // profil usaha (dipakai header & kop nota)
    │
    ├── layouts/
    │   ├── AuthLayout.vue          // halaman login: tengah layar, tanpa menu
    │   ├── OwnerLayout.vue         // sidebar: Ringkasan, Riwayat, Barang, Kontak, Profil Usaha
    │   └── AdminLayout.vue         // sidebar: Usaha, Pengguna
    │
    ├── components/                 // komponen umum, dipakai banyak fitur
    │   ├── ui/
    │   │   ├── AppButton.vue       // varian primary / outline / danger, ukuran, loading
    │   │   ├── AppInput.vue        // label + input + pesan error
    │   │   ├── MoneyInput.vue      // awalan Rp + pemisah ribuan
    │   │   ├── AppSelect.vue
    │   │   ├── AppModal.vue        // kerangka dialog/form
    │   │   ├── ConfirmDialog.vue   // konfirmasi hapus (merah)
    │   │   ├── AppToast.vue        // toast hitam, dipanggil lewat useToast()
    │   │   ├── StatusBadge.vue     // Belum dibayar / Lunas
    │   │   ├── DataTable.vue       // tabel + slot kolom + kosong + memuat
    │   │   ├── Pagination.vue
    │   │   ├── SearchBox.vue
    │   │   ├── EmptyState.vue
    │   │   ├── LoadingSkeleton.vue
    │   │   └── ErrorState.vue      // pesan + tombol "Coba lagi"
    │   └── layout/
    │       ├── SideNav.vue         // menu kiri, mengikuti role
    │       ├── TopBar.vue          // nama usaha/pengguna + tombol Keluar
    │       └── PageHeader.vue      // judul halaman + subjudul + slot tombol aksi
    │
    ├── composables/                // logika reaktif yang bisa dipakai ulang
    │   ├── useToast.ts
    │   ├── useConfirm.ts           // await confirm('Hapus nota?') → boolean
    │   ├── usePagedList.ts         // page, loading, error, items, reload()
    │   └── useAsync.ts             // bungkus pemanggilan service + loading/error
    │
    └── features/                   // satu folder per fitur; halaman + komponen khususnya
        ├── auth/
        │   └── pages/
        │       └── LoginPage.vue
        │
        ├── dashboard/              // Owner › Ringkasan
        │   ├── pages/
        │   │   └── DashboardPage.vue
        │   └── components/
        │       ├── UnpaidCard.vue
        │       ├── MonthSummaryCard.vue
        │       ├── MonthlyBarChart.vue   // vue-chartjs
        │       └── TopItemsList.vue
        │
        ├── slips/                  // Owner › Riwayat nota
        │   ├── pages/
        │   │   ├── SlipListPage.vue      // filter status & tanggal, tabel, pagination
        │   │   └── SlipDetailPage.vue    // detail, tandai lunas/batal, hapus
        │   └── components/
        │       ├── SlipFilters.vue
        │       ├── SlipTable.vue
        │       └── SlipPreview.vue       // tampilan nota (sama dengan NotaView) + tombol cetak
        │
        ├── items/                  // Owner › Barang & Satuan
        │   ├── pages/
        │   │   └── ItemListPage.vue
        │   └── components/
        │       ├── ItemFormModal.vue     // tambah/ubah barang
        │       └── UnitFormModal.vue     // tambah satuan
        │
        ├── contacts/               // Owner › Kontak penerima
        │   ├── pages/
        │   │   └── ContactListPage.vue
        │   └── components/
        │       └── ContactFormModal.vue
        │
        ├── business/               // Owner › Profil Usaha (kop nota)
        │   ├── pages/
        │   │   └── BusinessProfilePage.vue
        │   └── components/
        │       └── LetterheadPreview.vue // pratinjau kop nota saat diisi
        │
        └── admin/                  // SuperAdmin
            ├── pages/
            │   ├── AdminBusinessListPage.vue
            │   ├── AdminBusinessDetailPage.vue
            │   └── AdminUserListPage.vue
            └── components/
                └── BusinessStatsCard.vue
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
| `/admin/businesses` | AdminBusinessListPage | AdminLayout | SuperAdmin |
| `/admin/businesses/:id` | AdminBusinessDetailPage | AdminLayout | SuperAdmin |
| `/admin/users` | AdminUserListPage | AdminLayout | SuperAdmin |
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

- Endpoint SuperAdmin (`/api/admin/*`) dan seed akun SuperAdmin **belum ada di backend**. Kerjakan BE-10 / F9.1 di Activity Plan dulu sebelum halaman `admin/`.
- Web tidak membuat nota baru. Pembuatan nota tetap di aplikasi mobile. Web untuk melihat, mengelola, dan mencetak (`SlipPreview` + `window.print()`).
- Token di `localStorage` paling sederhana untuk portofolio. Kalau nanti dipakai banyak usaha, pertimbangkan cookie `HttpOnly` dari backend.
