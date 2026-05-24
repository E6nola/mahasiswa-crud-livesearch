<?php
require_once __DIR__ . "/../../controllers/MahasiswaController.php";

$controller = new MahasiswaController();
$id = (int) ($_GET["id"] ?? 0);
$error = "";

if ($id <= 0) {
    header("Location: index.php");
    exit;
}

$mahasiswa = $controller->show($id);

if (!$mahasiswa) {
    header("Location: index.php");
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $nim = trim($_POST["nim"] ?? "");
    $nama = trim($_POST["nama"] ?? "");
    $jurusan = trim($_POST["jurusan"] ?? "");

    if ($nim === "" || $nama === "" || $jurusan === "") {
        $error = "Semua field wajib diisi.";
    } else {
        $controller->koreksi($id, $_POST);
        header("Location: index.php");
        exit;
    }
}

$formData = $_SERVER["REQUEST_METHOD"] === "POST" ? $_POST : $mahasiswa;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Koreksi Mahasiswa</title>
    <link rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">
</head>
<body class="p-4">
<div class="container">
    <h2 class="mb-4">Koreksi Mahasiswa</h2>

    <?php if ($error !== "") : ?>
        <div class="alert alert-danger"><?= htmlspecialchars($error) ?></div>
    <?php endif; ?>

    <form method="post" class="col-md-6">
        <div class="mb-3">
            <label for="nim" class="form-label">NIM</label>
            <input type="text" name="nim" id="nim" class="form-control"
                   value="<?= htmlspecialchars($formData["nim"] ?? "") ?>" required>
        </div>

        <div class="mb-3">
            <label for="nama" class="form-label">Nama</label>
            <input type="text" name="nama" id="nama" class="form-control"
                   value="<?= htmlspecialchars($formData["nama"] ?? "") ?>" required>
        </div>

        <div class="mb-3">
            <label for="jurusan" class="form-label">Jurusan</label>
            <input type="text" name="jurusan" id="jurusan" class="form-control"
                   value="<?= htmlspecialchars($formData["jurusan"] ?? "") ?>" required>
        </div>

        <button type="submit" class="btn btn-primary">Simpan Perubahan</button>
        <a href="index.php" class="btn btn-secondary">Kembali</a>
    </form>
</div>
</body>
</html>
