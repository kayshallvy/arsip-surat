# Sistem Pengarsipan Surat - Instansi

Aplikasi web sederhana untuk mengelola arsip surat masuk dan keluar pada sebuah instansi. Dibangun menggunakan HTML, CSS, dan JavaScript murni dengan penyimpanan data menggunakan localStorage.

## 🚀 Fitur Utama

### 📊 Dashboard
- **Ringkasan Statistik**: Menampilkan jumlah surat masuk, surat keluar, total surat, dan surat hari ini
- **Surat Terbaru**: Menampilkan 5 surat masuk dan keluar terbaru
- **Visualisasi Data**: Grafik dan statistik untuk monitoring

### 📥 Surat Masuk
- **Tambah Surat**: Form input untuk menambah surat masuk baru
- **Upload File**: Kemampuan untuk upload file surat (PDF, DOC, DOCX, JPG, JPEG, PNG)
- **Edit Surat**: Kemampuan untuk mengedit data surat yang sudah ada
- **Hapus Surat**: Konfirmasi sebelum menghapus surat
- **Detail Surat**: Modal untuk melihat detail lengkap surat
- **Download File**: Kemampuan untuk download file surat langsung dari tabel
- **Tabel Responsif**: Tampilan data dalam format tabel yang mudah dibaca

### 📤 Surat Keluar
- **Tambah Surat**: Form input untuk menambah surat keluar baru
- **Upload File**: Kemampuan untuk upload file surat (PDF, DOC, DOCX, JPG, JPEG, PNG)
- **Edit Surat**: Kemampuan untuk mengedit data surat yang sudah ada
- **Hapus Surat**: Konfirmasi sebelum menghapus surat
- **Detail Surat**: Modal untuk melihat detail lengkap surat
- **Download File**: Kemampuan untuk download file surat langsung dari tabel
- **Tabel Responsif**: Tampilan data dalam format tabel yang mudah dibaca

### 🔍 Pencarian
- **Pencarian Multi-Kriteria**: Berdasarkan nomor surat, perihal, pengirim/tujuan
- **Filter Jenis Surat**: Pencarian khusus surat masuk atau keluar
- **Filter Tanggal**: Pencarian berdasarkan tanggal tertentu
- **Hasil Pencarian**: Tampilan hasil pencarian yang informatif

### 📈 Laporan
- **Grafik Donut**: Visualisasi perbandingan surat masuk vs keluar
- **Statistik Detail**: Total surat, surat hari ini, surat bulan ini
- **Data Terperinci**: Informasi statistik yang komprehensif

### 💾 Export Data
- **Export JSON**: Export semua data dalam format JSON
- **Backup Otomatis**: Nama file dengan timestamp

## 🛠️ Teknologi yang Digunakan

- **HTML5**: Struktur halaman web
- **CSS3**: Styling dan animasi
- **JavaScript (ES6+)**: Logika aplikasi
- **Bootstrap 5**: Framework CSS untuk UI yang responsif
- **Font Awesome**: Icon library
- **Chart.js**: Library untuk membuat grafik
- **LocalStorage**: Penyimpanan data di browser

## 📁 Struktur File

```
sistem-pengarsipan-surat/
├── index.html          # File HTML utama
├── styles.css          # File CSS untuk styling
├── script.js           # File JavaScript untuk logika aplikasi
└── README.md           # Dokumentasi aplikasi
```

## 🚀 Cara Menjalankan

1. **Download/Clone** repository ini
2. **Buka file** `index.html` di browser web
3. **Aplikasi siap digunakan** tanpa perlu instalasi tambahan

### Persyaratan Sistem
- Browser modern (Chrome, Firefox, Safari, Edge)
- JavaScript diaktifkan
- LocalStorage tersedia

## 📋 Data yang Disimpan

### Surat Masuk
- Nomor Surat
- Tanggal Surat
- Pengirim
- Perihal
- Keterangan (opsional)
- Tanggal Input

### Surat Keluar
- Nomor Surat
- Tanggal Surat
- Tujuan
- Perihal
- Keterangan (opsional)
- Tanggal Input

## 🔧 Fitur Teknis

### Penyimpanan Data
- **LocalStorage**: Data disimpan di browser pengguna
- **Persistensi**: Data tetap tersimpan setelah browser ditutup
- **Backup**: Kemampuan export data untuk backup

### Responsivitas
- **Mobile-First**: Desain responsif untuk semua ukuran layar
- **Tablet-Friendly**: Optimasi untuk tablet
- **Desktop-Optimized**: Tampilan optimal di desktop

### User Experience
- **Intuitive UI**: Interface yang mudah dipahami
- **Smooth Animations**: Transisi dan animasi yang halus
- **Real-time Updates**: Update data secara real-time
- **Alert System**: Notifikasi untuk setiap aksi

## 🎨 Desain UI/UX

### Color Scheme
- **Primary**: #007bff (Bootstrap Blue)
- **Success**: #28a745 (Green)
- **Warning**: #ffc107 (Yellow)
- **Danger**: #dc3545 (Red)
- **Info**: #17a2b8 (Cyan)

### Typography
- **Font Family**: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Responsive**: Ukuran font yang menyesuaikan layar

### Components
- **Cards**: Untuk statistik dan informasi
- **Tables**: Untuk menampilkan data surat
- **Modals**: Untuk form input dan detail
- **Alerts**: Untuk notifikasi

## 📊 Fitur Dashboard

### Statistik Cards
1. **Surat Masuk**: Jumlah total surat masuk
2. **Surat Keluar**: Jumlah total surat keluar
3. **Total Surat**: Jumlah keseluruhan surat
4. **Surat Hari Ini**: Surat yang masuk/keluar hari ini

### Recent Items
- **Surat Masuk Terbaru**: 5 surat masuk terbaru
- **Surat Keluar Terbaru**: 5 surat keluar terbaru

## 🔍 Fitur Pencarian

### Filter Options
- **Kata Kunci**: Pencarian berdasarkan nomor surat, perihal, pengirim/tujuan
- **Jenis Surat**: Filter surat masuk atau keluar
- **Tanggal**: Filter berdasarkan tanggal tertentu

### Search Results
- **Card Layout**: Hasil pencarian dalam format card
- **Quick Actions**: Tombol detail untuk setiap hasil
- **No Results**: Pesan ketika tidak ada hasil ditemukan

## 📈 Fitur Laporan

### Visualisasi Data
- **Doughnut Chart**: Perbandingan surat masuk vs keluar
- **Statistik Cards**: Informasi statistik terperinci

### Statistik yang Ditampilkan
- Total Surat
- Surat Hari Ini
- Surat Bulan Ini
- Surat Masuk
- Surat Keluar

## 🔒 Keamanan & Privasi

### Data Storage
- **Local Storage**: Data hanya tersimpan di browser pengguna
- **No Server**: Tidak ada data yang dikirim ke server
- **Privacy**: Data tetap privat di perangkat pengguna

### Data Validation
- **Form Validation**: Validasi input form
- **Required Fields**: Field wajib diisi
- **Data Integrity**: Memastikan integritas data

## 🚀 Deployment

### Local Development
1. Clone repository
2. Buka `index.html` di browser
3. Mulai development

### Production
1. Upload semua file ke web server
2. Pastikan semua file dapat diakses
3. Aplikasi siap digunakan

## 🔄 Update & Maintenance

### Data Management
- **Export Data**: Backup data secara berkala
- **Import Data**: Kemampuan untuk restore data
- **Data Migration**: Proses migrasi data yang aman

### Code Maintenance
- **Modular Code**: Kode yang mudah dimaintain
- **Comments**: Dokumentasi kode yang jelas
- **Best Practices**: Mengikuti best practices JavaScript

## 📝 Changelog

### Version 1.0.0
- ✅ Dashboard dengan statistik
- ✅ Manajemen surat masuk dan keluar
- ✅ Fitur pencarian
- ✅ Laporan dengan grafik
- ✅ Export data
- ✅ UI/UX yang responsif

## 🤝 Kontribusi

Untuk berkontribusi pada pengembangan aplikasi ini:

1. Fork repository
2. Buat branch fitur baru
3. Commit perubahan
4. Push ke branch
5. Buat Pull Request

## 📄 Lisensi

Aplikasi ini dibuat untuk tujuan edukasi dan dapat digunakan secara bebas.

## 👨‍💻 Developer

Dikembangkan sebagai contoh aplikasi pengarsipan surat sederhana menggunakan teknologi web modern.

---

**Catatan**: Aplikasi ini menggunakan localStorage untuk penyimpanan data, sehingga data hanya tersimpan di browser pengguna dan tidak akan hilang saat browser ditutup, namun akan hilang jika cache browser dibersihkan.
