# Employee Lunch Management System - Deployment Guide

## 📋 Table of Contents
1. [System Requirements](#system-requirements)
2. [Installation Steps](#installation-steps)
3. [Database Setup](#database-setup)
4. [Configuration](#configuration)
5. [Project Structure](#project-structure)
6. [API Documentation](#api-documentation)
7. [Security Considerations](#security-considerations)
8. [Troubleshooting](#troubleshooting)

---

## 🖥️ System Requirements

### Minimum Requirements:
- **Web Server:** Apache 2.4+ or Nginx 1.18+
- **PHP:** 7.4 or higher (PHP 8.x recommended)
- **MySQL:** 5.7+ or MariaDB 10.3+
- **Disk Space:** 100 MB minimum
- **RAM:** 512 MB minimum

### PHP Extensions Required:
- `pdo_mysql`
- `mbstring`
- `json`
- `openssl`
- `curl`

### Recommended Software:
- **Development:** XAMPP, WAMP, or LAMP
- **Production:** Linux server with Apache/Nginx + PHP-FPM
- **Database Tool:** phpMyAdmin or MySQL Workbench

---

## 📦 Installation Steps

### Step 1: Download/Clone the Project
```bash
# If using Git
git clone https://github.com/yourcompany/lunch-management-system.git

# Or extract the ZIP file to your web root
# For XAMPP: C:\xampp\htdocs\lunch-management
# For WAMP: C:\wamp\www\lunch-management
# For Linux: /var/www/html/lunch-management
```

### Step 2: Set Proper Permissions (Linux/Mac)
```bash
cd /var/www/html/lunch-management
chmod -R 755 .
chmod -R 777 api/logs
chmod -R 777 uploads
```

### Step 3: Create Required Directories
```bash
mkdir -p api/logs
mkdir -p uploads
touch api/logs/error.log
touch api/logs/db_error.log
```

---

## 🗄️ Database Setup

### Option 1: Using phpMyAdmin
1. Open phpMyAdmin in your browser
2. Click "New" to create a database
3. Name it: `lunch_management`
4. Select Collation: `utf8mb4_unicode_ci`
5. Click "Import" tab
6. Choose file: `database/schema.sql`
7. Click "Go" to execute

### Option 2: Using MySQL Command Line
```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE lunch_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# Import schema
mysql -u root -p lunch_management < database/schema.sql

# Verify installation
USE lunch_management;
SHOW TABLES;
```

### Option 3: Using MySQL Workbench
1. Open MySQL Workbench
2. Connect to your server
3. Go to Server → Data Import
4. Select "Import from Self-Contained File"
5. Choose `database/schema.sql`
6. Click "Start Import"

---

## ⚙️ Configuration

### 1. Database Configuration
Edit: `api/config/config.php`

```php
// Update these values for your environment
define('DB_HOST', 'localhost');           // Your MySQL host
define('DB_NAME', 'lunch_management');    // Database name
define('DB_USER', 'root');                // MySQL username
define('DB_PASS', '');                    // MySQL password
```

### 2. Security Configuration
⚠️ **IMPORTANT:** Change these values for production!

```php
// Generate strong random keys
define('JWT_SECRET_KEY', 'your-very-long-random-secret-key-here');
define('PASSWORD_PEPPER', 'another-random-security-salt-here');
```

**To generate secure keys (Linux/Mac):**
```bash
openssl rand -base64 32
```

**To generate secure keys (Windows PowerShell):**
```powershell
$bytes = New-Object byte[] 32
[System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
[Convert]::ToBase64String($bytes)
```

### 3. Environment Configuration
```php
// Set to 'production' when deploying
define('APP_ENV', 'production');
```

### 4. Apache Configuration (.htaccess)
Create `.htaccess` in project root:

```apache
# Enable mod_rewrite
RewriteEngine On

# API routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^api/(.*)$ api/index.php [L,QSA]

# Security headers
<IfModule mod_headers.c>
    Header set X-Content-Type-Options "nosniff"
    Header set X-Frame-Options "SAMEORIGIN"
    Header set X-XSS-Protection "1; mode=block"
</IfModule>

# Prevent directory browsing
Options -Indexes

# Protect sensitive files
<FilesMatch "\.(sql|log|env)$">
    Order allow,deny
    Deny from all
</FilesMatch>
```

### 5. Nginx Configuration
Add to your nginx server block:

```nginx
location /api/ {
    try_files $uri $uri/ /api/index.php?$query_string;
}

location ~ \.php$ {
    fastcgi_pass unix:/var/run/php/php7.4-fpm.sock;
    fastcgi_index index.php;
    include fastcgi_params;
    fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
}

# Security headers
add_header X-Frame-Options "SAMEORIGIN";
add_header X-Content-Type-Options "nosniff";
add_header X-XSS-Protection "1; mode=block";
```

---

## 📁 Project Structure

```
lunch-management/
│
├── index.html                 # Main application frontend
├── style.css                  # Application styles
├── script.js                  # Frontend JavaScript (legacy)
├── .htaccess                  # Apache configuration
│
├── api/                       # Backend API
│   ├── index.php             # API router
│   │
│   ├── config/               # Configuration files
│   │   ├── config.php       # Main config
│   │   └── database.php     # Database connection
│   │
│   ├── controllers/          # API controllers
│   │   ├── AuthController.php
│   │   ├── EmployeeController.php
│   │   ├── LunchEntryController.php
│   │   ├── DashboardController.php
│   │   ├── ReportController.php
│   │   ├── SettingsController.php
│   │   ├── DepartmentController.php
│   │   └── ChartController.php
│   │
│   ├── models/               # Data models
│   │   ├── Employee.php
│   │   ├── LunchEntry.php
│   │   ├── MealRate.php
│   │   └── Settings.php
│   │
│   ├── utils/                # Utility classes
│   │   ├── Response.php     # Response handler
│   │   ├── Validator.php    # Input validation
│   │   └── Auth.php         # Authentication
│   │
│   └── logs/                 # Log files
│       ├── error.log
│       └── db_error.log
│
├── database/                 # Database files
│   └── schema.sql           # Database schema
│
├── uploads/                  # User uploads
│   └── .gitkeep
│
└── docs/                     # Documentation
    ├── INSTALLATION.md
    ├── API_DOCUMENTATION.md
    └── USER_GUIDE.md
```

---

## 🔌 API Documentation

### Base URL
```
http://your-domain.com/api/
```

### Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer {token}
```

### Endpoints Summary

#### Authentication
```
POST   /api/auth/login       # User login
POST   /api/auth/logout      # User logout
GET    /api/auth/me          # Get current user
```

#### Employees
```
GET    /api/employees        # Get all employees
GET    /api/employees/{id}   # Get employee by ID
POST   /api/employees        # Create employee
PUT    /api/employees/{id}   # Update employee
DELETE /api/employees/{id}   # Delete employee
```

#### Lunch Entries
```
GET    /api/lunch-entries/date?date=2024-01-15
GET    /api/lunch-entries/month?year=2024&month=1
POST   /api/lunch-entries/save-bulk
```

#### Dashboard
```
GET    /api/dashboard/stats
GET    /api/dashboard/recent-entries
GET    /api/dashboard/missed-lunch?date=2024-01-15
```

#### Reports
```
GET    /api/reports/monthly?year=2024&month=1
GET    /api/reports/employee?employee_id=1&year=2024&month=1
```

#### Settings
```
GET    /api/settings                    # Get all settings
GET    /api/settings/meal-rate          # Get meal rate
PUT    /api/settings/meal-rate          # Update meal rate
GET    /api/settings/expenses?year=2024&month=1
PUT    /api/settings/expenses           # Update expenses
```

### Request/Response Examples

#### Login Request
```json
POST /api/auth/login

{
  "username": "admin",
  "password": "admin123",
  "role": "admin"
}
```

#### Login Response
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "user": {
      "id": 1,
      "username": "admin",
      "role": "admin",
      "name": "System Administrator"
    }
  },
  "timestamp": "2024-01-15 10:30:00"
}
```

---

## 🔒 Security Considerations

### Production Checklist

✅ **1. Change Default Credentials**
```sql
-- Update admin password
UPDATE users SET password_hash = '$2y$10$...' WHERE username = 'admin';
```

✅ **2. Update Security Keys**
- Change `JWT_SECRET_KEY` in config.php
- Change `PASSWORD_PEPPER` in config.php
- Use strong random values (32+ characters)

✅ **3. Enable HTTPS**
- Install SSL certificate (Let's Encrypt recommended)
- Redirect HTTP to HTTPS
- Update CORS settings for your domain

✅ **4. Database Security**
- Create dedicated MySQL user with limited privileges
```sql
CREATE USER 'lunch_user'@'localhost' IDENTIFIED BY 'strong_password_here';
GRANT SELECT, INSERT, UPDATE, DELETE ON lunch_management.* TO 'lunch_user'@'localhost';
FLUSH PRIVILEGES;
```

✅ **5. File Permissions**
```bash
# Application files: 644
find . -type f -exec chmod 644 {} \;

# Directories: 755
find . -type d -exec chmod 755 {} \;

# Config files: 600 (owner only)
chmod 600 api/config/config.php

# Log directories: 777 (writable)
chmod -R 777 api/logs uploads
```

✅ **6. Disable Directory Listing**
Add to .htaccess:
```apache
Options -Indexes
```

✅ **7. Hide PHP Version**
In php.ini:
```ini
expose_php = Off
```

✅ **8. Enable Error Logging**
Set `APP_ENV` to `production` in config.php

✅ **9. Regular Backups**
```bash
# Database backup script
mysqldump -u root -p lunch_management > backup_$(date +%Y%m%d).sql

# Schedule daily backups with cron (Linux)
0 2 * * * /path/to/backup-script.sh
```

✅ **10. Update Dependencies**
- Keep PHP updated
- Update MySQL regularly
- Monitor security advisories

---

## 🔧 Troubleshooting

### Issue: Database Connection Failed
**Solution:**
1. Verify MySQL is running: `systemctl status mysql`
2. Check credentials in `api/config/config.php`
3. Test connection:
```bash
mysql -u root -p -e "SELECT 1"
```

### Issue: API Returns 404
**Solution:**
1. Enable mod_rewrite: `sudo a2enmod rewrite`
2. Check .htaccess file exists
3. Verify AllowOverride in Apache config:
```apache
<Directory /var/www/html>
    AllowOverride All
</Directory>
```
4. Restart Apache: `sudo systemctl restart apache2`

### Issue: Permission Denied Errors
**Solution:**
```bash
sudo chown -R www-data:www-data /var/www/html/lunch-management
sudo chmod -R 755 /var/www/html/lunch-management
sudo chmod -R 777 /var/www/html/lunch-management/api/logs
sudo chmod -R 777 /var/www/html/lunch-management/uploads
```

### Issue: CORS Errors
**Solution:**
Update CORS settings in `api/index.php`:
```php
header('Access-Control-Allow-Origin: https://your-domain.com');
```

### Issue: PHP Extensions Missing
**Solution:**
```bash
# Ubuntu/Debian
sudo apt-get install php-mysql php-mbstring php-json

# CentOS/RHEL
sudo yum install php-mysqlnd php-mbstring php-json

# Restart web server
sudo systemctl restart apache2
```

---

## 📊 Default Login Credentials

### Administrator
- **Username:** `admin`
- **Password:** `admin123`
- **Role:** Admin

⚠️ **IMPORTANT:** Change default password immediately after first login!

---

## 🚀 Going Live

### Pre-Launch Checklist

1. ✅ Database imported successfully
2. ✅ Configuration files updated
3. ✅ Security keys changed
4. ✅ HTTPS enabled
5. ✅ Default passwords changed
6. ✅ File permissions set
7. ✅ Error logging enabled
8. ✅ Backup system configured
9. ✅ Test all major features
10. ✅ Monitor logs for errors

### Performance Optimization

1. **Enable OpCache** (php.ini):
```ini
opcache.enable=1
opcache.memory_consumption=128
opcache.max_accelerated_files=10000
```

2. **Enable MySQL Query Cache**:
```sql
SET GLOBAL query_cache_size = 67108864;
```

3. **Use CDN** for static assets

4. **Enable Gzip Compression** (.htaccess):
```apache
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>
```

---

## 📞 Support & Contact

For technical support or questions:
- **Email:** support@yourcompany.com
- **Documentation:** https://docs.yourcompany.com
- **Issue Tracker:** https://github.com/yourcompany/issues

---

## 📝 License

Copyright © 2024 Your Company Name. All rights reserved.

---

**Version:** 1.0.0  
**Last Updated:** January 2024  
**Maintainer:** Development Team
