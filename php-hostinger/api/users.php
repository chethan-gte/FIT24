<?php
/**
 * GET /api/admin/users - List all registered members
 */
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/auth.php';

requireAdminApi();

header('Content-Type: application/json');

try {
    $pdo = getDb();
    $stmt = $pdo->query('SELECT id, name, address, primary_no as primaryNo, secondary_no as secondaryNo, email, dob, signature, registration_date as registrationDate FROM users ORDER BY registration_date DESC');
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    foreach ($users as &$u) {
        if (isset($u['registrationDate']) && $u['registrationDate'] !== null) {
            $u['registrationDate'] = date('c', strtotime($u['registrationDate']));
        }
    }
    
    echo json_encode($users);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error']);
}
