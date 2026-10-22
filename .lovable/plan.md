# Revisi detail indikator (grafik + tab kategori) dan badge cakupan di Overview

Angka, target, aturan pencapaian, dan data ilustrasi yang ada tidak diubah. Tidak ada data baru yang dikarang.

## 1. Rincian indikator 2, 6, 7, 8, 9
- Tiga bar breakdown kategori dihapus.
- Di atas grafik ada tab: Semua Jenis Rujukan / Rawat Jalan / Rawat Inap / IGD.
- Tab awal mengikuti filter Jenis rujukan yang aktif; mengganti tab tidak mengubah filter halaman.
- Satu grafik garis: garis nilai aktual (garis penuh, teal, bertitik) dan garis target (putus-putus, warna berbeda), dengan legenda "Nilai aktual" dan "Target / Batas maks.".
- Tooltip: periode, nilai aktual, target yang berlaku, status (Tercapai / Belum tercapai / Target belum ditetapkan).
- Nilai besar dan status di atas grafik ikut berubah sesuai tab.
- Indikator 8 dan 9 diperlakukan sebagai batas maksimum (lebih rendah = tercapai); legenda memakai "Batas maks.".
- Jika target kategori tidak ada: garis target disembunyikan + keterangan "Target kategori belum ditetapkan". Jika data kategori tidak ada: pesan "Data untuk kategori ini belum tersedia" (bukan grafik nol).

## 2. Rincian indikator 1, 3, 4, 5
- Tanpa tab; tetap satu grafik aktual vs target dengan legenda yang sama, plus keterangan tingkat sistem. Indikator 5 tetap tingkat sistem (belum ada pemetaan kategori valid).

## 3. Kartu Overview (ketiga tampilan)
- Badge kecil netral di dekat judul, selalu tampil:
  - Indikator 2, 6, 7, 8, 9: nama kategori aktif (mis. "Semua Jenis Rujukan", "Rawat Jalan"), tooltip "Nilai indikator mengikuti kategori jenis rujukan yang dipilih."
  - Indikator 1, 3, 4, 5: "Tingkat Sistem", tooltip "Indikator ini mengukur performa sistem secara keseluruhan dan tidak dibagi berdasarkan jenis rujukan."
- Chip "Tingkat sistem" lama diganti badge ini; nilai KPI tetap paling menonjol; warna status tidak berubah.

## Yang belum bisa dipenuhi
- Semua nilai dan target kategori masih ilustrasi; belum ada data/target resmi atau API.

## Technical details
- Gunakan `@/components/ui/tabs`, `badge` (variant secondary), `tooltip`.
- Tambah helper di `rbkp-data.ts`: `seriesFor(indicator, category|'all', period, scoped)` yang mengembalikan titik tren + target (atau null), memakai data `byType` yang ada; status per titik memakai `meetsTarget` berdasarkan `direction`.
- Komponen baru `IndicatorDetailChart` di `overview.tsx` (Recharts LineChart, dua `Line`, target `strokeDasharray`, `Legend` custom, tooltip custom).
- Badge dibuat sekali (`ScopeBadge`) di `indicator-card.tsx` dan dipakai tiga varian.
- Tes: status batas maksimum (8, 9) vs minimum, tab tidak mengubah filter global, target kosong menghasilkan "Target belum ditetapkan".
- Verifikasi Playwright: badge, tab awal sesuai filter, pergantian tab, mobile.
