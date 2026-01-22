<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>System Setup Verification - Lunch Management</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 20px;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .container {
            background: white;
            border-radius: 16px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            padding: 40px;
            max-width: 800px;
            width: 100%;
        }
        
        h1 {
            color: #333;
            margin-bottom: 10px;
            font-size: 28px;
        }
        
        .subtitle {
            color: #666;
            margin-bottom: 30px;
            font-size: 14px;
        }
        
        .check-item {
            padding: 15px;
            margin-bottom: 15px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .check-item.success {
            background: #d4edda;
            border-left: 4px solid #28a745;
        }
        
        .check-item.error {
            background: #f8d7da;
            border-left: 4px solid #dc3545;
        }
        
        .check-item.warning {
            background: #fff3cd;
            border-left: 4px solid #ffc107;
        }
        
        .icon {
            font-size: 24px;
            min-width: 30px;
        }
        
        .success .icon { color: #28a745; }
        .error .icon { color: #dc3545; }
        .warning .icon { color: #ffc107; }
        
        .check-details {
            flex: 1;
        }
        
        .check-title {
            font-weight: 600;
            margin-bottom: 5px;
        }
        
        .check-desc {
            font-size: 13px;
            color: #666;
        }
        
        .section-title {
            font-size: 20px;
            color: #333;
            margin: 30px 0 15px 0;
            padding-bottom: 10px;
            border-bottom: 2px solid #eee;
        }
        
        .btn {
            display: inline-block;
            padding: 12px 30px;
            background: #667eea;
            color: white;
            text-decoration: none;
            border-radius: 8px;
            margin-top: 20px;
            font-weight: 600;
            transition: all 0.3s;
        }
        
        .btn:hover {
            background: #5568d3;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }
        
        .summary {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
        }
        
        .summary-item {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
        }
        
        code {
            background: #f4f4f4;
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 System Setup Verification</h1>
        <p class="subtitle">Employee Lunch Management System - Pre-Installation Check</p>
        
        <?php
        $checks = [];
        $errors = 0;
        $warnings = 0;
        $success = 0;
        
        // PHP Version Check
        $phpVersion = phpversion();
        if (version_compare($phpVersion, '7.4.0', '>=')) {
            $checks[] = [
                'status' => 'success',
                'title' => 'PHP Version',
                'desc' => "PHP $phpVersion detected ✓"
            ];
            $success++;
        } else {
            $checks[] = [
                'status' => 'error',
                'title' => 'PHP Version',
                'desc' => "PHP $phpVersion detected. Minimum required: PHP 7.4"
            ];
            $errors++;
        }
        
        // PDO MySQL Extension
        if (extension_loaded('pdo_mysql')) {
            $checks[] = [
                'status' => 'success',
                'title' => 'PDO MySQL Extension',
                'desc' => 'PDO MySQL extension is installed'
            ];
            $success++;
        } else {
            $checks[] = [
                'status' => 'error',
                'title' => 'PDO MySQL Extension',
                'desc' => 'PDO MySQL extension is NOT installed. Required for database connection.'
            ];
            $errors++;
        }
        
        // mbstring Extension
        if (extension_loaded('mbstring')) {
            $checks[] = [
                'status' => 'success',
                'title' => 'Mbstring Extension',
                'desc' => 'Mbstring extension is installed'
            ];
            $success++;
        } else {
            $checks[] = [
                'status' => 'warning',
                'title' => 'Mbstring Extension',
                'desc' => 'Mbstring extension is recommended for better string handling'
            ];
            $warnings++;
        }
        
        // JSON Extension
        if (extension_loaded('json')) {
            $checks[] = [
                'status' => 'success',
                'title' => 'JSON Extension',
                'desc' => 'JSON extension is installed'
            ];
            $success++;
        } else {
            $checks[] = [
                'status' => 'error',
                'title' => 'JSON Extension',
                'desc' => 'JSON extension is NOT installed. Required for API.'
            ];
            $errors++;
        }
        
        // File Permissions
        $logsDir = __DIR__ . '/api/logs';
        $uploadsDir = __DIR__ . '/uploads';
        
        if (!is_dir($logsDir)) {
            @mkdir($logsDir, 0777, true);
        }
        if (!is_dir($uploadsDir)) {
            @mkdir($uploadsDir, 0777, true);
        }
        
        if (is_writable($logsDir)) {
            $checks[] = [
                'status' => 'success',
                'title' => 'Logs Directory Writable',
                'desc' => 'api/logs directory has write permissions'
            ];
            $success++;
        } else {
            $checks[] = [
                'status' => 'error',
                'title' => 'Logs Directory Not Writable',
                'desc' => 'api/logs directory needs write permissions. Run: chmod 777 api/logs'
            ];
            $errors++;
        }
        
        if (is_writable($uploadsDir)) {
            $checks[] = [
                'status' => 'success',
                'title' => 'Uploads Directory Writable',
                'desc' => 'uploads directory has write permissions'
            ];
            $success++;
        } else {
            $checks[] = [
                'status' => 'warning',
                'title' => 'Uploads Directory Not Writable',
                'desc' => 'uploads directory needs write permissions. Run: chmod 777 uploads'
            ];
            $warnings++;
        }
        
        // Database Configuration File
        $configFile = __DIR__ . '/api/config/config.php';
        if (file_exists($configFile)) {
            $checks[] = [
                'status' => 'success',
                'title' => 'Configuration File',
                'desc' => 'api/config/config.php exists'
            ];
            $success++;
            
            // Try to include and check DB constants
            require_once $configFile;
            if (defined('DB_HOST') && defined('DB_NAME')) {
                // Try database connection
                try {
                    $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4";
                    $pdo = new PDO($dsn, DB_USER, DB_PASS);
                    $checks[] = [
                        'status' => 'success',
                        'title' => 'Database Connection',
                        'desc' => 'Successfully connected to database: ' . DB_NAME
                    ];
                    $success++;
                    
                    // Check if tables exist
                    $stmt = $pdo->query("SHOW TABLES");
                    $tables = $stmt->fetchAll(PDO::FETCH_COLUMN);
                    
                    if (count($tables) > 0) {
                        $checks[] = [
                            'status' => 'success',
                            'title' => 'Database Tables',
                            'desc' => count($tables) . ' tables found in database'
                        ];
                        $success++;
                    } else {
                        $checks[] = [
                            'status' => 'warning',
                            'title' => 'Database Tables',
                            'desc' => 'Database is empty. Please import database/schema.sql'
                        ];
                        $warnings++;
                    }
                } catch (PDOException $e) {
                    $checks[] = [
                        'status' => 'error',
                        'title' => 'Database Connection Failed',
                        'desc' => 'Could not connect to database. Check credentials in config.php'
                    ];
                    $errors++;
                }
            }
        } else {
            $checks[] = [
                'status' => 'error',
                'title' => 'Configuration File Missing',
                'desc' => 'api/config/config.php not found. Please restore it.'
            ];
            $errors++;
        }
        
        // mod_rewrite
        if (function_exists('apache_get_modules')) {
            $modules = apache_get_modules();
            if (in_array('mod_rewrite', $modules)) {
                $checks[] = [
                    'status' => 'success',
                    'title' => 'Apache mod_rewrite',
                    'desc' => 'mod_rewrite module is enabled'
                ];
                $success++;
            } else {
                $checks[] = [
                    'status' => 'warning',
                    'title' => 'Apache mod_rewrite',
                    'desc' => 'mod_rewrite module may not be enabled. Required for clean URLs.'
                ];
                $warnings++;
            }
        } else {
            $checks[] = [
                'status' => 'warning',
                'title' => 'Apache Check',
                'desc' => 'Cannot verify Apache modules. Ensure mod_rewrite is enabled.'
            ];
            $warnings++;
        }
        
        ?>
        
        <div class="summary">
            <div class="summary-item">
                <strong>✓ Passed:</strong>
                <span style="color: #28a745; font-weight: 600;"><?php echo $success; ?></span>
            </div>
            <div class="summary-item">
                <strong>⚠ Warnings:</strong>
                <span style="color: #ffc107; font-weight: 600;"><?php echo $warnings; ?></span>
            </div>
            <div class="summary-item">
                <strong>✗ Errors:</strong>
                <span style="color: #dc3545; font-weight: 600;"><?php echo $errors; ?></span>
            </div>
        </div>
        
        <h2 class="section-title">System Checks</h2>
        
        <?php foreach ($checks as $check): ?>
        <div class="check-item <?php echo $check['status']; ?>">
            <div class="icon">
                <?php 
                if ($check['status'] === 'success') echo '✓';
                elseif ($check['status'] === 'warning') echo '⚠';
                else echo '✗';
                ?>
            </div>
            <div class="check-details">
                <div class="check-title"><?php echo $check['title']; ?></div>
                <div class="check-desc"><?php echo $check['desc']; ?></div>
            </div>
        </div>
        <?php endforeach; ?>
        
        <?php if ($errors === 0): ?>
        <div style="text-align: center; margin-top: 30px;">
            <p style="color: #28a745; font-size: 18px; font-weight: 600; margin-bottom: 15px;">
                ✓ System is ready for installation!
            </p>
            <a href="index.html" class="btn">Launch Application</a>
            <p style="margin-top: 15px; font-size: 13px; color: #666;">
                Default login: <code>admin</code> / <code>admin123</code>
            </p>
        </div>
        <?php else: ?>
        <div style="text-align: center; margin-top: 30px;">
            <p style="color: #dc3545; font-size: 18px; font-weight: 600; margin-bottom: 15px;">
                ✗ Please fix the errors above before proceeding
            </p>
            <a href="setup.php" class="btn">Refresh Check</a>
        </div>
        <?php endif; ?>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; color: #666; font-size: 13px;">
            <p>Need help? Check <strong>INSTALLATION.md</strong> or <strong>README.md</strong></p>
        </div>
    </div>
</body>
</html>
