# Revisi lanjutan UI Dashboard Rujukan

Hanya lima perbaikan tampilan. Angka, target, rumus, filter, tab, dan interaksi lain tidak berubah.

## 1. Tooltip mengikuti pemicunya

- Tooltip ikon info (label "Data: …", info panel) muncul tepat di atas ikon, dekat dan sejajar tengah, lalu otomatis pindah sisi bila ruang di atas kurang. Tidak terpotong kartu atau layar. Hover, fokus, dan keyboard tetap berfungsi.
- Tooltip grafik (tren, rincian indikator, tab Layanan/Output) muncul di atas titik data yang sedang disorot dan ikut bergeser saat pindah titik. Bila mepet tepi, posisinya disesuaikan agar tetap di dalam area grafik.
- Gaya tooltip tetap (warna, huruf, lebar maks. 320px, teks turun baris). Isinya tetap sama.

## 2. Logogram di kartu Overview Achievement

- Tetap memakai file logogram asli, tanpa opacity atau filter tambahan yang membuatnya samar.
- Ukuran dan posisi disesuaikan supaya lebih terlihat, tanpa menutupi teks dan angka. Latar tetap `#094845`.

## 3. Grafik ilustrasi di rincian indikator

- Bandingkan dengan versi sebelum revisi terakhir, cari penyebab grafik hilang (tata letak atau kondisi tampil), lalu pulihkan grafik yang sama beserta judul dan legendanya. Tidak ada grafik ganda dan tidak ada data baru.

## 4. Bagian Hasil Indikator

- Kembalikan susunan sebelumnya, dengan label "Achievement" dan "Target" di posisi semula. Nilai, satuan, format angka, dan warna status tetap. Berlaku sama di kesembilan rincian.

## 5. Ukuran huruf navbar dan tab lebih kecil satu tingkat

- Menu header, tab utama (Overview, Layanan, Output), dan tab kategori di rincian turun satu tingkat dari token tipografi yang ada (misalnya Body ke Body S). Padding dan tinggi disesuaikan.  urutan, nama, dan status aktif tetap. Tidak ada ukuran di bawah 12px atau ukuran ganjil.

## Pemeriksaan

- Playwright di desktop, tablet, dan ponsel: posisi tooltip ikon dan grafik, logogram, grafik dan Hasil Indikator di rincian, ukuran tab, dan tidak ada geser ke samping. Jalankan tes yang sudah ada.
- Laporan berisi file yang diubah, dan bagian yang tidak bisa dipulihkan jika versi lamanya tidak ditemukan.

## Detail teknis

- Ikon info: `TooltipContent` dengan `side="top"`, `align="center"`, `sideOffset` kecil, `avoidCollisions`, `collisionPadding`. `.info-tip` lama yang memakai posisi tetap (`left:-80px`) dipindah ke Radix Tooltip atau diposisikan relatif ke tengah ikon.
- Grafik Recharts: `Tooltip` diberi `position` dari koordinat titik aktif (`activeDot`/`cx,cy` lewat state `onMouseMove`), `allowEscapeViewBox={{x:false,y:false}}`, dan `translate(-50%,-100%)` dengan offset. Recharts tetap dipakai.
- Logogram: `.hero-logogram` dibuang opacity/filter-nya, ukuran dan posisi disesuaikan, z-index di bawah konten.
- Rincian: periksa riwayat git versi `overview.tsx` dan `styles.css` sebelumnya, pulihkan markup `.indicator-detail-value`, label, dan render `IndicatorDetailChart`/`trend-chart`.
- Font: `.main-tabs button`, menu header, dan `.detail-tabs` memakai variabel `--text-*` satu tingkat di bawahnya.