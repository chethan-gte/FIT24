<?php
/**
 * Router for PHP built-in server - mimics .htaccess URL rewrites
 * Run: php -S localhost:8080 router.php
 */
chdir(__DIR__);
$uri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$uri = rtrim($uri, '/') ?: '/';

// API routes
$apiRoutes = [
    '/api/gallery-images' => 'api/gallery-images.php',
    '/api/admin/login' => 'api/admin/login.php',
    '/api/admin/logout' => 'api/admin/logout.php',
    '/api/admin/users' => 'api/users.php',
    '/api/admin/leads' => 'api/leads.php',
    '/api/admin/analytics' => 'api/analytics.php',
    '/api/admin/register-user' => 'api/register-user.php',
    '/api/leads' => 'api/save-lead.php',
];

// Page routes
$pageRoutes = [
    '/admin-login' => 'admin-login.php',
    '/admin' => 'admin.php',
    '/membership-form' => 'membership-form.php',
    '/join' => 'membership-form.php',
    '/bmi-calculator' => 'bmi-calculator.php',
];

// Check API routes
foreach ($apiRoutes as $path => $file) {
    if ($uri === $path || strpos($uri, $path . '?') === 0) {
        $_SERVER['SCRIPT_NAME'] = '/' . $file;
        include __DIR__ . '/' . $file;
        return true;
    }
}

// Check page routes (only for exact match, not for static files)
if (!preg_match('/\.(css|js|png|jpg|jpeg|gif|ico|woff|woff2|svg)$/i', $uri)) {
    foreach ($pageRoutes as $path => $file) {
        if ($uri === $path || $uri === $path . '/') {
            $_SERVER['SCRIPT_NAME'] = '/' . $file;
            include __DIR__ . '/' . $file;
            return true;
        }
    }
}

// Let PHP serve the file normally (/, index.php, css, js, img, etc.)
return false;
