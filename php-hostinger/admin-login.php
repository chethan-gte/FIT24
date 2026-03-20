<?php
/**
 * FIT24 - Admin Login
 */
require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/config/auth.php';
if (isAdminLoggedIn()) {
    header('Location: /admin.php');
    exit;
}
require_once __DIR__ . '/includes/visit_tracker.php';
trackVisit();
include __DIR__ . '/templates/admin-login.html';
