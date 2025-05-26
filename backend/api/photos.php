<?php
// Enable error reporting for debugging
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Get the business_id from the GET or POST request
$business_id = isset($_GET['business_id']) ? $_GET['business_id'] : (isset($_POST['business_id']) ? $_POST['business_id'] : null);

// Validate business_id
if (!$business_id || !is_numeric($business_id)) {
    http_response_code(400); // Bad request
    echo json_encode(['error' => 'Invalid business_id']);
    exit;
}

// Define the upload directory for the specific business_id
$uploadDir = 'uploads/' . $business_id . '/';

// Check if the directory exists for the given business_id
if (!is_dir($uploadDir)) {
    // If not, create the directory
    if (!mkdir($uploadDir, 0777, true)) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create upload directory']);
        exit;
    }
}

// Handle photo upload (if the request is a POST request)
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['photos'])) {
    $uploadedFiles = $_FILES['photos'];
    $uploadedFilePaths = [];

    // Loop through each file and move it to the correct directory
    foreach ($uploadedFiles['name'] as $index => $fileName) {
        $tmpName = $uploadedFiles['tmp_name'][$index];
        $fileExtension = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));

        // Validate file type (image)
        if (!in_array($fileExtension, ['jpg', 'jpeg', 'png', 'gif'])) {
            continue;
        }

        // Create a unique file name to avoid overwriting
        $uniqueFileName = uniqid() . '.' . $fileExtension;
        $destination = $uploadDir . $uniqueFileName;

        // Move the file to the target directory
        if (move_uploaded_file($tmpName, $destination)) {
            $uploadedFilePaths[] = $destination; // Add the uploaded file path
        }
    }

    // Return the uploaded files' paths as a JSON response
    echo json_encode(['uploaded_files' => $uploadedFilePaths]);
    exit;
}

// Get list of image files for the given business_id
$photos = array_values(array_filter(scandir($uploadDir), function ($file) use ($uploadDir) {
    return is_file($uploadDir . '/' . $file) &&
           in_array(strtolower(pathinfo($file, PATHINFO_EXTENSION)), ['jpg', 'jpeg', 'png', 'gif']);
}));

// If no photos are found, return an empty array
if (empty($photos)) {
    echo json_encode(['photos' => []]);
    exit;
}

// Return the list of photos (URLs or paths) to the client
echo json_encode([
    'photos' => array_map(function ($file) use ($uploadDir) {
        // Return the relative path to the images
        return $uploadDir . '/' . $file;
    }, $photos)
]);
?>
