# Eksperimen desain kartu indikator RBKP

## Tujuan
Tambahkan tampilan eksperimen untuk kartu indikator pada tab Overview, mengikuti gambar referensi dan token warna yang diunggah. Sediakan tiga pilihan: Eksperimen, Ringkas, dan Klasik. Jadikan Eksperimen tampilan awal, sementara dua desain lama tetap bisa dipilih.

## Perubahan
- Buat pola kartu Eksperimen yang konsisten untuk indikator Input, Proses, dan Output. Hilangkan ikon dan label kategori di atas judul pada pola baru; tetap tampilkan judul, nilai dan satuan, grafik mini, target, serta status.
- Terapkan warna kartu, teks, garis, grafik, dan status melalui token semantik yang mengacu pada berkas warna. Status tercapai memakai warna sukses, sedangkan belum tercapai memakai warna error sesuai referensi; jaga keterbacaan di mode terang dan gelap.
- Tambahkan pilihan Eksperimen/Ringkas/Klasik di toolbar Overview. Pilihan Ringkas dan Klasik mempertahankan komponen serta perilaku yang ada; klik setiap kartu tetap membuka rincian indikator.
- Sesuaikan jarak, hierarki teks, dan tata letak kartu agar mendekati referensi dan tetap rapi di desktop, tablet, dan ponsel.
- Perbarui aturan varian kartu di `AGENTS.md`. Jangan mengubah data, rumus, target, aturan pencapaian, filter, tab, maupun analitik lain.

## Detail teknis
- Tambahkan varian terpisah pada komponen kartu indikator dan perluas state pilihan pada Overview; pertahankan implementasi Ringkas/Klasik untuk pemulihan dan perbandingan.
- Gunakan token semantik di `src/styles.css`, bukan warna hardcode pada komponen. Gunakan aturan responsif yang sudah ada dan komponen tombol yang tersedia.
- Jalankan tes relevan dan periksa build. Verifikasi tampilan serta interaksi ketiga varian dan rincian kartu pada ukuran desktop, tablet, dan ponsel.
