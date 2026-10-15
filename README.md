# Data Mahasiswa MVC + Live Search AJAX

Aplikasi pengelolaan data mahasiswa berbasis arsitektur MVC sederhana yang dilengkapi pencarian langsung secara asinkron (AJAX) dan ekspor laporan ke format Excel dan PDF.

## Fitur Utama
- **Live Search AJAX**: Pencarian data mahasiswa secara instan saat mengetik tanpa perlu reload halaman.
- **Export Dokumen**:
  - Export data ke format Microsoft Excel spreadsheet menggunakan library PhpSpreadsheet.
  - Export laporan cetak ke format PDF menggunakan library Dompdf.
- **Manajemen Dependensi**: Pustaka eksternal dikelola rapi melalui Composer.
- **Pola MVC**: Pemisahan logika model data, controller rute, dan antarmuka tampilan.

## Teknologi
- PHP
- MySQL
- AJAX (Fetch/XMLHttpRequest)
- Composer (phpoffice/phpspreadsheet, dompdf/dompdf)

## Panduan Instalasi
1. Pindahkan folder ke direktori web server lokal (htdocs).
2. Jalankan perintah instalasi pustaka dependensi via terminal:
   `ash
   composer install
   `
3. Import database dari file kampus.sql ke MySQL Anda.
4. Akses melalui browser di:
   `
   http://localhost/mahasiswa-crud-livesearch/
   `
"@
        gitignore = @"
vendor/
.vscode/
.idea/
*.log
Thumbs.db
.DS_Store
