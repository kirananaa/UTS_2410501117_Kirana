<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: GET, POST");
header("Access-Control-Allow-Headers: Content-Type");

include "db.php";

$method = $_SERVER['REQUEST_METHOD'];

/* ================= GET ================= */
if ($method === "GET") {
    $result = $conn->query("SELECT * FROM resep");

    $data = [];
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode($data);
}

/* ================= POST ================= */
if ($method === "POST") {

    $input = json_decode(file_get_contents("php://input"), true);

    // VALIDASI
    if (!isset($input['nama']) || $input['nama'] === "") {
        echo json_encode(["error" => "Nama wajib diisi"]);
        exit;
    }

    if (!isset($input['bahan']) || count($input['bahan']) < 1) {
        echo json_encode(["error" => "Minimal 1 bahan"]);
        exit;
    }

    if (!isset($input['langkah']) || count($input['langkah']) < 1) {
        echo json_encode(["error" => "Minimal 1 langkah"]);
        exit;
    }

    $nama = $input['nama'];
    $kategori = $input['kategori'] ?? "";
    $bahan = json_encode($input['bahan']);
    $langkah = json_encode($input['langkah']);

    $stmt = $conn->prepare("INSERT INTO resep (nama, kategori, bahan, langkah) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $nama, $kategori, $bahan, $langkah);

    if ($stmt->execute()) {
        echo json_encode(["message" => "Berhasil tambah resep"]);
    } else {
        echo json_encode(["error" => "Gagal simpan"]);
    }
}
?>