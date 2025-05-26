<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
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

$method = $_SERVER['REQUEST_METHOD'];

// Parse JSON body for POST, PUT, DELETE
$body = [];
if (in_array($method, ['POST', 'PUT', 'DELETE'], true)) {
    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';
    if (stripos($contentType, 'application/json') === false) {
        errorResponse(400, 'Invalid Content-Type, expected application/json');
    }
    $raw = file_get_contents('php://input');
    $body = json_decode($raw, true);
    if (!is_array($body)) {
        errorResponse(400, 'Malformed JSON body');
    }
    // Trim whitespace from all inputs
    $body = array_map('trim', $body);
}

try {
    switch ($method) {
        case 'GET':
            if (isset($_GET['id'])) {
                $id = (int) $_GET['id'];
                $stmt = $pdo->prepare("SELECT * FROM `addbusiness` WHERE `id` = ?");
                $stmt->execute([$id]);
                $row = $stmt->fetch();
                if (!$row) {
                    errorResponse(404, 'Business not found');
                }
                echo json_encode($row);
            } else {
                $rows = $pdo->query("SELECT * FROM `addbusiness`")->fetchAll();
                echo json_encode($rows);
            }
            break;

        case 'POST':
            $required = [
                'name','description','address','city','state',
                'country','zip_code','phone','email','website',
                'category','profile_photo'
            ];
            foreach ($required as $field) {
                if (empty($body[$field])) {
                    errorResponse(400, "Missing field: {$field}");
                }
            }
            $cols = '`' . implode('`,`', $required) . '`';
            $placeholders = implode(',', array_fill(0, count($required), '?'));
            $stmt = $pdo->prepare("INSERT INTO `addbusiness` ({$cols}) VALUES ({$placeholders})");
            $stmt->execute(array_map(fn($f) => $body[$f], $required));
            http_response_code(201);
            echo json_encode(['message' => 'Business created successfully']);
            break;

        case 'PUT':
            if (empty($body['id'])) {
                errorResponse(400, 'Missing field: id');
            }
            $required = [
                'name','description','address','city','state',
                'country','zip_code','phone','email','website',
                'category','profile_photo'
            ];
            $setClauses = implode(', ', array_map(fn($c) => "`{$c}` = ?", $required));
            $stmt = $pdo->prepare("UPDATE `addbusiness` SET {$setClauses} WHERE `id` = ?");
            $stmt->execute([
                ...array_map(fn($f) => $body[$f], $required),
                $body['id']
            ]);
            echo json_encode(['message' => 'Business updated successfully']);
            break;

        case 'DELETE':
            if (empty($body['id'])) {
                errorResponse(400, 'Missing field: id');
            }
            $stmt = $pdo->prepare("DELETE FROM `addbusiness` WHERE `id` = ?");
            $stmt->execute([$body['id']]);
            echo json_encode(['message' => 'Business deleted successfully']);
            break;

        default:
            errorResponse(405, 'Method not allowed');
    }
} catch (PDOException $e) {
    errorResponse(500, 'Database error', $e->getMessage());
} finally {
    // Close connection
    $pdo = null;
}
