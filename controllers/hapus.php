<?php
require_once __DIR__ . "/MahasiswaController.php";

$id = (int) ($_GET["id"] ?? 0);

if ($id > 0) {
    $controller = new MahasiswaController();
    $controller->hapus($id);
}

header("Location: ../views/mahasiswa/index.php");
exit;
?>
