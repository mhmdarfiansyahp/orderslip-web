# Dokumentasi Aplikasi Pesan Daging via WhatsApp

12 Nov 2026 · @boam

## Ringkasan

Aplikasi ini membantu orang tua mencatat pesanan daging (jenis, jumlah kg, harga, catatan), lalu membuat **nota bergambar** yang langsung dibagikan ke WhatsApp penerima. Contoh nota 21/08/2026 (Soto & Sate Betawi Pak Totong, Kepada Yth. Uki) adalah contoh hasil akhir yang diharapkan.

- **Pengguna:** orang tua, dipakai di HP Android.
- **Kop nota (pengirim):** profil usaha orang tua (penjual soto), yaitu "Soto & Sate Betawi Pak Totong, Ujung Harapan, Bahagia, Bekasi Utara".
- **Penerima:** kontak di bagian "Kepada Yth." yaitu Uki, pedagang daging langganan (saat ini satu-satunya penerima), dengan nomor WA tujuan.
- **Hasil akhir:** gambar nota (PNG) berisi tabel item, Total Qty, Total, tanda terima, serta tanggal & jam cetak, lalu dibagikan lewat menu Share ke WhatsApp.
- **Tujuan:** pesanan rapi dan lengkap, total langsung terhitung, nota terlihat resmi, dan riwayat tersimpan untuk dicocokkan.

Isi nota acuan: 9 baris item, total 1.642.500, termasuk satu baris potongan arisan (Arisa −200.000) dan catatan di bawah item ("iganya 10").

## Alur penggunaan

Satu pesanan selesai dalam 5 langkah, tanpa login.

1. **Buka aplikasi** → langsung tampil layar "Nota Baru" dengan tanggal hari ini dan kop usaha sudah terisi.
2. **Pilih penerima** (Kepada Yth.) dari daftar kontak, misalnya Uki.
3. **Tambah item**: pilih barang (Bbt, Paru, Tetelan, Tulangan, dst.), isi jumlah dengan tombol − / + (langkah 0,5 kg), harga terisi otomatis dari harga terakhir dan bisa diubah, tambah catatan bila perlu (contoh: "iganya 10").
4. **Cek ringkasan**: daftar item, Total Qty, dan Total.
5. **Tekan "Bagikan ke WhatsApp"** → aplikasi membuat gambar nota, lalu membuka menu Share. Pilih WhatsApp, pilih chat penerima, kirim.
   - Nota otomatis tersimpan di Riwayat dengan status "Terkirim" beserta tanggal & jam cetak.

Alur tambahan:

- **Salin nota:** dari Riwayat, tekan "Salin" untuk memakai item nota lama di nota baru.
- **Bagikan ulang:** nota lama bisa dibuat ulang gambarnya dan dikirim lagi, misalnya bila chat nota tertimbun atau terhapus.

## Daftar fitur

Versi pertama (MVP) cukup P1. P2 dan P3 ditambahkan setelah orang tua nyaman memakai.

| Prioritas | Fitur | Keterangan |
| --- | --- | --- |
| P1 | Nota Baru | Pilih penerima, tambah item (qty, harga, catatan) |
| P1 | Buat gambar nota | Render tampilan nota seperti contoh menjadi PNG |
| P1 | Bagikan ke WhatsApp | Share gambar nota lewat share sheet Android ke WhatsApp |
| P1 | Master Barang | Nama, satuan (kg/pcs/rp), harga terakhir, urutan tampil |
| P1 | Profil Usaha | Nama usaha & alamat untuk kop nota, teks penutup ("Thank You") |
| P1 | Kontak Penerima | Nama dan nomor WA penerima (Kepada Yth.) |
| P1 | Hitung otomatis | Jumlah per baris, Total Qty, Total |
| P1 | Potongan / baris negatif | Potongan arisan, contoh di nota: "Arisa −200.000" |
| P1 | Simpan lokal | Data tetap ada tanpa internet |
| P2 | Riwayat Nota | Daftar per tanggal, status Draf / Terkirim / Lunas, bagikan ulang |
| P2 | Salin nota | Salin nota lama jadi nota baru |
| P2 | Tandai lunas | Nota dibayar cash keesokan harinya: satu ketukan mengubah status jadi Lunas dan mencatat tanggal bayar |
| P2 | Teks ringkas | Opsi kirim versi teks bila penerima minta (lihat bagian Nota) |
| P3 | Ekspor PDF / cetak printer Bluetooth | Untuk printer thermal 58/80 mm |
| P3 | Rekap bulanan & cadangan data | Total per item per bulan, ekspor/impor JSON |

## Struktur data

Cukup 5 tabel. Kolom id dan FK yang ditulis "integer" di bawah dibuat sebagai UUID, dan setiap tabel ditambah created\_at, updated\_at, deleted\_at (lihat Persiapan sinkron). Harga dan nama barang disalin ke item nota saat dibuat, supaya riwayat tidak berubah kalau harga master diubah.

**profil\_usaha** (satu baris, untuk kop nota)

| Kolom | Tipe | Contoh |
| --- | --- | --- |
| id | integer (PK) | 1 |
| nama\_usaha | text | Soto & Sate Betawi Pak Totong |
| alamat | text | Ujung Harapan, Bahagia, Bekasi Utara |
| teks\_penutup | text | \*\*\* Thank You \*\*\* |

**penerima**

| Kolom | Tipe | Contoh |
| --- | --- | --- |
| id | integer (PK) | 1 |
| nama | text | Uki |
| no\_wa | text | 6281234567890 |
| is\_default | boolean | true |

**barang**

| Kolom | Tipe | Contoh |
| --- | --- | --- |
| id | integer (PK) | 3 |
| nama | text | Tetelan |
| satuan | text: kg / pcs / rp | kg |
| harga | integer (rupiah) | 115000 |
| urutan | integer | 3 |
| aktif | boolean | true |

**nota**

| Kolom | Tipe | Contoh |
| --- | --- | --- |
| id | integer (PK) | 12 |
| penerima\_id | integer (FK) | 1 |
| nama\_penerima | text (salinan) | Uki |
| tanggal | date (tanggal pesanan) | 2026-08-20 |
| status | text: draf / terkirim / lunas | terkirim |
| total | integer | 1642500 |
| dibayar\_at | datetime, null (kosong = belum dibayar) | 2026-08-22 09:00 |
| dicetak\_at | datetime, null | 2026-08-21 21:38:39 |
| path\_gambar | text, null | /nota/nota\_12.png |

**nota\_item**

| Kolom | Tipe | Contoh |
| --- | --- | --- |
| id | integer (PK) | 40 |
| nota\_id | integer (FK) | 12 |
| barang\_id | integer (FK), null | 4 |
| nama\_barang | text (salinan) | Tulangan |
| qty | decimal (2 desimal) | 4.0 |
| satuan | text | kg |
| harga | integer (salinan) | 95000 |
| catatan | text | iganya 10 |
| urutan | integer | 4 |

Jumlah per baris = qty × harga, dihitung saat tampil. Total disimpan di tabel nota agar riwayat cepat dibuka. Status lunas ditandai lewat kolom dibayar\_at.

## Nota & cara bagikan ke WhatsApp

Hasil akhir = gambar PNG nota dengan tata letak seperti contoh 21/08/2026, dibagikan lewat menu Share Android ke WhatsApp. Gratis, tanpa WhatsApp Business API.

**Tata letak nota** (lebar gambar 1080 px, latar putih, teks hitam):

| Bagian | Isi | Sumber data |
| --- | --- | --- |
| Kop kiri | Nama usaha (besar), alamat di bawahnya | profil\_usaha |
| Kop kanan | "Tanggal: 20 Agustus 2026", "Kepada Yth." + nama penerima | nota.tanggal, nota.nama\_penerima |
| Tabel | Kolom NO, BANYAKNYA, NAMA ITEM, HARGA, JUMLAH; garis tipis antar baris | nota\_item |
| Catatan item | Baris miring abu-abu di bawah item terkait ("iganya 10") | nota\_item.catatan |
| Ringkasan kiri | Total Qty: 17,5 | jumlah qty |
| Ringkasan kanan | TOTAL (tebal, besar). Bayar/Sisa tidak ditampilkan karena dibayar cash keesokan harinya | nota.total |
| Tanda tangan | "Tanda Terima" kiri, "Hormat Kami" kanan, beri ruang kosong | tetap |
| Penutup | \*\*\* Thank You \*\*\*, tanggal & jam cetak (21/08/2026 21:38:39) | profil\_usaha, nota.dicetak\_at |

Catatan: baris "\[ Printed by e-Nota \]" berasal dari aplikasi lain; ganti dengan nama aplikasi sendiri atau hilangkan. Tanggal pesanan (20 Agustus) dan tanggal cetak (21/08) bisa berbeda, jadi simpan keduanya.

**Cara membuat gambar nota**

| Platform | Cara |
| --- | --- |
| Flutter (disarankan) | Buat widget `NotaView`. Render jadi PNG dengan paket `screenshot` (`captureFromWidget`, tidak perlu tampil di layar) atau `RepaintBoundary` + `toImage(pixelRatio: 3)`. Simpan ke folder sementara (`path_provider`). |
| Web / PWA | Elemen HTML nota → `html-to-image` atau `html2canvas` → Blob PNG |

**Cara membagikan ke WhatsApp**

| Platform | Cara |
| --- | --- |
| Flutter | `share_plus`: `Share.shareXFiles([XFile(path)], text: caption)` → pengguna pilih WhatsApp lalu chat penerima |
| Web / PWA | `navigator.share({ files: [file], text: caption })` (didukung Chrome Android); cadangan: tombol "Unduh gambar" |
| Android native (opsional) | Intent `ACTION_SEND` dengan `setPackage("com.whatsapp")` agar langsung masuk WhatsApp tanpa pilih aplikasi |

Penting: link `wa.me/<nomor>` hanya bisa mengirim teks, tidak bisa melampirkan gambar. Jadi alur gambar selalu lewat menu Share, dan pengguna memilih chat penerima sendiri. Agar lebih mudah, simpan kontak penerima di WA dengan nama yang sama seperti di aplikasi.

**Caption** yang ikut terkirim bersama gambar:

```
Nota 20 Agustus 2026 - Uki
Total: Rp1.642.500
```

**Opsi teks (P2)**: bila penerima minta versi teks, susun daftar item lalu buka `https://wa.me/<no_wa>?text=<encodeURIComponent(teks)>`; baris contoh `1. Bbt - 3 kg x 45.000 = 135.000`.

Format angka: ribuan pakai titik (45.000), desimal pakai koma (0,5) → `NumberFormat('#,##0', 'id_ID')` dan `DateFormat('d MMMM y', 'id_ID')` dari paket `intl`.

## Desain UI untuk orang tua

Prinsipnya: sedikit layar, tombol besar, tanpa istilah teknis. Cukup 4 layar dengan navigasi bawah.

| Layar | Isi utama |
| --- | --- |
| Nota Baru (layar awal) | Tanggal, penerima, kotak-kotak barang besar; daftar item di bawah; tombol "Lihat Nota" lalu tombol hijau "Bagikan ke WhatsApp" |
| Pratinjau Nota | Tampilan nota persis seperti gambar yang akan dikirim, tombol "Ubah" dan "Bagikan ke WhatsApp" |
| Riwayat | Kartu per nota: tanggal, penerima, Total, status Belum dibayar / Lunas; tombol "Tandai lunas", "Bagikan ulang" dan "Salin" |
| Barang | Daftar barang + harga, tombol "Tambah Barang" |
| Pengaturan | Profil usaha (kop nota), daftar penerima + nomor WA, ukuran huruf |

Panduan tampilan:

- Huruf minimal 18 sp untuk isi, 22–24 sp untuk angka jumlah dan total.
- Tombol dan area sentuh minimal 56 dp tinggi; tombol − / + jumlah minimal 48 × 48 dp.
- Kontras tinggi (teks gelap di latar terang), jangan hanya mengandalkan warna untuk informasi.
- Ikon selalu disertai tulisan (contoh: ikon WA + "Kirim ke WhatsApp").
- Bahasa sehari-hari: "Hapus", "Simpan", "Kirim"; hindari "Submit", "Sync", "Draft".
- Konfirmasi sebelum menghapus pesanan atau barang; tidak ada aksi berbahaya tanpa konfirmasi.
- Pesanan yang belum dikirim tersimpan otomatis sebagai draf, jadi tidak hilang kalau HP terkunci atau ada telepon masuk.
- Isian jumlah memakai keyboard angka (`inputmode="decimal"` / `TextInputType.numberWithOptions(decimal: true)`) dan menerima koma maupun titik.

## Rekomendasi stack teknis

Stack yang dipilih: **Flutter** (aplikasi HP) + **ASP.NET Core Web API** (backend) + **PostgreSQL di Neon** (database) + **Vue** (web admin). Langsung .NET dari awal, tanpa membuat versi Go dulu, supaya API tidak ditulis dua kali.

| Bagian | Teknologi | Kapan dibuat |
| --- | --- | --- |
| Aplikasi HP | Flutter (Android), `drift` (SQLite), `riverpod` | Tahap 1, untuk orang tua, bisa offline penuh |
| Backend API | ASP.NET Core Web API, EF Core + Npgsql, JWT auth | Tahap 2, untuk login, sinkron, dan data web admin |
| Database server | PostgreSQL di Neon (proyek sudah dibuat, region Singapore) | Tahap 2 |
| Web admin | Vue 3 + TypeScript + Tailwind CSS | Tahap 2 |

Versi untuk orang tua tidak butuh backend maupun web. Backend dan web dibutuhkan untuk versi umum (multi-usaha), portofolio, dan paket Fiverr.

Paket Flutter:

Struktur folder Flutter:

- `screenshot` → render widget nota menjadi PNG (atau `RepaintBoundary` bawaan Flutter).
- `share_plus` → membagikan gambar nota ke WhatsApp lewat menu Share.
- `path_provider` → folder untuk menyimpan file PNG nota.
- `intl` → format rupiah, desimal koma, tanggal Indonesia.
- `sqflite` / `drift` → database lokal.
- `url_launcher` → hanya untuk opsi kirim teks lewat `wa.me`.
- `pdf` + `printing` (P3) → ekspor PDF / cetak printer thermal.

```
lib/
  main.dart
  data/        // database, DAO, model (profil_usaha, penerima, barang, nota, nota_item)
  services/    // nota_image_service.dart (render PNG), share_service.dart, format_service.dart
  screens/     // nota_baru, pratinjau_nota, riwayat, barang, pengaturan
  widgets/     // nota_view.dart (tata letak nota), tombol_besar, stepper_qty
```

**Backend .NET**

- Endpoint utama: `/auth` (login, refresh token), `/sync` (kirim dan ambil perubahan), serta CRUD `/barang`, `/kontak`, `/nota`, `/profil-usaha` untuk web admin, dan `/dashboard` untuk ringkasan.
- Setiap data milik satu usaha (`usaha_id` di setiap tabel), supaya satu server bisa dipakai banyak usaha.
- Connection string disimpan di user-secrets saat development dan di environment variable saat deploy, tidak pernah di-commit ke GitHub.
- Format Npgsql: `Host=...;Database=...;Username=...;Password=...;SSL Mode=Require`. Aplikasi memakai host `-pooler`; migrasi EF Core memakai host tanpa `-pooler`.

```
NotaWa.Api/            // controller / minimal API, auth, konfigurasi
NotaWa.Application/    // logika: nota, sinkron, dashboard
NotaWa.Domain/         // entity: Usaha, Kontak, Barang, Satuan, Nota, NotaItem
NotaWa.Infrastructure/ // EF Core DbContext, migrasi, repository
```

**Web admin (satu aplikasi Vue, dua peran)**

| Peran | Menu |
| --- | --- |
| Super admin (pemilik aplikasi) | Kelola akun pengguna/usaha, template jenis usaha, nanti paket langganan |
| Pemilik usaha | Dashboard ringkasan, riwayat nota + unduh gambar, barang, kontak, profil usaha, ekspor Excel |

Input nota tetap di aplikasi HP; web dipakai untuk melihat rekap dan mengatur data dari laptop.

**Persiapan sinkron (dilakukan sejak tahap 1)**

- Id setiap tabel memakai **UUID**, bukan auto-increment, supaya data dari HP tidak bentrok dengan server.
- Setiap tabel punya `created_at`, `updated_at`, dan `deleted_at` (hapus = isi `deleted_at`, bukan hapus baris).
- Dengan begitu, saat backend siap, data di HP orang tua bisa langsung dikirim ke server tanpa migrasi.

**Hosting per tahap**

| Bagian | Demo / portofolio (gratis) | Dipakai sungguhan |
| --- | --- | --- |
| Backend .NET | Render free (Docker, region Singapore); tidur setelah 15 menit tanpa traffic, bangun sekitar 1 menit | VPS Indonesia (mis. IDCloudHost) dengan Docker Compose + Nginx, atau Render berbayar |
| Database | Neon free: 1 GB per proyek, tidur saat sepi dan bangun sendiri | Neon berbayar, atau PostgreSQL di VPS yang sama |
| Web Vue | Vercel atau Cloudflare Pages (gratis) | Tetap Vercel / Cloudflare |
| APK Flutter | GitHub Releases | Play Store |

Neon dipilih daripada Supabase karena login sudah ditangani .NET, dan proyek Supabase gratis dijeda setelah 1 minggu tidak aktif sehingga demo bisa mati saat dibuka calon klien. Harga dan batas paket gratis bisa berubah; cek lagi sebelum deploy.

## Aturan validasi & perhitungan

Semua uang disimpan sebagai bilangan bulat rupiah; qty disimpan dengan maksimal 2 desimal agar tidak ada selisih pembulatan.

**Perhitungan**

- Subtotal item = qty × harga (dibulatkan ke rupiah terdekat). Contoh: 0,5 kg Paru × 75.000 = 37.500.
- Total qty = jumlah qty baris barang saja (keputusan 7 Des 2026). Baris potongan bersatuan "rp" tidak dihitung, jadi nota contoh: 18,5.
- Total estimasi = jumlah semua subtotal, termasuk baris potongan yang bernilai negatif.
- Tidak ada hitungan Sisa: setiap nota dibayar penuh secara cash keesokan harinya, jadi cukup status Belum dibayar / Lunas.
- Cek dengan nota acuan: 135.000 + 75.000 + 690.000 + 380.000 + 220.000 + 37.500 + 210.000 − 200.000 + 95.000 = **1.642.500**.

**Validasi**

| Field | Aturan | Pesan ke pengguna |
| --- | --- | --- |
| Nomor WA penerima | Wajib; hanya angka; diawali 62; 10–15 digit setelah dinormalisasi | "Nomor WhatsApp belum benar" |
| Nama barang | Wajib; maks 40 karakter; tidak boleh sama dengan barang lain | "Nama barang sudah ada" |
| Harga | Angka ≥ 0; boleh kosong (dianggap 0, tidak masuk estimasi) | - |
| Qty | > 0; maks 2 desimal (satuan tanpa desimal: bilangan bulat); maks 100.000 | "Jumlah harus lebih dari 0" |
| Pesanan | Minimal 1 item sebelum tombol Kirim aktif | Tombol Kirim abu-abu |
| Potongan | Nilai negatif hanya untuk barang bersatuan "rp" | - |

**Normalisasi nomor WA**: hapus semua selain angka → jika diawali `0` ganti dengan `62` → jika diawali `8` tambahkan `62` di depan.

## Versi umum (multi-usaha)

Aplikasi diposisikan sebagai **pembuat nota pesanan yang dikirim lewat WhatsApp**, bukan aplikasi khusus daging. Daging untuk orang tua cukup jadi satu template; strukturnya sama untuk usaha lain.

**Contoh usaha yang bisa memakai**

| Jenis usaha | Dipakai untuk | Contoh barang & satuan |
| --- | --- | --- |
| Warung makan / soto / katering | Pesan bahan ke pemasok | Daging (kg), ayam (ekor), sayur (ikat) |
| Warung sembako | Kulakan ke grosir | Beras (karung), minyak (dus), gula (kg) |
| Pedagang ayam, ikan, sayur | Nota ke pelanggan langganan | Ayam (ekor), ikan (kg), cabai (kg) |
| Toko bangunan | Nota pesanan material | Semen (sak), pasir (rit), besi (batang) |
| Agen galon / gas | Antar ke pelanggan | Galon (pcs), gas 3 kg (tabung) |
| Kue / frozen food pre-order | Nota pesanan pelanggan | Kue (box), nugget (pack) |
| Laundry kiloan | Nota cucian | Cuci setrika (kg), bed cover (pcs) |

**Fitur yang membuatnya umum**

| Fitur | Keterangan | Untuk orang tua |
| --- | --- | --- |
| Satuan bebas | kg, pcs, ekor, ikat, sak, dus, liter, box, rp; pengguna bisa tambah sendiri | kg dan rp |
| Dua mode nota | "Pesan ke pemasok" atau "Nota ke pelanggan"; menentukan label kontak dan teks di nota | Pesan ke pemasok |
| Template jenis usaha | Dipilih saat pertama buka; mengisi daftar barang, satuan, dan mode | Warung makan |
| Baris tambahan | Jenis baris: barang, potongan, diskon, ongkir, DP | Potongan arisan |
| Status bayar | Belum dibayar, Lunas, DP, Tempo (dengan jatuh tempo) | Belum dibayar / Lunas |
| Banyak kontak | Daftar pemasok dan pelanggan, ringkasan belum dibayar per kontak | Satu kontak (Uki) |
| Kop nota diatur | Logo, warna aksen, nomor nota otomatis (NT-0001), teks penutup | Nama usaha + alamat |
| Kategori barang | Mengelompokkan barang bila daftarnya panjang | Tidak perlu |

**Perubahan struktur data**

- `profil_usaha`: tambah `jenis_usaha`, `logo_path`, `warna_aksen`, `prefix_nota` (contoh "NT"), `nomor_terakhir`.
- `penerima` diganti nama jadi `kontak`: tambah `tipe` (pemasok / pelanggan), `alamat`.
- Tabel baru `satuan`: `id`, `nama` (kg, ekor, sak, …), `boleh_desimal` (true untuk kg/liter, false untuk ekor/pcs).
- Tabel baru `kategori`: `id`, `nama`, `urutan`. Kolom `barang.kategori_id` boleh kosong.
- `barang.satuan` diganti `barang.satuan_id`.
- `nota`: tambah `no_nota` (NT-0001), `mode` (pesan\_ke\_pemasok / nota\_ke\_pelanggan), `status_bayar` (belum / dp / tempo / lunas), `jumlah_dp`, `jatuh_tempo`. Kolom `penerima_id` jadi `kontak_id`.
- `nota_item`: tambah `jenis_baris` (barang / potongan / diskon / ongkir / dp). Potongan, diskon, dan DP disimpan bernilai negatif.

**Template awal (seed)**

Setiap template = satu file JSON berisi mode default, satuan, dan daftar barang. Contoh `warung_makan.json`: mode pesan ke pemasok; barang Babat, Paru, Tetelan, Tulangan, Daging (kg), Ayam (ekor), Sayur (ikat). Template lain menyusul: sembako, laundry, galon/gas, kue, toko bangunan, kosong.

**Nama aplikasi** (pilih satu): NotaKu, Nota WA, CatatPesan, KirimNota. Cek dulu ketersediaan nama di Play Store.

**Urutan pengerjaan**: bangun dulu versi orang tua sesuai dokumen ini, tapi pakai struktur data versi umum sejak awal (satuan, kontak, jenis\_baris). Template dan pengaturan lain ditambahkan setelah versi orang tua stabil, jadi tidak perlu migrasi data.

## Dashboard & versi portofolio / Fiverr

Dashboard ditambahkan sebagai tab terpisah "Ringkasan", jadi alur Nota Baru untuk orang tua tetap sederhana. Untuk portofolio dan Fiverr, dashboard ini yang membuat aplikasi terlihat sebagai produk utuh, bukan sekadar form.

**Isi dashboard (tab Ringkasan)**

| Komponen | Isi | Kenapa berguna |
| --- | --- | --- |
| Kartu Belum dibayar | Jumlah Total nota yang belum ditandai lunas | Mengingatkan nota semalam yang belum dibayar |
| Kartu bulan ini | Total belanja (Rp), total kg, jumlah nota | Gambaran belanja cepat |
| Grafik belanja per bulan | Batang, 6 bulan terakhir | Lihat naik-turun belanja |
| Top 5 barang | Batang horizontal per kg | Barang paling sering dipesan |
| Riwayat harga per barang | Garis harga dari waktu ke waktu | Harga berubah, contoh Tetelan 115.000 lalu 110.000 |
| Daftar belum lunas | Nota berstatus belum lunas, tombol "Tandai lunas" | Langsung tindak lanjut |

Paket tambahan: `fl_chart` untuk grafik. Semua angka dihitung dari tabel nota dan nota\_item dengan query agregat (SUM, GROUP BY bulan/barang), tanpa tabel baru.

**Agar layak masuk portofolio dan Fiverr**

- **Jadikan umum:** sebut aplikasinya "Nota UMKM" atau nama lain. Kop, logo, barang, dan penerima bisa diatur, jadi pedagang lain juga bisa pakai.
- **Logo di kop nota:** upload gambar logo di Profil Usaha, tampil di kiri atas nota.
- **Opsional, untuk menunjukkan kemampuan fullstack:** backend REST API (Laravel atau Go) + login + sinkron antar-HP + web admin. Tetap dibuat opsional, karena orang tua cukup versi offline.
- **Mode demo:** tombol "Isi data contoh" yang mengisi nota dan barang dummy, supaya screenshot dan video rapi tanpa data asli.
- **Privasi:** di materi portofolio jangan pakai nama asli (Pak Totong, Uki) atau angka sungguhan tanpa izin; pakai data dummy.

**Materi yang disiapkan**

- Screenshot 4–5 layar: Nota Baru, Pratinjau Nota, gambar nota di chat WA, Ringkasan, Riwayat.
- Video 30–60 detik: buat nota → pratinjau → bagikan ke WA → dashboard.
- Studi kasus singkat: masalah (pesanan manual, nota dari aplikasi lain), solusi, hasil setelah dipakai orang tua.
- Repo GitHub dengan README, screenshot, dan APK di Releases.

**Ide paket gig Fiverr** ("custom invoice / order app for small business with WhatsApp sharing")

| Paket | Isi |
| --- | --- |
| Basic | Aplikasi nota offline + kop usaha + bagikan gambar nota ke WhatsApp |
| Standard | Basic + riwayat, master barang, dashboard ringkasan |
| Premium | Standard + backend, login, sinkron multi-device, web admin, ekspor PDF |

## Tahapan pengerjaan & checklist pengujian

Urutan yang disarankan, dari yang paling dibutuhkan orang tua:

1. **Database & data awal**: 5 tabel, isi profil usaha, penerima Uki, dan barang dari nota (Bbt 45.000, Paru 75.000, Tetelan 115.000, Tulangan 95.000, Daging 210.000/kg, Arisan sebagai potongan).
2. **Widget `NotaView`**: tiru tata letak nota contoh pakai data dummy 9 item dulu, sampai hasilnya mirip.
3. **Render PNG + Share**: tombol Bagikan menghasilkan gambar dan membuka menu Share ke WhatsApp.
4. **Layar Nota Baru**: pilih penerima, tambah item, stepper qty, harga, catatan, hitung otomatis.
5. **Layar Barang & Pengaturan**: kelola master barang, profil usaha, penerima.
6. **Riwayat, Bagikan ulang, Salin** (P2).
7. **Uji coba bersama orang tua**: minta mereka membuat dan mengirim 1 nota sungguhan tanpa dibantu, catat bagian yang membingungkan.

Checklist pengujian:

- [ ] Input 9 item nota acuan menghasilkan gambar dengan Total 1.642.500 dan Total Qty 18,5 (baris potongan bersatuan rp tidak dihitung), tanpa baris Bayar/Sisa
- [ ] Gambar nota tajam saat diperbesar di WA (pixelRatio ≥ 3), tidak ada teks terpotong untuk nama barang panjang
- [ ] Nota dengan banyak item (20+) tetap utuh dalam satu gambar (tinggi gambar menyesuaikan)
- [ ] Baris catatan ("iganya 10") tampil miring di bawah item yang benar
- [ ] Baris potongan tampil negatif (−200.000) dan mengurangi Total
- [ ] Menu Share muncul dan gambar + caption terkirim ke WhatsApp biasa dan WhatsApp Business
- [ ] Qty desimal 0,5 tersimpan dan tampil benar, input koma maupun titik diterima
- [ ] Aplikasi ditutup paksa di tengah pengisian, draf masih ada saat dibuka lagi
- [ ] Ubah harga di master barang tidak mengubah nota lama di riwayat
- [ ] Aplikasi bisa dipakai tanpa internet (kecuali saat mengirim ke WA)

Keputusan dan pertanyaan yang masih terbuka:

- Sudah pasti: kop nota = usaha orang tua (penjual soto), penerima = Uki (pedagang daging). Untuk sekarang hanya satu penerima, tapi tabel penerima tetap dibuat agar bisa tambah pedagang lain nanti.
- Sudah pasti: "Uang" di nota adalah **Daging**, diinput dengan harga per 1 kg (210.000/kg). Di data awal namanya ditulis "Daging".
- Sudah pasti: "Arisa −200.000" adalah **potongan arisan**. Dibuat sebagai barang bersatuan "rp" dengan qty −1, dan tidak ikut Total Qty (keputusan 7 Des 2026), jadi Total Qty nota contoh 18,5.
- Sudah pasti: nota dikirim malam hari dan dibayar cash keesokan harinya, per nota. Tidak perlu tabel pembayaran; cukup tombol "Tandai lunas" yang mengisi tanggal bayar.

## Task aplikasi mobile (orderslip-mobile)

Aplikasi Flutter dibangun dalam 8 tahap, berurutan dari yang paling dibutuhkan orang tua. Backend (.NET) untuk semua tahap ini sudah tersedia.

**Struktur folder**

```
lib/
  main.dart                      // ProviderScope + MaterialApp.router
  app/
    router.dart                  // go_router: redirect ke /login kalau belum ada token
    theme.dart                   // huruf besar, tombol besar, warna kontras
  core/
    config.dart                  // baseUrl (emulator: http://10.0.2.2:5171)
    api_client.dart              // Dio + interceptor token + handle 401
    api_error.dart               // baca { error: "..." } dari respons
    token_storage.dart           // flutter_secure_storage
    format.dart                  // rupiah (45.000), qty (0,5), tanggal (20 Agustus 2026)
  data/
    models/                      // user, unit, item, contact, slip, slip_line, business, dashboard
    repositories/                // auth, unit, item, contact, slip, business, dashboard
  features/
    auth/                        // login_screen, register_screen, auth_controller
    slips/                       // nota_baru_screen, pratinjau_nota_screen, riwayat_screen, detail_nota_screen, slip_form_controller
    items/                       // barang_list_screen, barang_form_screen
    contacts/                    // kontak_list_screen, kontak_form_screen
    dashboard/                   // ringkasan_screen
    settings/                    // pengaturan_screen, profil_usaha_screen
    home/                        // home_shell (navigasi bawah 4 tab)
  widgets/
    nota_view.dart               // tata letak nota (dipakai pratinjau + render PNG)
    tombol_besar.dart
    stepper_qty.dart             // tombol − / + langkah 0,5
    kartu_barang.dart
    status_chip.dart             // Belum dibayar / Lunas
  services/
    nota_image_service.dart      // screenshot: widget -> PNG
    share_service.dart           // share_plus: kirim PNG + caption ke WhatsApp
    draft_service.dart           // shared_preferences: simpan draf nota
```

**Tahap 1: Fondasi**

- [ ] Buat project, pasang paket, izinkan HTTP di debug manifest
- [ ] `config.dart`, `api_client.dart` (Dio, base URL, timeout, header Bearer otomatis)
- [ ] `token_storage.dart` dan logout otomatis saat API membalas 401
- [ ] `format.dart`: rupiah, qty desimal koma, tanggal Indonesia
- [ ] `theme.dart`: huruf min 18 sp, tombol min 56 dp
- [ ] `router.dart` + `home_shell` dengan 4 tab: Nota Baru, Riwayat, Ringkasan, Pengaturan

**Tahap 2: Login**

- [ ] Model `User`, `AuthResponse` dan `auth_repository` (POST /api/auth/login, POST /api/auth/register, GET /api/auth/me)
- [ ] `login_screen`: email, password, tombol "Masuk", pesan error
- [ ] `register_screen`: nama usaha, nama, email, password
- [ ] Saat aplikasi dibuka: ada token -> panggil /me -> masuk Home; tidak ada -> Login

**Tahap 3: Data master**

- [ ] Model + repository `Unit` (GET /api/units), `Item` (CRUD /api/items), `Contact` (CRUD /api/contacts)
- [ ] `barang_list_screen` + `barang_form_screen` (nama, satuan, harga)
- [ ] `kontak_list_screen` + `kontak_form_screen` (nama, nomor WA, default)

**Tahap 4: Nota Baru (inti)**

- [ ] `slip_form_controller` (Riverpod): penerima, tanggal, daftar baris, total dihitung di HP untuk tampilan
- [ ] `nota_baru_screen`: pilih penerima, grid barang besar, `stepper_qty`, ubah harga, catatan per baris
- [ ] Tambah baris potongan (Arisan) dan baris bebas tanpa master barang
- [ ] Validasi: min 1 baris, qty > 0, satuan non-desimal tidak boleh koma
- [ ] Simpan draf otomatis (`draft_service`), hapus draf setelah tersimpan
- [ ] Simpan ke API: POST /api/slips (baru) atau PUT /api/slips/{id} (ubah)

**Tahap 5: Nota bergambar + kirim WA**

- [ ] `nota_view.dart`: kop (nama + alamat usaha), tanggal, Kepada Yth., tabel NO/BANYAKNYA/NAMA ITEM/HARGA/JUMLAH, catatan miring, Total Qty, TOTAL, tanda tangan, penutup + jam cetak
- [ ] `pratinjau_nota_screen`: tampilkan `nota_view` dari GET /api/slips/{id}
- [ ] `nota_image_service`: render `nota_view` -> PNG (pixelRatio 3), simpan di folder sementara
- [ ] `share_service`: bagikan PNG + caption (Nota tanggal - penerima, Total) ke WhatsApp
- [ ] Setelah dibagikan: POST /api/slips/{id}/mark-sent
- [ ] Uji dengan 20+ baris: gambar memanjang, tidak terpotong

**Tahap 6: Riwayat**

- [ ] `riwayat_screen`: GET /api/slips dengan filter bulan dan status bayar, scroll bertahap (page)
- [ ] Kartu nota: nomor, tanggal, penerima, total, status
- [ ] `detail_nota_screen`: tombol Tandai lunas / Batalkan lunas (mark-paid / mark-unpaid), Bagikan ulang, Ubah, Hapus

**Tahap 7: Ringkasan & pengaturan**

- [ ] `ringkasan_screen`: GET /api/dashboard - kartu Belum dibayar, belanja bulan ini, grafik 6 bulan (fl\_chart), 5 barang teratas, daftar belum lunas
- [ ] `profil_usaha_screen`: GET/PUT /api/business (nama, alamat, prefix, teks penutup)
- [ ] `pengaturan_screen`: menu Barang, Kontak, Profil Usaha, Logout

**Tahap 8: Rapikan & rilis ke orang tua**

- [ ] Loading, pesan error ramah, dan state kosong di setiap layar
- [ ] Uji dengan orang tua: buat dan kirim 1 nota tanpa dibantu
- [ ] Ganti baseUrl ke API yang sudah di-deploy, build APK release, pasang di HP orang tua
- [ ] README, screenshot, dan video demo untuk portofolio

## Web admin (orderslip-web)

Satu aplikasi web Vue untuk dua peran. Halaman yang tampil bergantung pada klaim `role` di token login. Stack: Vue 3 + Vite + TypeScript + Tailwind CSS 4, Pinia, Vue Router, Axios, vue-chartjs untuk grafik, lucide-vue-next untuk ikon, SweetAlert2 untuk dialog. Deploy di Vercel; API di server sendiri (Docker + nginx).

**Owner (pemilik usaha)**

| Halaman | Isi |
| --- | --- |
| Ringkasan | Kartu total belum dibayar + jumlah nota, ringkasan bulan ini (total belanja, jumlah nota, total qty), grafik 6 bulan terakhir, 5 barang terbanyak, pilih bulan lain |
| Riwayat Nota | Tabel semua nota, filter status (semua / belum dibayar / lunas) dan rentang tanggal, cari, pagination, ekspor Excel |
| Detail Nota | Tampilan nota seperti gambar yang dikirim ke WA, Tandai lunas / Batalkan lunas, Hapus (dengan konfirmasi), Cetak, unduh PNG |
| Barang | Daftar, cari, tambah, ubah (nama, satuan, harga, urutan, aktif), hapus, tambah satuan baru |
| Kontak | Daftar penerima, tambah, ubah, hapus, tandai default |
| Profil Usaha | Nama usaha, alamat, prefix nomor nota, teks penutup, logo, dengan pratinjau kop nota |

**Super admin (pemilik aplikasi)**

| Halaman | Isi |
| --- | --- |
| Daftar Usaha | Semua usaha terdaftar dengan tab Semua / Aktif / Tidak aktif, cari nama usaha atau pemilik, tanggal daftar, jumlah nota, terakhir aktif ("Hari ini, 20:16"), catatan "Tidak aktif 30+ hari" |
| Detail Usaha | Info usaha (alamat, jenis, prefix nomor nota, teks penutup), pemilik, statistik singkat (jumlah nota, total nota bulan ini, belum dibayar, data master), tombol "Nonaktifkan akun" |
| Daftar Pengguna | Semua akun: nama, email, role, usaha, status, login terakhir. Tambah pengguna (Owner atau Super admin, password sementara), **Reset password** (hanya Owner, menampilkan password sementara sekali), Nonaktifkan / Aktifkan |
| Template Usaha | Template yang dipilih pemilik saat pertama membuka aplikasi HP. Masih hanya baca (data contoh di `src/data/templates.json`) karena backend belum punya endpoint template |

**Semua peran:** halaman **Ganti password** (`/change-password`). Dipaksa terbuka setelah Super admin mereset password, dan tidak bisa dilewati sampai password diganti.

**Yang sengaja tidak ada di web:** membuat nota baru dan mengirim ke WhatsApp (tetap di aplikasi HP), serta daftar akun sendiri (dari aplikasi HP, atau dibuatkan Super admin).

**Route**

| Path | Halaman | Peran |
| --- | --- | --- |
| /login | Login | tamu |
| /change-password | Ganti password | semua yang sudah login |
| /dashboard | Ringkasan | Owner |
| /slips, /slips/:id | Riwayat, Detail Nota | Owner |
| /items | Barang | Owner |
| /contacts | Kontak | Owner |
| /business | Profil Usaha | Owner |
| /admin/businesses, /admin/businesses/:id | Daftar & Detail Usaha | SuperAdmin |
| /admin/users | Daftar Pengguna | SuperAdmin |
| /admin/templates, /admin/templates/:id | Template Usaha (usulan) | SuperAdmin |

Guard router: belum login → /login; sudah login lalu buka /login → beranda sesuai peran; peran tidak cocok dengan halaman → beranda sesuai peran; setelah reset password (`mustChangePassword`) hanya /change-password yang boleh dibuka.

**Struktur folder dan komponen**

Struktur lengkap ada di `docs/FOLDER_STRUCTURE.md` dan pemetaan desain → komponen di `docs/KOMPONEN.md` (repo orderslip-web). Dokumen ini tidak menyalin pohon folder supaya tidak berbeda dengan kode. Ringkasnya: `core/` (axios, router, utilitas), `types/`, `services/`, `stores/` (hanya `auth.store`), `layouts/`, `components/{ui,layout,slip}`, `composables/`, dan `features/<fitur>/{pages,components}` untuk auth, dashboard, slips, items, contacts, business, admin.

**Aturan**

- Alur data selalu halaman → service → http. Halaman tidak memanggil axios langsung.
- Satu fitur tidak mengimpor dari fitur lain. Yang dipakai bersama pindah ke `components/` atau `composables/`.
- Halaman ±200 baris. Lebih dari itu, pecah ke `components/` milik fitur.
- Warna dan ukuran ditulis sekali di `@theme` Tailwind (`bg-primary`, bukan `bg-[#2563EB]`), supaya web dan aplikasi HP tampil sama.
- `.env` hanya berisi `VITE_API_URL`. Tidak ada rahasia di repo.

**Status**

- Semua halaman Owner dan Super admin sudah dibuat dan disamakan dengan desain di desktop, tablet (768), dan HP (390).
- `GET /api/admin/businesses/{id}` sudah mengirim bulan lalu (`prevMonthTotal`, untuk "Naik 22% dari November"), mode nota dan status bayar yang dipakai (dibaca dari nota usaha itu, bukan pengaturan), dan `ownerLastLoginAt` ("Terakhir login"; kosong "—" bila pemilik belum pernah masuk lewat login).
- Belum ada di backend, jadi web menyembunyikannya atau menampilkannya sebagai data contoh: "Akun dibuat" pada kartu Pemilik (butuh kolom asal akun di database), endpoint template usaha, dan "dipakai N usaha" di Template. Ditandai komentar `shortcut:` di kode.

### Deploy

| Bagian | Tempat | Catatan |
| --- | --- | --- |
| Web | Vercel | `vercel.json`: rewrite SPA + header keamanan. `.env.production`: `VITE_API_URL`. |
| API | Server Ubuntu, Docker (`orderslip-api`), di belakang nginx, `~/deploy.sh` | Variabel lingkungan di `~/orderslip.env`. |
| Database | Neon (PostgreSQL), branch `production` | Migrasi: `dotnet ef database update -p OrderSlip.Infrastructure -s OrderSlip.Api` dari komputer pengembang, setelah dicek lebih dulu. |

Tiga nilai harus selaras: `VITE_API_URL` (web), `connect-src` di `vercel.json` (web), dan `Cors__AllowedOrigins` di `~/orderslip.env` (API, berisi alamat web). Urutan deploy bila ada perubahan API: **API dulu, baru web.**

Variabel lingkungan API:

| Variabel | Fungsi |
| --- | --- |
| `ConnectionStrings__Default` | Koneksi database Neon |
| `Jwt__Key` | Kunci tanda tangan token, minimal 32 karakter |
| `Cors__AllowedOrigins` | Origin web yang boleh memanggil API, dipisah koma. Kosong = semua origin asing ditolak |
| `SuperAdmin__Email`, `SuperAdmin__Password` | Hanya untuk membuat akun Super admin pertama. Hapus `SuperAdmin__Password` setelah akun ada |

### Keamanan

Diuji 20 Des 2026 dalam dua ronde, dengan serangan nyata ke API lokal dan database uji, ditambah pemeriksaan tanpa login ke server produksi.

- **Ronde 1** (akses, token, SQL injection, hash password): 36 dari 37 lolos. Celah yang ditemukan: token akun nonaktif masih berlaku sampai 24 jam. Sudah diperbaiki.
- **Ronde 2** (penyalahgunaan input dan logika, 84 pengujian): ditemukan dan diperbaiki (1) dua nota dibuat serentak oleh usaha yang sama berebut nomor dan yang kalah mendapat error 500, sekarang mengulang otomatis; (2) nama barang kembar serentak menghasilkan 500, sekarang 409; (3) karakter NUL di teks dan `page=2147483647` membuat 500; (4) jenis baris/kontak/mode nota di luar daftar diterima; (5) waktu jawab login berbeda untuk email terdaftar (±180 ms) dan tidak terdaftar (±15 ms), sehingga email terdaftar bisa ditebak; sekarang seragam. Hasil akhir: 84 lolos, 0 gagal.
- **Produksi** (hanya permintaan tanpa login, tanpa membuat data): hanya port 22, 80, 443 terbuka; SSH hanya kunci; TLS 1.3 dengan sertifikat Let's Encrypt, TLS 1.0/1.1 ditolak; tidak ada dokumentasi API atau berkas sensitif yang terbuka; token palsu, SQL injection, dan 8 variasi CORS ditolak; pembatas login aktif dan tidak bisa dilewati dengan header `X-Forwarded-For` palsu.
- Perbaikan ronde 1 dan 2 baru berlaku di produksi setelah API dideploy ulang (`~/deploy.sh`).

| Hal | Cara kerja | Hasil uji |
| --- | --- | --- |
| Password | Disimpan sebagai hash PBKDF2 ber-salt (ASP.NET Identity `PasswordHasher`), minimal 8 dan maksimal 128 karakter. Tidak ada password asli di database, log, atau repo. Password sementara dari reset hanya tampil sekali. | Hash berbeda untuk dua akun dengan password sama |
| Hak akses per peran | `[Authorize(Roles = "SuperAdmin")]` di `/api/admin/*`; `[Authorize(Roles = "Owner")]` di endpoint usaha. Peran dibaca dari token yang ditandatangani server. | Owner ke `/api/admin/*` → 403; Super admin ke data Owner → 403; tanpa token → 401 |
| Pemisahan data antar usaha | Setiap query memfilter `BusinessId` dari token, termasuk saat nota merujuk kontak, barang, atau satuan. | Usaha B tidak bisa baca/ubah/hapus data A (404) dan tidak bisa memakai kontak/barang A di nota barunya (400) |
| Token | JWT HS256, berlaku 24 jam, issuer dan audience dicek. Di setiap permintaan, akun dicek masih aktif. | Token palsu (alg none, role diubah, business_id diganti, kunci salah, kedaluwarsa) → 401. Akun nonaktif → 401 seketika |
| SQL injection | Semua query lewat EF Core (berparameter); tidak ada SQL mentah. | 7 payload di login, pencarian, dan filter: tidak ada 500, jeda, atau data bocor |
| Input tidak wajar | Jumlah dan harga divalidasi (positif, batas atas, maksimal 2 desimal, satuan tanpa desimal tidak boleh pecahan); panjang teks dibatasi; jenis baris, mode nota, dan jenis kontak harus nilai yang dikenal; karakter NUL dibuang saat JSON dibaca dan `%00` di query ditolak; halaman dibatasi 1.000.000. | Angka negatif, nol, raksasa, overflow, 3000 baris, teks 5000 karakter, NUL, JSON 100 ribu tingkat: semua 400, tidak ada 500 |
| Permintaan serentak | Nomor nota dijaga indeks unik; yang kalah berebut mengulang sampai 8 kali. Pelanggaran data unik lain dijawab 409. `ClientRequestId` yang sama tidak membuat nota ganda. | 25 nota serentak: tidak ada 500 dan nomor tak pernah ganda |
| Tebak email lewat waktu | Email tak terdaftar tetap menjalankan satu hashing, jadi waktu jawab login sama. | ±84 ms vs ±90 ms |
| Eskalasi role | Pendaftaran publik selalu membuat Owner; Super admin hanya dibuat Super admin lain. Super admin tidak bisa menonaktifkan diri sendiri atau mereset password Super admin. | Field `role: SuperAdmin` saat register diabaikan |
| Brute force | Batas 10 permintaan per menit per IP untuk login, daftar, dan ganti password (429). Pesan login sama untuk email tak ada dan password salah. | 429 setelah percobaan ke-10 |
| Unggahan (malware) | Satu-satunya unggahan: logo, maksimal 500 KB, jenis file dicek dari isi (PNG/JPEG), bukan header kiriman. | SVG, HTML, dan `.exe` ditolak |
| Header API | `X-Content-Type-Options: nosniff`, `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'`, `Referrer-Policy: no-referrer`, `Cache-Control: no-store`, HSTS lewat HTTPS. | Terverifikasi lokal |
| CORS | Hanya origin di `Cors__AllowedOrigins`; tanpa cookie (token lewat header `Authorization`). | Origin asing tidak mendapat izin |
| Web (XSS dan phishing) | Tanpa `v-html`/`innerHTML`/`eval`. CSP di `vercel.json`: skrip hanya dari origin sendiri, tidak bisa dibingkai (`frame-ancestors 'none'`), koneksi hanya ke API dan Google Fonts. `?next=` hanya path internal. | Build produksi dijalankan dengan header yang sama: tanpa pelanggaran CSP |
| Paket | `npm audit` dan `dotnet list package --vulnerable` | 0 kerentanan |

**Batas yang diketahui**

- Token login ada di `localStorage`; bila ada celah XSS suatu hari, token bisa dicuri. Pertahanannya CSP dan tidak adanya `v-html`. Alternatif lebih kuat: cookie `HttpOnly` dari backend.
- Reset atau ganti password memutus semua sesi lama seketika (token membawa klaim `pwd`, cap dari hash password; dicek di setiap permintaan). Menonaktifkan akun juga memutus seketika. `POST /api/auth/change-password` membalas token baru, yang dipakai web setelah ganti password. Setelah API dideploy, semua pengguna yang sedang masuk (web dan HP) harus masuk lagi satu kali, karena token lama belum membawa klaim `pwd`.
- Pembatasan percobaan login per IP, belum per akun.
- Halaman pendaftaran menyebut "Email sudah terdaftar", sehingga alamat yang terdaftar bisa ditebak; sudah dibatasi 10 percobaan per menit.
- Unggahan logo lebih dari batas dibalas 500, bukan 413 (tidak berbahaya).
- Phishing (tiruan domain atau email palsu) tidak bisa dicegah lewat kode; yang membantu: HTTPS + HSTS di domain sendiri, dan pengguna hanya membuka alamat resmi.
