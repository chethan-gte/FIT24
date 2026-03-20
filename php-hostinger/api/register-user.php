<?php
/**
 * POST /api/admin/register-user - Register new member
 */
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true) ?: [];
$name = trim($input['name'] ?? '');
$address = trim($input['address'] ?? '');
$primaryNo = trim($input['primaryNo'] ?? '');
$secondaryNo = trim($input['secondaryNo'] ?? '');
$email = trim($input['email'] ?? '');
$dob = trim($input['dob'] ?? '');
$signature = $input['signature'] ?? '';

try {
    $pdo = getDb();
    $stmt = $pdo->prepare('INSERT INTO users (name, address, primary_no, secondary_no, email, dob, signature, registration_date) VALUES (?, ?, ?, ?, ?, ?, ?, NOW())');
    $stmt->execute([$name, $address, $primaryNo ?: null, $secondaryNo ?: null, $email, $dob ?: null, $signature ?: null]);
    echo json_encode(['message' => 'User registered successfully!']);
} catch (Exception $e) {
    http_response_code(500);
    $msg = (strpos($_SERVER['HTTP_HOST'] ?? '', 'localhost') !== false)
        ? $e->getMessage()
        : 'Database error';
    echo json_encode(['error' => $msg]);
}
