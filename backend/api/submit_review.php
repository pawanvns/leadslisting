<?php
// Set CORS and response headers
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Validate method
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
    exit();
}

// Read JSON input
$input = json_decode(file_get_contents("php://input"), true);

// Check for valid JSON
if (!$input || !isset($input['business_id'], $input['rating'], $input['text'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Missing or invalid input']);
    exit();
}

$business_id = intval($input['business_id']);
$rating = intval($input['rating']);
$text = trim($input['text']);

// Validate values
if ($business_id <= 0 || $rating <= 0 || empty($text)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid data']);
    exit();
}

// DB credentials
$dbHost     = "localhost";
$dbUsername = "u107410137_blistuser";
$dbPassword = "PA1@admin";
$dbName     = "u107410137_blistdb";

// Connect DB
$conn = new mysqli($dbHost, $dbUsername, $dbPassword, $dbName);
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database connection failed: ' . $conn->connect_error]);
    exit();
}

// Insert review
$sql = "INSERT INTO reviews (business_id, rating, text, created_at) VALUES (?, ?, ?, NOW())";
$stmt = $conn->prepare($sql);

if ($stmt) {
    $stmt->bind_param("iis", $business_id, $rating, $text);
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Review submitted successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Failed to submit review']);
    }
    $stmt->close();
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to prepare SQL statement']);
}

$conn->close();
