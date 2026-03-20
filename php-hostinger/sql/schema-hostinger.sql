-- FIT24 - Tables for Hostinger MySQL
-- 1. Create database in hPanel first (Databases → MySQL Databases)
-- 2. In phpMyAdmin, SELECT your database (e.g. u123456789_fit24)
-- 3. Import this file (Import tab → Choose File → Go)

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    address VARCHAR(500),
    primary_no VARCHAR(50),
    secondary_no VARCHAR(50),
    email VARCHAR(255),
    dob VARCHAR(50),
    signature MEDIUMTEXT,
    registration_date DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS leads (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(50),
    registration_date DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS page_visits (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    ip_address VARCHAR(45),
    user_agent TEXT,
    page_url VARCHAR(500),
    visit_time DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Admin login (server-side). password_hash = bcrypt only; never store plaintext.
CREATE TABLE IF NOT EXISTS admins (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(64) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Default: username fit24admin / password TrainHard@Fit24 — change after first login (do not share)
INSERT INTO admins (username, password_hash) VALUES (
    'fit24admin',
    '$2y$10$ehBOcSqyrOVDoLle25k1lO0HY3W.YFRU5QUovvOCG292WcAO9YiNy'
) ON DUPLICATE KEY UPDATE username = username;
