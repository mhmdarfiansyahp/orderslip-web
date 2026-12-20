# OrderSlip Web: dari desain ke kode

Desain ada di `C:\FigCraft\Order Slip.figcraft`. Komponen ada di bagian atas kanvas, dan halaman ada di bawahnya: satu kolom per halaman, state di bawah halaman utama. Warna dan ukuran diambil dari koleksi variabel **OrderSlip**, yang sama isinya dengan `handoff/main.css`.

Struktur folder mengikuti `docs/FOLDER_STRUCTURE.md`. Ikon memakai `lucide-vue-next`.


**Halaman di file desain (`Order Slip.figcraft`):**
- **Pemilik usaha (Owner)**: komponen, logo, Login (+ state), 404, 7 halaman owner versi web, baris responsif HP owner, baris "9. State HP" (y 9800), dan baris "10. Tablet (768)" (y 10800). Flow prototipe: "Pemilik usaha – Web" dan "Pemilik usaha – HP (390)".
- **Super admin**: salinan Login untuk prototipe, 4 halaman super admin versi web (+ state), baris responsif HP super admin, baris "7. State HP" (y 8500, termasuk Login HP), dan baris "8. Tablet (768)" (y 9500). Flow prototipe: "Super admin – Web" dan "Super admin – HP (390)".
- Di kode, login tetap **satu** halaman (`/login`). Role menentukan tujuan setelah masuk: Owner → `/`, Super admin → `/admin/businesses`.

## 1. Komponen bersama (`src/components/ui/`)

| Komponen di FigCraft | Varian / state | File Vue | Catatan |
| --- | --- | --- | --- |
| BigButton | Default, Hover, Focus, Loading, Disabled | `AppButton.vue` `variant="primary"` | `h-control rounded-control px-lg text-body-small font-semibold`. Loading: spinner + "Memproses…", tombol nonaktif. |
| OutlineButton | Default, Hover, Focus | `AppButton.vue` `variant="outline"` | `border border-primary text-primary`, hover `bg-primary-soft`. |
| DangerButton | Style=Solid, Style=Outline, Solid Focus | `AppButton.vue` `variant="danger"` / `"danger-outline"` | Fokus memakai cincin yang sama dengan tombol lain (`ring-primary`). |
| TextField | Default, Focus, Error | `AppInput.vue` | Label selalu terlihat ("(wajib)"/"(opsional)"), error di bawah input + `aria-describedby`. Ikon depan opsional, tombol mata untuk password. |
| Field harga "Rp" | – | `MoneyInput.vue` | Format ribuan Indonesia, simpan angka bulat. |
| Toggle | On, Off | `AppToggle.vue` | `role="switch"` + `aria-checked`. |
| Tab (filter status) | Active, Default | `AppTabs.vue` | Angka jumlah di tab; tombol dengan `aria-pressed`. |
| StatusChip (HP) | State=Active, State=Default; prop Label, Count | `AppTabs.vue` prop `variant="chip"` | Pengganti tab di bawah 768px. |
| StatusBadge | Belum dibayar, Lunas, Aktif, Nonaktif, Super admin, Owner | `StatusBadge.vue` (+ `PaymentBadge.vue` untuk status bayar nota) | Selalu ada teks, bukan warna saja. Nada: success, warning, neutral, info. |
| StatCard | Primary, Default, Memuat | `StatCard.vue` | Prop `compact` memperkecil angka di bawah 1280px (dipakai Detail Usaha, empat kartu sebaris di tablet). |
| SkeletonRow | – | `DataTable.vue` prop `loading`; `TableSkeletonRow.vue` (baris tabel), `SkeletonCard.vue` (kartu HP) | Jumlah baris skeleton = baris per halaman; muncul hanya bila memuat > 300 ms; tabel `aria-busy="true"`. |
| Pagination | State=Default, State=Memuat; prop teks Info | `Pagination.vue` | "Menampilkan 1–10 dari 24 nota". Tombol halaman 40×40, sudut 8. Varian Memuat: pager pudar, tidak bisa diklik. |
| EmptyState | prop Icon (tukar ikon), Title, Description, Tombol utama (on/off), Tombol kedua (on/off) | `EmptyState.vue` | Dipakai untuk Kosong dan Tidak ditemukan. Slot `actions` untuk tombol. |
| DrawerHeader + DrawerFooter (Barang, Kontak, Tambah pengguna) | Header: prop Title. Footer: Batal + tombol simpan (label bisa diganti, mis. "Buat akun") | `AppDrawer.vue` | Lebar 480, kanan, latar `bg-backdrop`. Isi form berbeda per halaman (slot default); header dan footer seragam. Ringkasan error di atas form. Esc/Tutup = Batal. |
| SweetAlert | Success, Warning, Error, Info, Password sementara | `composables/useAlert.ts` (SweetAlert2) | Menggantikan `AppToast`, `ConfirmDialog`, dan `useToast` di daftar PDF. Gaya ada di `main.css` (`.swal2-*`). |

### Pemakaian SweetAlert (`useAlert.ts`)

| Kapan | Jenis | Opsi penting |
| --- | --- | --- |
| Berhasil menyimpan, tandai lunas | `success` | `timer: 3000, timerProgressBar: true`. Tombol "Urungkan" untuk tandai lunas. |
| Hapus nota/barang/kontak, nonaktifkan akun | `warning` | `showCancelButton, focusCancel: true, confirmButtonColor: var(--color-danger)`, teks tombol menyebut aksinya ("Ya, hapus nota"). |
| Gagal memuat/menyimpan | `error` | Tanpa timer, tombol "Coba lagi" menjalankan ulang request. |
| 401 dari API (sesi habis, termasuk akun yang baru dinonaktifkan) | `info` | `allowOutsideClick: false, allowEscapeKey: false`, "Masuk lagi" → `/login?next=<route>`. |
| Reset password Owner | konfirmasi `warning`, lalu `info` berisi password sementara | Password 12 karakter dari API, tombol "Salin password" (bila gagal: pesan agar disalin manual). Hanya tampil sekali. Pengguna wajib menggantinya di `/change-password`. |

## 2. Komponen layout (`src/components/layout/`, `src/layouts/`)

| FigCraft | File | Catatan |
| --- | --- | --- |
| SideNav + NavItem (Default, Active, Hover, Focus) | `SideNav.vue` | Lebar 260. Menu Owner: Ringkasan, Riwayat Nota, Barang, Kontak, Profil Usaha. Menu SuperAdmin: Daftar Usaha, Daftar Pengguna. Bawah: kartu usaha/pengguna + Keluar. `aria-current="page"` untuk menu aktif. |
| Logo/Lockup | `AppLogo.vue` | Logo milik pemilik aplikasi: jangan diubah bentuk, warna, atau proporsinya. |
| Page Header | `PageHeader.vue` | Judul `text-page-title font-bold` + subjudul + slot aksi kanan. Slot `avatar` untuk inisial di kiri judul (Detail Usaha). Prop `subtitle-short` + `inline` memendekkan subjudul dan menaruh tombol di samping judul di bawah 1024px (Daftar Pengguna, Template Usaha). |
| Skip link "Lewati ke konten utama" | `OwnerLayout.vue`, `AdminLayout.vue` | `sr-only focus:not-sr-only`, menuju `<main id="konten">`. |
| Login | `AuthLayout.vue` | Tanpa sidebar. |
| TopBar (prop Initials) | `TopBar.vue` | Tampil di bawah 1024px sebagai ganti SideNav. Tombol hamburger (`aria-label="Buka menu"`, `aria-expanded`) membuka SideNav sebagai drawer kiri 260 di atas backdrop 50%. Tutup: klik backdrop, Esc, atau pilih menu; fokus dikunci di dalam drawer. |

## 3. Komponen khusus fitur (`src/features/<fitur>/components/`)

| FigCraft | Fitur | File |
| --- | --- | --- |
| StatCard (Primary, Default) | dashboard, admin | `components/ui/StatCard.vue` (bukan di folder fitur: dipakai dua fitur) |
| Grafik 6 bulan, 5 barang terbanyak | dashboard | `MonthlyChart.vue`, `TopItems.vue` (vue-chartjs) + tautan "Lihat sebagai tabel" |
| SlipCard (prop No, Penerima, Tanggal, Total; StatusBadge dan tombol Aksi bisa diganti) | slips | Bagian dari `components/slip/SlipRow.vue` (baris tabel di ≥ 768px, kartu di bawahnya). Belum dibayar → "Tandai lunas", Lunas → "Lihat detail". Tidak ada file `SlipCard.vue`. |
| TemplateCard | admin | `TemplateCard.vue` |
| SlipRow | slips | `SlipRow.vue` (baris bisa difokus: `tabindex="0"`, Enter = buka detail) |
| NotaView + NotaLine | slips | `NotaView.vue`: sama dengan gambar WA. Total Qty hanya menjumlahkan barang; baris bersatuan `rp` tidak dihitung dan kolom BANYAKNYA dikosongkan (keputusan 7 Des 2026). |
| ItemRow | items | `ItemRow.vue` (naik/turun urutan, Ubah, Hapus) |
| ContactRow | contacts | `ContactRow.vue` (badge Default, "Jadikan default") |
| BusinessRow, UserRow | admin | `BusinessRow.vue`, `UserRow.vue`: baris tabel di ≥ 1024px, kartu dua kolom (label di atas nilai, garis pemisah sebelum aksi) di bawahnya. UserRow: aksi "Reset password" (hanya Owner) dan "Nonaktifkan/Aktifkan"; akun sendiri tidak punya aksi. |
| Tambah pengguna (drawer) | admin | `UserFormDrawer.vue`: Role Owner/Super admin, nama usaha (hanya Owner), password sementara + "Buat otomatis", sakelar "Wajib ganti password saat login pertama". |

## 4. Halaman → route

| Frame di FigCraft | Route | Halaman (`features/*/pages/`) |
| --- | --- | --- |
| Login – Web (+ Error, Memproses, Akun nonaktif) | `/login` | `auth/pages/LoginPage.vue` |
| Ganti password – Web / HP (Owner dan Super admin) | `/change-password` | `auth/pages/ChangePasswordPage.vue` (dipaksa setelah reset password; "Password saat ini" tidak ditanya karena pengguna baru masuk dengan password sementara) |
| Ringkasan – Web (+ Hover, Memuat) | `/dashboard` | `dashboard/pages/DashboardPage.vue` |
| Riwayat Nota – Web (+ Kosong, Memuat, Fokus keyboard) | `/slips` | `slips/pages/SlipListPage.vue` |
| Detail Nota – Web (+ Lunas, Konfirmasi hapus) | `/slips/:id` | `slips/pages/SlipDetailPage.vue` |
| Barang – Web (+ Drawer, Kosong, Memuat, Sesi berakhir) | `/items` | `items/pages/ItemListPage.vue` |
| Kontak – Web (+ Drawer, Kosong, Memuat) | `/contacts` | `contacts/pages/ContactListPage.vue` |
| Profil Usaha – Web (+ Ada perubahan, Tersimpan, Memuat; logo usaha opsional) | `/business` | `business/pages/BusinessProfilePage.vue` |
| Daftar Usaha – Web (+ Tidak ditemukan, Memuat) | `/admin/businesses` | `admin/pages/BusinessListPage.vue` |
| Detail Usaha – Web | `/admin/businesses/:id` | `admin/pages/BusinessDetailPage.vue` |
| Daftar Pengguna – Web (+ Konfirmasi nonaktifkan, Tambah pengguna, Memuat) | `/admin/users` | `admin/pages/UserListPage.vue` |
| Template Usaha – Web (+ Ubah template) | `/admin/templates` (usulan; PDF hanya menyebut di tabel peran) | `admin/pages/TemplateListPage.vue` |
| Halaman tidak ditemukan – Web (404) | `/:pathMatch(.*)*` | `NotFoundPage.vue` |

Guard: belum login → `/login`; sudah login lalu buka `/login` → beranda sesuai peran; peran tidak cocok → beranda sesuai peran (bukan 404); `mustChangePassword` → hanya `/change-password`.

## 5. Ukuran web vs aplikasi HP

| | Web | HP (DESIGN.md) |
| --- | --- | --- |
| Tinggi tombol/input | 40 (`h-control`) | 56 |
| Sudut tombol/input | 8 (`rounded-control`) | 12 |
| Sudut kartu/dialog | 12 (`rounded-card`) | 16–20 |
| Label tombol | 14 | 17 |
| Bayangan tombol biru | tidak ada | `primaryButton` |

Warna dan nama ukuran teks sama di keduanya, jadi web dan HP tetap terlihat satu keluarga.

## 6. Responsif

| Lebar | Tata letak | Frame contoh |
| --- | --- | --- |
| ≥ 1024px | SideNav 260 + konten, tabel | semua frame "– Web" |
| 768–1023px | TopBar + drawer, stat 2 kolom, kartu 2 kolom (lebar 354, jarak 12), padding konten 24 | Ringkasan / Riwayat Nota / Detail Nota / Barang / Kontak / Profil Usaha – Tablet (768); Daftar Usaha / Detail Usaha / Daftar Pengguna / Template Usaha – Tablet (768) SuperAdmin |
| < 768px | TopBar + drawer, stat 1 kolom, tabel → SlipCard, filter status → chip, paginasi → "Muat 10 nota lagi" | Ringkasan – HP (390), Riwayat Nota – HP (390), Menu terbuka – HP (390), Detail Nota – HP (390), Barang – HP (390), Kontak – HP (390), Profil Usaha – HP (390) |
| < 768px (SuperAdmin) | TopBar + drawer (3 menu), tabel usaha/pengguna → kartu, grid template → 1 kolom, statistik detail 2x2, paginasi → "Muat 10 … lagi", drawer tambah/ubah → layar penuh | Daftar Usaha – HP (390) SuperAdmin, Detail Usaha – HP (390) SuperAdmin, Daftar Pengguna – HP (390) SuperAdmin, Template Usaha – HP (390) SuperAdmin, Menu terbuka – HP (390) SuperAdmin |

Di HP: Detail Nota menaruh tombol aksi di atas pratinjau; Barang/Kontak memakai kartu dengan aksi teks setinggi 40; Profil Usaha menaruh pratinjau kop di bawah form. Drawer tambah/ubah tampil layar penuh.

Tailwind: pakai `lg:` untuk SideNav (`hidden lg:flex`) dan `md:` untuk grid 2 kolom. Tabel tidak di-scroll horizontal di HP; diganti kartu.

**Area sentuh (UI-UX-PRO-MAX: Touch Target Size, Touch Spacing).** Di bawah 1024px (HP dan tablet) semua yang bisa diketuk minimal 44×44:
- Tombol, input, select, kolom cari, filter tanggal, chip filter, tombol kembali, tombol menu (☰), dan "Tutup" drawer: `h-11` (44). Di web (≥ 1024px) tetap `h-10` (40).
- Aksi teks ("Ubah", "Hapus", "Nonaktifkan", "Jadikan default", "Lihat detail", "+ Tambah …"): tampil sebagai teks, tapi area ketuknya 44 tinggi (`min-h-11 inline-flex items-center px-1`). Jarak antar aksi minimal 8 (desain memakai 20).
- Contoh: `class="h-10 max-lg:h-11"` untuk kontrol bersama web dan HP.

Tablet tidak punya state sendiri. Memuat, kosong, dialog, dan form di tablet memakai tampilan HP yang sama, dengan lebar 768 dan kartu 2 kolom. Dialog SweetAlert tetap di tengah dengan lebar maksimal 480 (lebar komponennya). Form tambah/ubah di tablet tampil layar penuh, sama seperti di HP.

### Pemetaan state web → HP

Layar state HP berukuran tetap 390×844 (satu layar HP). Konten di bawah batas itu sengaja terpotong karena di HP area tersebut bisa di-scroll. Nama frame mengikuti pola `Halaman – HP (390) / State`.

| State web | Versi HP | Halaman |
| --- | --- | --- |
| Login (+ Error, Memproses, Akun nonaktif) | Login – HP (390) + 3 state | Owner (sumber), salinan di Super admin |
| Ringkasan / Memuat | Ringkasan – HP (390) / Memuat (skeleton) | Owner |
| Riwayat Nota / Memuat, Kosong | Riwayat Nota – HP (390) / Memuat, / Kosong | Owner |
| Detail Nota / Konfirmasi hapus, Lunas | Detail Nota – HP (390) / Konfirmasi hapus, / Lunas | Owner |
| Barang / Memuat, Kosong, Tambah (error) | Barang – HP (390) / Memuat, / Kosong, / Tambah barang (contoh error) | Owner |
| Kontak / Memuat, Kosong, Tambah (error) | Kontak – HP (390) / Memuat, / Kosong, / Tambah kontak (contoh error) | Owner |
| Profil / Memuat, Ada perubahan, Tersimpan | Profil Usaha – HP (390) / Memuat, / Ada perubahan (footer menempel di bawah), / Tersimpan | Owner |
| Sesi berakhir | Barang – HP (390) / Sesi berakhir (contoh; dialog sama di semua halaman) | Owner |
| 404 | Halaman tidak ditemukan – HP (390) (404) | Owner |
| Daftar Usaha / Memuat, Tidak ditemukan | Daftar Usaha – HP (390) / Memuat, / Tidak ditemukan | Super admin |
| Pengguna / Memuat, Konfirmasi nonaktifkan, Tambah | Daftar Pengguna – HP (390) / Memuat, / Konfirmasi nonaktifkan, / Tambah pengguna | Super admin |
| (tidak ada frame web sendiri; tombol "Nonaktifkan akun" di Detail Usaha memakai dialog yang sama dengan Pengguna) | Detail Usaha – HP (390) / Konfirmasi nonaktifkan akun | Super admin |
| Template / Ubah template | Template Usaha – HP (390) / Ubah template (tabel jadi daftar baris) | Super admin |
| Ringkasan / Hover grafik | Tidak digambar: di HP nilai muncul saat batang grafik diketuk (lihat anotasi frame) | – |
| Riwayat / Fokus keyboard | Tidak digambar: ring fokus yang sama berlaku untuk keyboard eksternal (lihat anotasi frame) | – |
| Super admin Memuat/Kosong lain, Sesi berakhir, 404 | Tidak digambar terpisah: pakai pola skeleton, EmptyState, SweetAlert, dan 404 yang sama dengan versi owner | – |

Login ada dua salinan (Owner dan Super admin) hanya karena prototipe tidak bisa berpindah halaman. Di kode cukup satu `/login`. Ubah desain di halaman Owner dulu, lalu salin ulang ke halaman Super admin.

## 7. Catatan developer di file desain

Aturan validasi, API, dan perilaku tiap halaman ditulis sebagai anotasi **"Catatan developer"** langsung di frame atau komponennya. Buka panel anotasi di FigCraft untuk membacanya.
