<?php
header("Access-Control-Allow-Origin: *");

$conn = new mysqli("localhost", "root", "", "data_record");

// 🔥 Get level from URL
$level = isset($_GET['level']) ? $_GET['level'] : "";

// 🔥 If level is provided, filter
if ($level !== "") {
    $stmt = $conn->prepare("SELECT * FROM files WHERE level = ? ORDER BY id DESC");
    $stmt->bind_param("s", $level);
    $stmt->execute();
    $result = $stmt->get_result();
} else {
    // fallback (optional)
    $result = $conn->query("SELECT * FROM files ORDER BY id DESC");
}

$files = [];
while ($row = $result->fetch_assoc()) {
    $files[] = $row;
}

echo json_encode($files);
?>