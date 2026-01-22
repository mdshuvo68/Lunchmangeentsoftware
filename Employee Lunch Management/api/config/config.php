<?php
/**
 * Database Configuration
 * 
 * IMPORTANT: Update these values for your production environment
 * Store sensitive credentials in environment variables for production
 */

// Database Configuration
define('DB_HOST', 'localhost');
define('DB_NAME', 'lunch_management');
define('DB_USER', 'root');  // Change for production
define('DB_PASS', 'root');      // Change for production
define('DB_CHARSET', 'utf8mb4');

// Application Configuration
define('APP_NAME', 'Employee Lunch Management System');
define('APP_VERSION', '1.0.0');
define('APP_ENV', 'development'); // development | production

// Security Configuration
define('JWT_SECRET_KEY', 'your-secret-key-change-this-in-production'); // CHANGE THIS!
define('JWT_ALGORITHM', 'HS256');
define('JWT_EXPIRATION', 86400); // 24 hours in seconds
define('PASSWORD_PEPPER', 'additional-security-salt'); // CHANGE THIS!

// Session Configuration
define('SESSION_LIFETIME', 86400); // 24 hours
define('SESSION_NAME', 'LMS_SESSION');

// Timezone
date_default_timezone_set('Asia/Dhaka');

// Error Reporting
if (APP_ENV === 'development') {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', __DIR__ . '/../logs/error.log');
}

// CORS Settings (adjust for production)
define('ALLOWED_ORIGINS', ['http://localhost', 'http://127.0.0.1']);

// File Upload Settings
define('UPLOAD_MAX_SIZE', 5242880); // 5MB
define('ALLOWED_IMAGE_TYPES', ['image/jpeg', 'image/png', 'image/gif', 'image/webp']);
define('UPLOAD_DIR', __DIR__ . '/../uploads/');

// Pagination
define('DEFAULT_PAGE_SIZE', 25);
define('MAX_PAGE_SIZE', 100);
