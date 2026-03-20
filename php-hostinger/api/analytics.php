<?php
/**
 * GET /api/admin/analytics - Website analytics
 */
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/auth.php';

requireAdminApi();

header('Content-Type: application/json');

try {
    $pdo = getDb();
    
    $totalVisits = $pdo->query("SELECT COUNT(*) FROM page_visits WHERE page_url = '/' OR page_url = '/index.php'")->fetchColumn();
    $uniqueVisitors = $pdo->query("SELECT COUNT(DISTINCT ip_address) FROM page_visits WHERE page_url = '/' OR page_url = '/index.php'")->fetchColumn();
    
    $stmt = $pdo->query("SELECT id, ip_address as ipAddress, user_agent as userAgent, page_url as pageUrl, visit_time as visitTime FROM page_visits WHERE page_url = '/' OR page_url = '/index.php' ORDER BY visit_time DESC LIMIT 10");
    $recentVisits = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    foreach ($recentVisits as &$v) {
        if (isset($v['visitTime'])) {
            $v['visitTime'] = date('c', strtotime($v['visitTime']));
        }
    }
    
    echo json_encode([
        'totalVisits' => (int) $totalVisits,
        'uniqueVisitors' => (int) $uniqueVisitors,
        'recentVisits' => $recentVisits,
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error']);
}
