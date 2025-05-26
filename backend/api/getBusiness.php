<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Database configuration
$dbHost     = 'localhost';
$dbUsername = 'u107410137_blistuser';
$dbPassword = 'PA1@admin';
$dbName     = 'u107410137_blistdb';
$dbPort     = 3306;

// Helper to send error responses and exit
function errorResponse(int $code, string $message, string $details = ''): void {
    http_response_code($code);
    $payload = ['error' => $message];
    if ($details !== '') {
        $payload['details'] = $details;
    }
    echo json_encode($payload);
    exit;
}

// Establish database connection
try {
    $pdo = new PDO(
        "mysql:host={$dbHost};port={$dbPort};dbname={$dbName};charset=utf8mb4",
        $dbUsername,
        $dbPassword,
        [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
} catch (PDOException $e) {
    errorResponse(500, 'Database connection failed', $e->getMessage());
}

// Only allow GET requests
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    errorResponse(405, 'Method not allowed');
}

try {
    if (isset($_GET['id']) && is_numeric($_GET['id'])) {
        $id = (int) $_GET['id'];
        $stmt = $pdo->prepare("SELECT * FROM `addbusiness` WHERE `id` = ?");
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        if (!$row) {
            errorResponse(404, 'Business not found');
        }
        echo json_encode([
            'success' => true,
            'business' => $row
        ]);
    } else {
        // Return all businesses if no ID is given
        $rows = $pdo->query("SELECT * FROM `addbusiness`")->fetchAll();
        echo json_encode([
            'success' => true,
            'businesses' => $rows
        ]);
    }
} catch (PDOException $e) {
    errorResponse(500, 'Database error', $e->getMessage());
} finally {
    $pdo = null;
}
