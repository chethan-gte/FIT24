<?php
/**
 * FIT24 - Database Configuration
 * Update these values for your Hostinger MySQL database
 */
define('DB_HOST', 'localhost');
define('DB_NAME', 'fit24jpnagar');
define('DB_USER', 'root');
define('DB_PASS', 'root');

function getDb(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
        $pdo = new PDO($dsn, DB_USER, DB_PASS, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
        $pdo->exec("SET time_zone = '+05:30'"); // India (IST)
    }
    return $pdo;
}
