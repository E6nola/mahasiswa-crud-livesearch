# PWL Minggu 9

Aplikasi data mahasiswa berbasis PHP MVC, AJAX live search, dan fitur CRUD.

## Fitur

- Menampilkan data mahasiswa
- Live search berdasarkan NIM atau nama
- Tambah data mahasiswa
- Koreksi/edit data mahasiswa
- Hapus data mahasiswa
- Export data ke Excel
- Export data ke PDF

## Cara Menjalankan

1. Letakkan folder project ini di dalam `htdocs`.
2. Buat database MySQL bernama `kampus`.
3. Import file `kampus.sql` ke database `kampus`.
4. Jalankan Composer:

```bash
composer install
```

5. Buka aplikasi melalui browser:

```text
http://localhost/PWL/minggu_9_livesearchajaxmvcCRUD/
```

## Konfigurasi Database

Konfigurasi database ada di `config/Database.php`.

Default:

- Host: `localhost`
- User: `root`
- Password: kosong
- Database: `kampus`
