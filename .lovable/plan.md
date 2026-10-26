# Revisi Dashboard Monitoring Transformasi JKN

Tampilan dan filter saja; rumus, definisi, sumber data, dan angka indikator tidak berubah. Semua yang "disembunyikan" tetap ada di kode dan bisa dimunculkan lagi dengan satu saklar.

## 1. Tab
- Hanya tampil: Indikator RBKP | Indikator KRIS | Indikator iDRG.
- Layanan Rujukan dan Output Rujukan disembunyikan (isinya tetap utuh).

## 2. Section "04 Tren & Indikator Prioritas"
- Disembunyikan di ketiga tab indikator, tanpa sisa ruang kosong.

## 3. Filter Jenis rujukan
- Pilihan "Jenis rujukan" dihapus dari Filter Data; teks konteks dan catatan kategori di bawah tab ikut hilang.
- Semua kartu memakai data gabungan (Semua Rujukan), termasuk End-to-end tracking.
- Label kanan bawah kartu ("Data: …", termasuk "Data: Tingkat Sistem") dihapus dari ketiga gaya kartu; status tetap di tempatnya.

## 4. Rincian indikator
- Hanya End-to-end tracking rujukan yang punya tab: Semua Rujukan · Rawat Jalan · Rawat Inap · IGD (urutan sesuai permintaan), selalu dibuka di Semua Rujukan. Angka, target, status, dan grafik ikut tab; periode tidak berubah.
- Indikator lain (termasuk ketepatan, durasi, perpindahan) tidak lagi punya tab jenis rujukan dan selalu menampilkan data gabungan.

## 5. Efek saat kursor di atas kartu
- Kembalikan efek seperti gaya Klasik (kartu sedikit terangkat, bayangan dan garis tepi lebih tegas, transisi halus) ke kartu Eksperimen dan Ringkas. Hanya aktif di perangkat yang punya kursor; fokus keyboard tetap terlihat.

## 6. Filter periode (mengikuti contoh gambar)
- Tombol filter menampilkan rentang, mis. "1 Mei 2026 - 31 Mei 2026", dengan ikon kalender dan panah.
- Panel terbuka berisi:
  - Kiri: 1 bulan / 3 bulan / 6 bulan (yang aktif berwarna teal + centang).
  - Kanan atas: kotak "Tanggal Mulai" dan "Tanggal Selesai" (abu-abu, hanya tampilan).
  - Kanan: pemilih dengan tahun + panah kiri/kanan:
    - 1 bulan → 12 bulan (Jan–Des)
    - 3 bulan → Triwulan 1–4
    - 6 bulan → Semester 1–2
  - Bawah: tombol "Batalkan" (garis teal) dan "Terapkan" (teal penuh). Perubahan baru berlaku setelah Terapkan.
- Rentang otomatis mengikuti kalender (mis. Triwulan 3 = 1 Jul – 30 Sep). Format tanggal "1 Mei 2026".
- Default: 1 bulan, bulan terakhir yang tersedia (Okt 2026). Reset kembali ke default.
- Catatan: gambar contoh menuliskan "Triwulan 2" dua kali dan tanggal selesai yang tidak cocok; akan dibuat Triwulan 1–4 dan tanggal yang konsisten.

## Detail teknis
- `index.tsx`: konstanta `VISIBLE_TABS` / `SHOW_PRIORITY_SECTION` / `SHOW_REFERRAL_TYPE_FILTER`; `referralType` tetap 'all' saat filter disembunyikan.
- Komponen baru `PeriodPicker` (Popover shadcn) di modul dashboard; state `{mode:'1'|'3'|'6', year, index}` → `{start,end}`. Fungsi rentang murni di modul terpisah + tes (Triwulan 3 2026 = 1 Jul–30 Sep, Semester 1 = 1 Jan–30 Jun, Feb 2028 = 29 hari).
- Periode diteruskan ke logika lama sebagai tahun + skala volume berdasarkan jumlah hari (pola `custom` yang sudah ada), tanpa data ilustrasi baru.
- `overview.tsx`: tab rincian hanya bila `detail.id==='tracking'`; `detailTab` di-reset ke 'all' saat membuka; prop `scope` tidak dikirim lagi ke kartu (`ScopeInfo` tetap ada di kode).
- `styles.css`: aturan hover dengan `@media (hover:hover)` untuk `.indicator-experiment` dan kartu ringkas; gaya panel periode memakai token yang ada.
- Tes lama yang bergantung pada filter global tetap lulus; tambah tes rentang periode.
