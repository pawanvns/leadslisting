<?php
header('Content-Type: application/json');

// Enable CORS (Cross-Origin Resource Sharing) for local development
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

$host = 'localhost';  // Your database host
$user = 'root';       // Your database username
$pass = '';           // Your database password
$dbname = 'blogging_site';  // Your database name

// Create connection
$conn = new mysqli($host, $user, $pass, $dbname);

// Check connection
if ($conn->connect_error) {
    die(json_encode(['success' => false, 'message' => 'Database connection failed']));
}

// Get the raw POST data and decode it
$data = json_decode(file_get_contents('php://input'), true);

// Check if 'emails' is provided in the request
if (!isset($data['emails']) || !is_array($data['emails']) || empty($data['emails'])) {
    echo json_encode(['success' => false, 'message' => 'No emails provided']);
    exit();
}

$emails = $data['emails'];

// Prepare the SQL query to insert multiple emails
$query = "INSERT INTO emails (email) VALUES (?)";
$stmt = $conn->prepare($query);

// Loop through the emails and insert them into the database
foreach ($emails as $email) {
    $stmt->bind_param('s', $email);
    $stmt->execute();
}

// Close the prepared statement and connection
$stmt->close();
$conn->close();

echo json_encode(['success' => true, 'message' => 'Emails saved successfully']);
?>
