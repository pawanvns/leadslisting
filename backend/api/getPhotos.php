<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Database config
$dbHost     = "localhost";
$dbUsername = "u107410137_blistuser";
$dbPassword = "PA1@admin";
$dbName     = "u107410137_blistdb";

// Base URL with trailing slash
$baseUrl = "https://blistbackend.aihelth.com/blistserver/api/";

// Get listing_id from query string
$listingId = isset($_GET['listing_id']) ? intval($_GET['listing_id']) : 0;

if ($listingId === 0) {
    echo json_encode([
        'success' => false,
        'message' => 'Listing ID is required.'
    ]);
    exit;
}

try {
    $pdo = new PDO("mysql:host=$dbHost;dbname=$dbName", $dbUsername, $dbPassword);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Fetch photos for the listing
    $stmt = $pdo->prepare("SELECT file_path, file_name FROM photos WHERE listing_id = :listing_id ORDER BY uploaded_at DESC");
    $stmt->execute(['listing_id' => $listingId]);
    $photos = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Prepend full URL to each photo
    $photos = array_map(function($photo) use ($baseUrl) {
        return [
            'src' => $baseUrl . $photo['file_path'],
            'alt' => $photo['file_name']
        ];
    }, $photos);

    echo json_encode([
        'success' => true,
        'photos' => $photos,
    ]);
} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Failed to fetch photos: ' . $e->getMessage(),
    ]);
}
?>
