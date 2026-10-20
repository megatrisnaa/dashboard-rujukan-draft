# Revisi UI Dashboard Evaluasi Implementasi RBKP

Ini revisi tampilan saja. Angka ilustrasi, target, aturan pencapaian, filter, dan tab tetap seperti sekarang. Teks baru mengikuti SATUSEHAT Copy Guidelines: semi formal, sentence case untuk judul, format tanggal "21 Okt 2022", singkatan seperti "Maks." dan "Min.".

## Perubahan

1. **Hapus breadcrumb**: baris "Dashboard > Overview" dihapus, lalu judul dan baris tanggal di atas dirapikan. Baris "Data kiriman sejak … | Update terakhir …" tetap ada seperti di referensi.
2. **Font Manrope** di seluruh dashboard, dengan ukuran teks minimal 12px. Teks di dalam grafik dan tooltip boleh lebih kecil.
3. **Filter lebih ringkas**: bagian "Pilih Perspektif Data Dashboard" dihapus seluruhnya. Hanya "Filter Data" yang tersisa, dengan grid 4 kolom seperti referensi (periode, provinsi, kabupaten/kota, fasyankes perujuk, fasyankes tujuan). Info "Data yang ditampilkan berdasarkan laporan 1.200 Fasyankes" dan tombol Reset tetap ada.
4. **Form memakai shadcn/ui**: dropdown filter diganti dengan `Select`, rentang tanggal memakai `Popover` dan `Calendar`, ditambah `Button` serta `Label`. Semua komponen ini sudah tersedia di project. Ikon tetap dari Lucide.
5. **Kartu hijau besar** dibuat ulang mengikuti referensi: satu kartu hijau tua horizontal yang ringkas. Di kiri ada label kecil "Overview pencapaian", judul "Input, proses, dan hasil pelayanan rujukan RBKP", serta periode dan jumlah indikator. Di kanan ada dua angka yang dipisah garis tipis: "X / 9 Memenuhi target" dan "Y Perlu perhatian" (kuning). Ada juga motif dekoratif samar di pojok kanan.
6. **Kartu indikator ringkas (eksperimen)**: komponen kartu baru yang tidak menimpa kartu lama.
  - Isi kartu: kategori kecil, nama indikator, nilai besar dengan satuan, garis tren mini (hijau jika tercapai, kuning jika belum), target, dan label status "Tercapai" atau "Belum tercapai".
  - Kolom: 3 di desktop, 2 di tablet, 1 di mobile. Judul tahap (Input, Proses, Output) memakai aksen garis teal di kiri, seperti referensi.
  - Ada tombol pilihan "Tampilan kartu: Ringkas / Klasik" di toolbar Overview, jadi Anda bisa membandingkan kedua desain. Desain baru menjadi default. Klik kartu tetap membuka rincian indikator.
7. **Animasi count-up**: angka mulai bergerak saat kartu terlihat di layar, naik 10 setiap 300 ms, dan berhenti tepat di nilai aslinya.
  - Animasi hanya berjalan sekali per kartu, dan diulang jika filter mengubah nilainya.
  - Jika nilainya di bawah 10 atau desimal, langkahnya disesuaikan agar angka akhir tetap tepat.
  - Format angka Indonesia (koma desimal) tetap dipakai.
  - Animasi dimatikan jika pengguna memilih pengaturan kurangi gerakan (reduced motion).
8. **Sumbu Y grafik tren mulai dari 0**: berlaku untuk grafik tren indikator (panel tren dan rincian) dan tren di tab Layanan dan Output Rujukan. Garis target tetap ditampilkan.
9. **Pengecekan**: tampilan desktop, tablet, dan mobile tanpa geser ke samping, filter dan Reset, tab, rincian indikator, animasi, dan export CSV.

## Detail teknis

- Hapus state `perspective` beserta CSS `.perspective-*` dan `.breadcrumbs` setelah dipastikan dengan `rg` bahwa semuanya tidak dipakai di tempat lain.
- Muat Manrope lewat `<link>` Google Fonts di `__root.tsx`, lalu set `--font-sans` di `src/styles.css`. Naikkan semua `font-size` di bawah 12px menjadi minimal 12px, kecuali di dalam chart.
- Buat `src/components/dashboard/indicator-card.tsx` berisi `IndicatorCardCompact`, `IndicatorCardClassic` (kode kartu lama dipindahkan tanpa perubahan), dan `Sparkline` (Recharts Area dari `trendData`).
- Buat `src/components/dashboard/use-count-up.ts`: IntersectionObserver dengan sekali trigger, `setInterval` 300 ms yang dibersihkan, dan nilai akhir di-clamp. Nilai di bawah 10 atau desimal dibagi menjadi sekitar 10 langkah dengan jumlah desimal yang sama. Tambahkan tes untuk urutan langkah (contoh: 85 menjadi 10, 20, …, 80, 85, dan berhenti tepat di nilai akhir).
- Simpan varian kartu sebagai state `cardVariant: 'compact' | 'classic'`. Konstanta `DEFAULT_CARD_VARIANT` memudahkan kembali ke tampilan lama.
- Ganti `YAxis domain` menjadi `[0, 'auto']` untuk `Trend` dan `IndicatorTrend`. Data tidak berubah.
- Tidak ada perubahan pada `rbkp-data.ts` dan `data.ts`. Tes yang ada harus tetap lulus.
- Perbarui aturan di `AGENTS.md` tentang varian kartu indikator.

card, filter area juga dibuat rounded 16px (kecuali komponen form dan button)