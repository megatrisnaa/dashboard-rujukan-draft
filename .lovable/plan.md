# Penyempurnaan tampilan Dashboard Rujukan (23 Okt 2026)

Revisi ini hanya mengubah tampilan. Angka, target, rumus, filter, tab, dan isi rincian tidak berubah, dan tidak ada data baru.

## A. Overview
1. **Header**: logo kiri diganti `Logo_SATUSEHAT.svg` dengan ukuran dan posisi seperti referensi. Notifikasi dan profil admin tetap ada. Favicon juga memakai logo baru.
2. **Tab utama**: ikon dan angka di tab dihapus. Nama, urutan, dan fungsi tab tetap sama. Tab aktif memakai teks teal dan garis bawah teal penuh, dengan jarak dan ukuran teks yang lebih lega.
3. **Kartu Overview Achievement**: latar memakai `#094845`. Warna Chart/Set Data/07 belum ada di project, jadi dipakai warna cadangan ini dan disimpan sebagai satu token. Hiasan kanan diganti `Logogram_Putih_transparan.svg` yang dibuat samar dan dipotong di tepi kanan. Angka "X / 9" dan "Perlu perhatian" tetap ada, dipisah garis tipis seperti referensi.
4. **Kartu indikator (Eksperimen, Ringkas, Klasik)**:
   - Label cakupan pindah dari kanan atas ke kanan bawah, sebaris dengan status, dalam format `Data: [Cakupan]` dan ikon info yang membuka tooltip penjelasan.
   - Indikator 1, 3, 4, 5 tetap menampilkan "Tingkat Sistem". Indikator 2, 6, 7, 8, 9 mengikuti jenis rujukan yang dipilih.
   - Status berbentuk pil bergaris ("Tercapai" hijau, "Belum Tercapai" merah). Judul kartu tidak lagi terpotong.
   - Semua kartu memakai sudut 16px.
5. **Tooltip**: semua tooltip punya gaya yang sama, yaitu latar gelap, teks putih, sudut membulat, panah, lebar maksimal 320px, dan teks yang turun baris dengan rapi. Ini berlaku untuk tooltip label, info panel, dan grafik, dan tooltip tetap berada di dalam layar.

## B. Rincian indikator (kesembilan indikator)
- Urutan teks atas: subjudul kecil ("Input · Kesiapan integrasi") lebih dulu, lalu judul besar di bawahnya.
- Tab kategori berbentuk kotak bergaris dengan pilihan selebar sama dan tab aktif berlatar abu muda seperti referensi. Label dan perilaku tab tetap.
- Nilai besar dan target ada di kiri, pil status di kanan, lalu grafik di bawahnya.
- Definisi operasional, Populasi & penyebut, dan Sumber data dibuat dua kolom (label kiri, isi kanan) dengan garis pemisah. Di ponsel, susunannya menjadi satu kolom.
- Judul grafik dan keterangan ilustrasi dirapikan mengikuti referensi. Jenis grafik dan datanya tetap.

## C. Tipografi dan halaman Design System
- Token tipografi Figma (Display, Heading H1–H6, Body L/Body/Body S, Caption/Caption S) memakai font Manrope. Teks di bagian yang direvisi memakai ukuran dari token ini, dan tidak ada teks di bawah 10px.
- Halaman tersembunyi **Design System** dibuat dan bisa dibuka dari tautan kecil di footer, tanpa muncul di tab utama. Isinya warna, tipografi, jarak, sudut, bayangan, serta contoh tombol, tab, badge, tooltip, dan kartu, semuanya dari token yang memang dipakai.

## Yang perlu konfirmasi
- Warna Chart/Set Data/07 tidak ditemukan di project, jadi dipakai warna cadangan `#094845`.

## Detail teknis
- Logo dan logogram diunggah lewat lovable-assets (pointer `.asset.json`). Favicon disalin ke `public/favicon.svg`, lalu link icon di `__root.tsx` diperbarui dan `favicon.ico` dihapus.
- Token baru: `--achievement-bg` dan variabel `--text-*` (size, line-height, weight) di `src/styles.css`, beserta utility kelas tipografi.
- `ScopeBadge` diubah menjadi `ScopeInfo` ("Data: …" + ikon Info + Tooltip) di `indicator-card.tsx` dan dipakai oleh ketiga varian. Logika `scope` tetap sama.
- Gaya `TooltipContent` diatur sekali di `components/ui/tooltip.tsx`. `.info-tip`, `.detail-tooltip`, dan tooltip Recharts diselaraskan dengan token yang sama.
- Dialog di `overview.tsx`: urutan `DialogDescription` dan `DialogTitle` dibalik secara visual, `.detail-tabs` diberi gaya baru, dan dibuat komponen `MethodRow` untuk tiga blok informasi.
- Route baru `src/routes/design-system.tsx` dengan `head()` sendiri, plus footer link di halaman utama.
- AGENTS.md diperbarui dengan aturan token tipografi dan halaman Design System.
- Jalankan tes yang ada, lalu periksa dengan Playwright di desktop, tablet, dan ponsel: header, tab, kartu, tooltip, rincian, tautan Design System, dan memastikan tidak ada geser ke samping.
