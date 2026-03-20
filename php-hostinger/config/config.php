<?php
/**
 * FIT24 - Application Configuration
 */
ini_set('session.cookie_httponly', '1');
ini_set('session.use_strict_mode', '1');
ini_set('session.cookie_samesite', 'Lax');
session_start();

// Timezone - India (IST = UTC+5:30)
date_default_timezone_set('Asia/Kolkata');

// Base URL - update for production (e.g. https://fit24jpnagar.com)
define('BASE_URL', (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? 'https' : 'http') . '://' . ($_SERVER['HTTP_HOST'] ?? 'localhost'));

// Paths
define('ROOT_PATH', dirname(__DIR__));
define('UPLOAD_PATH', ROOT_PATH . '/uploads/signatures');
