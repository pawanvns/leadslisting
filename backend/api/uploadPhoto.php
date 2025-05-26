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

// Connect to database
try {
    $pdo = new PDO("mysql:host=$dbHost;dbname=$dbName", $dbUsername, $dbPassword);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Database connection failed: ' . $e->getMessage(),
    ]);
    exit;
}

// Debugging block: log incoming request data
file_put_contents('debug_upload.txt', print_r([
    'FILES' => $_FILES,
    'POST' => $_POST,
    'REQUEST_METHOD' => $_SERVER['REQUEST_METHOD']
], true));

// Handle POST request with file and listing_id
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['photo']) && isset($_POST['listing_id'])) {
    $listingId = intval($_POST['listing_id']);
    if ($listingId <= 0) {
        echo json_encode([
            'success' => false,
            'message' => 'Invalid or missing listing_id.'
        ]);
        exit;
    }

    $uploadDir = 'uploads/';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $fileName = basename($_FILES['photo']['name']);
    $fileExtension = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
    $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif'];

    // Validate file type
    if (!in_array($fileExtension, $allowedExtensions)) {
        echo json_encode([
            'success' => false,
            'message' => 'Invalid file type. Only JPG, JPEG, PNG, and GIF are allowed.',
        ]);
        exit;
    }

    // Unique file name
    $uniqueFileName = uniqid('photo_', true) . '.' . $fileExtension;
    $targetFilePath = $uploadDir . $uniqueFileName;

    // Move uploaded file
    if (move_uploaded_file($_FILES['photo']['tmp_name'], $targetFilePath)) {
        try {
            // Insert into database with listing_id
            $stmt = $pdo->prepare("INSERT INTO photos (listing_id, file_name, file_path, uploaded_at) VALUES (:listing_id, :file_name, :file_path, NOW())");
            $stmt->execute([
                ':listing_id' => $listingId,
                ':file_name' => $fileName,
                ':file_path' => $targetFilePath,
            ]);

            echo json_encode([
                'success' => true,
                'message' => 'Photo uploaded successfully!',
                'filePath' => $targetFilePath,
            ]);
        } catch (PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Database insert error: ' . $e->getMessage(),
            ]);
        }
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Failed to move uploaded file.',
        ]);
    }
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Missing photo or listing_id.',
        'debug' => [
            'photo_exists' => isset($_FILES['photo']),
            'listing_id_exists' => isset($_POST['listing_id']),
            'request_method' => $_SERVER['REQUEST_METHOD']
        ]
    ]);
}
?>
