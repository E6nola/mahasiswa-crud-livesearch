<?php
    require_once __DIR__ . "/../config/Database.php";
    require_once __DIR__ . "/../models/Mahasiswa.php";

    class MahasiswaController {
        private $model;

        public function __construct() {
            $database = new Database();
            $db = $database->connect();
            $this->model = new Mahasiswa($db);
        }

        public function index($keyword = "") {
            return $this->model->getMahasiswa($keyword);
        }

        public function show($id) {
            return $this->model->getById($id);
        }

        public function tambah($data) {
            return $this->model->tambah(
                trim($data["nim"]),
                trim($data["nama"]),
                trim($data["jurusan"])
            );
        }

        public function koreksi($id, $data) {
            return $this->model->koreksi(
                $id,
                trim($data["nim"]),
                trim($data["nama"]),
                trim($data["jurusan"])
            );
        }

        public function hapus($id) {
            return $this->model->hapus($id);
        }
    }
?>
