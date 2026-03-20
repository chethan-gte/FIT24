<?php
/**
 * FIT24 - Membership Form
 */
require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/visit_tracker.php';
trackVisit();
include __DIR__ . '/templates/admin-register.html';
