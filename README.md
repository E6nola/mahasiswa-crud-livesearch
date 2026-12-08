# Data Mahasiswa MVC + Live Search AJAX

Aplikasi pengelolaan data mahasiswa berbasis arsitektur **PHP MVC** dengan pencarian langsung secara asinkron (**AJAX Live Search**) serta ekspor laporan ke **Excel (PhpSpreadsheet)** dan **PDF (Dompdf)**, dilengkapi **Live Interactive Demo** di GitHub Pages.

## Live Interactive Demo

**[Buka Live Demo (GitHub Pages)](https://e6nola.github.io/mahasiswa-crud-livesearch/)**

Fitur yang tersedia pada demo interaktif (`index.html`, `demo.css`, `demo.js`):
- **Live Search Instan (Debounced)**: Pencarian real-time lintas NIM, Nama, Program Studi, dan Kota Asal.
- **Filter Multi-Dimensi**: Filter berdasarkan Fakultas, rentang Semester, serta klasifikasi IPK (*Cum Laude*, *Sangat Memuaskan*, *Perlu Pembinaan*).
- **CRUD Mahasiswa (`localStorage`)**: Tambah, edit, dan hapus data mahasiswa via modal dengan opsi *Reset Data* ke dataset awal `kampus.sql`.
- **Ekspor CSV Excel & Cetak PDF**: Unduh laporan CSV siap buka di Microsoft Excel serta mode cetak bersih (`@media print`).

## Arsitektur Asli (PHP + MySQL + Composer)

Seluruh berkas backend tetap dipertahankan utuh:
- `index.php` — Entry point aplikasi
- `ajax/search.php` — Endpoint pencarian asinkron JSON
- `config/Database.php` — Koneksi `mysqli`
- `controllers/` (`MahasiswaController.php`, `hapus.php`) — Penanganan CRUD mahasiswa
- `models/Mahasiswa.php` — Model query prepared statements
- `views/mahasiswa/` (`index.php`, `tambah.php`, `edit.php`) — Tampilan Bootstrap 5
- `export_excel.php` & `export_pdf.php` — Ekspor PhpSpreadsheet & Dompdf
- `composer.json` & `kampus.sql` — Dependensi Composer dan dump database `kampus`

## Panduan Instalasi PHP Lokal

1. Salin folder repositori ke direktori web server lokal (misal: `htdocs/mahasiswa-crud-livesearch`).
2. Jalankan instalasi dependensi Composer:
   ```bash
   composer install
   ```
3. Impor database `kampus.sql` ke MySQL/MariaDB Anda.
4. Akses melalui browser di:
   ```text
   http://localhost/mahasiswa-crud-livesearch/
   ```
