<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");

$conn = new mysqli("localhost", "root", "", "data_record");

$targetDir = "uploads/";

// Create folder if not exist
if (!file_exists($targetDir)) {
    mkdir($targetDir, 0777, true);
}

if (isset($_FILES['file'])) {

    // 🔥 Get level from frontend
    $level = isset($_POST['level']) ? $_POST['level'] : "unknown";

    $fileName = time() . "_" . basename($_FILES["file"]["name"]);
    $targetFile = $targetDir . $fileName;

    if (move_uploaded_file($_FILES["file"]["tmp_name"], $targetFile)) {

        $url = "http://localhost/pidify/pidify/uploads/" . $fileName;

        // 🔥 Save to DB with level
        $stmt = $conn->prepare("INSERT INTO files (name, type, url, level) VALUES (?, ?, ?, ?)");
        $stmt->bind_param("ssss", $fileName, $_FILES['file']['type'], $url, $level);
        $stmt->execute();

        echo json_encode([
            "status" => "success",
            "url" => $url,
            "level" => $level
        ]);
    } else {
        echo json_encode(["status" => "error"]);
    }
} else {
    echo json_encode(["status" => "no_file_received"]);
}
?>