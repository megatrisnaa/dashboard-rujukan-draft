# Judul baru, tanda target, dan tab Indikator KRIS & iDRG

Perhitungan, aturan pencapaian, filter, dan isi tab yang sudah ada tidak berubah.

## 1. Judul dashboard
- Judul halaman (sekarang "Overview") menjadi **Dashboard Integrasi RBKP KRIS iDRG**; judul di tab browser juga ikut.

## 2. Tanda target di kartu
- Semua target diberi tanda: "≥" untuk indikator yang makin tinggi makin baik, "≤" untuk batas maksimum. Contoh: "Target ≥ 99%", "Target ≤ 30 menit". Berlaku di kartu, rincian, daftar perhatian, dan unduhan.

## 3. Tab baru (urutan)
```text
Indikator RBKP | Indikator KRIS | Indikator iDRG | Layanan Rujukan | Output Rujukan
```
- "Overview" diganti nama menjadi "Indikator RBKP" (isi sama).

## 4. Isi Indikator KRIS dan iDRG
Tampilan sama seperti Indikator RBKP: kartu ringkasan hijau (X / N memenuhi target, Y perlu perhatian), kartu indikator dengan pilihan Eksperimen/Ringkas/Klasik, tren, daftar perhatian, dan rincian (definisi operasional, sumber data, grafik tren). Semua nilai adalah **angka ilustrasi**; target dan definisi diambil dari gambar.

**KRIS (7 indikator)**
1. Persentase TT alokasi KRIS — target ≥ 60% (RS Pemerintah; RS Swasta ≥ 40% dicatat di definisi)
2. Persentase TT KRIS — ≥ 75%
3. Persentase RS memenuhi kriteria KRIS — ≥ 100%
4. Progres pemenuhan 12 kriteria KRIS & fasilitas tambahan — kenaikan ≥ 20%
5. Persentase RS memenuhi 3 kelas KRIS — ≥ 100%
6. Kepuasan pasien JKN terhadap ruangan KRIS — ≥ 75%
7. BOR rawat inap KRIS — target 80–85% (deviasi ±5% dicatat di definisi)
Sumber data: Survei RS dan RS Online (no. 6: Survei pihak ketiga); frekuensi sesuai gambar.

**iDRG (4 indikator)**
1. % koder telah ikut sosialisasi/pelatihan iDRG — ≥ 90%
2. % RS berhasil bridging SIMRS dengan e-Klaim iDRG — ≥ 85%
3. % RS mampu coding & grouping iDRG mandiri — ≥ 90%
4. % kasus ungroupable — ≤ 5%
Status definisi dari gambar (Perlu konfirmasi / Siap / Berisiko) ditampilkan sebagai label kecil di rincian.

- Filter Jenis rujukan hanya berlaku untuk RBKP; di tab KRIS/iDRG ditandai "Tingkat Sistem".
- Indikator tanpa tanda ≥/≤ tunggal (BOR 80–85%) ditampilkan sebagai rentang.

## Detail teknis
- Data KRIS/iDRG di modul baru `kris-idrg-data.ts` dengan tipe `Indicator` yang sama; field `stage` dipakai untuk pengelompokan (mis. Struktur/Kualitas untuk KRIS, Kapasitas/Sistem untuk iDRG).
- `Overview` dibuat generik lewat props (judul, jumlah, kelompok); RBKP tetap memakai jalur lama.
- `targetLabel` menambah "≥ " untuk direction 'min'; tambahkan dukungan target rentang untuk BOR. Tes untuk tanda target dan status BOR.
- Tombol "Unduh data" dan "Definisi indikator" mengikuti tab aktif.
