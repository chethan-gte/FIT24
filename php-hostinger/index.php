<?php
/**
 * FIT24 - Homepage
 */
require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/visit_tracker.php';
trackVisit();
include __DIR__ . '/templates/index.html';
