<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); // Change * to your domain in production
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true');

// Preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Database credentials
$dbHost     = "localhost";
$dbUsername = "u107410137_blistuser";
$dbPassword = "PA1@admin";
$dbName     = "u107410137_blistdb";

// Database connection
try {
    $pdo = new PDO("mysql:host=$dbHost;dbname=$dbName;charset=utf8mb4", $dbUsername, $dbPassword, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed', 'details' => $e->getMessage()]);
    exit;
}

// Only POST allowed
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
    exit;
}

// Required fields
$requiredFields = ['name', 'description', 'address', 'city', 'phone', 'email', 'category'];
foreach ($requiredFields as $field) {
    if (!isset($_POST[$field]) || empty(trim($_POST[$field]))) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => "Field '$field' is required"]);
        exit;
    }
}

// Sanitize inputs
$name        = htmlspecialchars(trim($_POST['name']), ENT_QUOTES, 'UTF-8');
$description = htmlspecialchars(trim($_POST['description']), ENT_QUOTES, 'UTF-8');
$address     = htmlspecialchars(trim($_POST['address']), ENT_QUOTES, 'UTF-8');
$city        = htmlspecialchars(trim($_POST['city']), ENT_QUOTES, 'UTF-8');
$state       = htmlspecialchars($_POST['state'] ?? '', ENT_QUOTES, 'UTF-8');
$country     = htmlspecialchars($_POST['country'] ?? '', ENT_QUOTES, 'UTF-8');
$zip_code    = htmlspecialchars($_POST['zip_code'] ?? '', ENT_QUOTES, 'UTF-8');
$phone       = preg_replace('/[^0-9]/', '', $_POST['phone']);
$email       = filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL);
$website     = filter_var($_POST['website'] ?? '', FILTER_SANITIZE_URL);
$category    = htmlspecialchars(trim($_POST['category']), ENT_QUOTES, 'UTF-8');

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid email format']);
    exit;
}

// Handle file upload
$profilePhotoPath = null;
if (!empty($_FILES['profile_photo']['name']) && $_FILES['profile_photo']['error'] === UPLOAD_ERR_OK) {
    $uploadDir = __DIR__ . '/uploads/';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0755, true);
    }

    $fileName = time() . '_' . basename($_FILES['profile_photo']['name']);
    $targetFile = $uploadDir . $fileName;
    $fileType = strtolower(pathinfo($targetFile, PATHINFO_EXTENSION));
    $allowedTypes = ['jpg', 'jpeg', 'png', 'gif'];

    if (!in_array($fileType, $allowedTypes)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid file type.']);
        exit;
    }

    if (!move_uploaded_file($_FILES['profile_photo']['tmp_name'], $targetFile)) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Failed to upload profile photo.']);
        exit;
    }

    $profilePhotoPath = 'uploads/' . $fileName;
}

// Insert into database
$query = "INSERT INTO addbusiness (name, description, address, city, state, country, zip_code, phone, email, website, category, profile_photo)
          VALUES (:name, :description, :address, :city, :state, :country, :zip_code, :phone, :email, :website, :category, :profile_photo)";

$stmt = $pdo->prepare($query);
$stmt->bindParam(':name', $name);
$stmt->bindParam(':description', $description);
$stmt->bindParam(':address', $address);
$stmt->bindParam(':city', $city);
$stmt->bindParam(':state', $state);
$stmt->bindParam(':country', $country);
$stmt->bindParam(':zip_code', $zip_code);
$stmt->bindParam(':phone', $phone);
$stmt->bindParam(':email', $email);
$stmt->bindParam(':website', $website);
$stmt->bindParam(':category', $category);
$stmt->bindParam(':profile_photo', $profilePhotoPath);

try {
    $stmt->execute();
    http_response_code(201);
    echo json_encode(['success' => true, 'message' => 'Business added successfully', 'profile_photo' => $profilePhotoPath]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error adding business: ' . $e->getMessage()]);
}
