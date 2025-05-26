<?php
// Allow CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database configuration
$dbHost     = "localhost";
$dbUsername = "u107410137_blistuser";
$dbPassword = "PA1@admin";
$dbName     = "u107410137_blistdb";

// Connect to DB
$pdo = new PDO("mysql:host=$dbHost;dbname=$dbName;charset=utf8", $dbUsername, $dbPassword);
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// Validate form data
if (
    empty($_POST['business_id']) ||
    empty($_POST['name']) ||
    empty($_POST['email']) ||
    empty($_POST['message'])
) {
    echo json_encode(["success" => false, "message" => "All fields are required"]);
    exit;
}

$business_id = intval($_POST['business_id']);
$name = htmlspecialchars($_POST['name']);
$email = filter_var($_POST['email'], FILTER_VALIDATE_EMAIL);
$message = htmlspecialchars($_POST['message']);
$phone = isset($_POST['phone']) ? htmlspecialchars($_POST['phone']) : 'Not Provided';

if (!$email) {
    echo json_encode(["success" => false, "message" => "Invalid email"]);
    exit;
}

// Save to database
try {
    $stmt = $pdo->prepare("INSERT INTO business_messages (business_id, name, email, phone, message) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$business_id, $name, $email, $phone, $message]);
} catch (Exception $e) {
    echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
    exit;
}

// Send email
$to = "pawanindia4@gmail.com";
$subject = "New Contact Message from $name";
$body = "
Business ID: $business_id

Name: $name
Email: $email
Phone: $phone

Message:
$message
";
$headers = "From: $email\r\nReply-To: $email";

if (mail($to, $subject, $body, $headers)) {
    echo json_encode(["success" => true, "message" => "Message sent and saved"]);
} else {
    echo json_encode(["success" => true, "message" => "Message saved, but email failed to send"]);
}
?>
