# Revisi: Filter Jenis Rujukan (Rawat Jalan / Rawat Inap / IGD)

## Tujuan
Tambahkan filter global **Jenis Rujukan** pada area Filter Data: Semua Jenis Rujukan (default), Rawat Jalan, Rawat Inap, IGD. Ini revisi terhadap dashboard yang ada — desain, komponen, varian kartu, rumus indikator, target agregat, denominator, dan tab tidak diubah selain untuk mendukung breakdown ini. Sesuai keputusan: nilai per kategori dan target per kategori memakai angka ilustrasi (tetap berlabel ilustrasi), dan filter berlaku di ketiga tab.

## Perubahan

1. **Model data (`rbkp-data.ts`)** — tetap ter-typed di modul dashboard:
   - Tipe baru `ReferralType = 'all' | 'rawat-jalan' | 'rawat-inap' | 'igd'`.
   - Untuk indikator 2, 6, 7, 8, 9 (tracking, service, classification, duration, transfers): data ilustrasi per kategori `{ value, target, series, previous }` + field penanda `breakdown: true`.
   - Indikator 1, 3, 4, 5 (bridging, uptime, mttr, complaints): tidak punya data kategori; penanda `referralTypeAgnostic`/gunakan `system` yang ada — bridging ditandai level sistem untuk label.
   - `getIndicators(period, scoped, referralType)`: saat `'all'` perilaku lama persis sama (agregat, target agregat); saat kategori dipilih, 5 indikator breakdown memakai nilai/target/tren kategori, 4 indikator sistem tetap agregat.
   - Target kategori = angka ilustrasi berbeda antar kategori (tidak menyalin target agregat), dengan catatan di UI bahwa target kategori menunggu penetapan resmi.

2. **Filter UI (`index.tsx`)**:
   - `FilterSelect` baru "Jenis Rujukan" di grid Filter Data; opsi sesuai daftar di atas; `Reset` mengembalikan ke "Semua Jenis Rujukan".
   - Caption periode/tab dan info filter menampilkan kategori aktif saat bukan "Semua" (penanda konteks, mis. chip "Rawat Inap"), sehingga pengguna selalu tahu konteks data.

3. **Kartu indikator (Overview, ketiga varian Eksperimen/Ringkas/Klasik)**:
   - Kartu 2, 6, 7, 8, 9 otomatis menampilkan nilai, target, status, dan sparkline kategori aktif (data sudah mengalir lewat `Indicator`, jadi ketiga varian ikut tanpa rewrite).
   - Saat kategori aktif, kartu 1, 3, 4, 5 tetap menampilkan nilai agregat dan diberi label ringkas satu kali secara konsisten: "Tingkat sistem — tidak difilter berdasarkan jenis rujukan" (chip kecil; tidak diulang berlebihan).
   - Saat "Semua": tampilan agregat seperti sekarang, tanpa perubahan visual.

4. **Detail indikator (dialog yang sudah ada)**:
   - Indikator breakdown: tambah bagian "Breakdown jenis rujukan" — tiga bar horizontal ringkas (Rawat Jalan / Rawat Inap / IGD) berisi nilai, target, dan status per kategori; agregat diberi catatan "dihitung dari numerator ÷ denominator, bukan rata-rata tiga kategori".
   - Indikator sistem: tambah catatan bahwa metrik ini tingkat sistem dan tidak mengikuti filter jenis rujukan.

5. **Tab Layanan Rujukan & Output Rujukan**:
   - Terapkan faktor ilustrasi per kategori pada volume (dirujuk, diterima, dilayani, rujuk balik, donut, alur, distribusi, tabel per fasyankes) — pola sama dengan faktor `scale` wilayah yang sudah ada; faktor kategori berdiri sendiri agar tidak mengubah nilai agregat saat "Semua".
   - Output Rujukan: durasi dan perpindahan memakai nilai ilustrasi kategori; caption menyebut kategori aktif.
   - Saat "Semua Jenis Rujukan", kedua tab tampil persis seperti sekarang.

6. **Export CSV**: tambah kolom "Jenis rujukan" dan gunakan nilai/target kategori aktif pada baris Overview.

7. **CSS (`styles.css`)**: token semantik untuk chip kategori, label tingkat sistem, dan bar breakdown; jaga keterbacaan mode terang/gelap dan aturan responsif 1050px/700px yang ada.

8. **Dokumentasi**: perbarui `AGENTS.md` (satu aturan: indikator tingkat sistem invarian terhadap filter jenis rujukan; breakdown hanya untuk 5 indikator pelayanan) dan catatan memori desain (target & nilai kategori bersifat ilustrasi menunggu penetapan resmi).

## Detail teknis
- `rbkp-data.ts`: tambahkan `byType` pada 5 indikator breakdown + `categoryMeta` (label, warna token) di modul dashboard; `getIndicators` menerima parameter ketiga opsional dengan default `'all'` sehingga pemanggil lama tidak berubah.
- Status kategori dihitung dengan `meetsTarget` terhadap target kategori; tidak ada aturan baru.
- Test (`rbkp-data.test.ts`): (a) nilai uptime/mttr/complaints/bridging tidak berubah untuk ketiga kategori; (b) nilai tracking/service/classification/duration/transfers berbeda per kategori dan kembali ke agregat saat 'all'; (c) target kategori ≠ target agregat dan berbeda antar kategori; (d) agregat tidak sama dengan rata-rata sederhana tiga kategori. Uji lama tetap lulus tanpa perubahan.
- Tidak ada perubahan `data.ts`, `charts.tsx` (kecuali jika butuh props kecil), rumus, denominator, atau tab.
- Pengecekan: build + typecheck + vitest; Playwright desktop/tablet/mobile — filter kategori mengubah 5 kartu, 4 kartu sistem tetap, label muncul, breakdown di dialog, Reset, export CSV, tanpa geser ke samping.
