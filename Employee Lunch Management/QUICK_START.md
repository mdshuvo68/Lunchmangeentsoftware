# 🚀 QUICK START GUIDE
## Employee Lunch Management System

---

## ⚡ 5-Minute Setup

### Step 1: Extract Files
Place the folder in your web server directory:
- **XAMPP:** `C:\xampp\htdocs\lunch-management`
- **WAMP:** `C:\wamp\www\lunch-management`
- **Linux:** `/var/www/html/lunch-management`

### Step 2: Create Database
Open phpMyAdmin or MySQL command line:
```sql
CREATE DATABASE lunch_management;
```

### Step 3: Import Schema
In phpMyAdmin:
1. Select `lunch_management` database
2. Go to **Import** tab
3. Choose `database/schema.sql`
4. Click **Go**

### Step 4: Configure
Edit `api/config/config.php`:
```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');        // Your MySQL password
define('DB_NAME', 'lunch_management');
```

### Step 5: Verify Setup
Visit: `http://localhost/lunch-management/setup.php`

### Step 6: Launch
Visit: `http://localhost/lunch-management/`

**Login:**
- Username: `admin`
- Password: `admin123`

---

## 📂 Complete Project Structure

```
lunch-management/
│
├── 📄 index.html                      # Main application UI
├── 🎨 style.css                       # All styles (1179 lines)
├── ⚙️ script.js                        # Frontend logic (1119 lines)
├── 🔒 .htaccess                       # Apache configuration
├── 🔍 setup.php                       # Setup verification tool
├── 📖 README.md                       # Main documentation
├── 📘 INSTALLATION.md                 # Installation guide
│
├── 📁 api/                            # Backend PHP API
│   ├── 🌐 index.php                  # API router (194 lines)
│   │
│   ├── 📁 config/                    # Configuration
│   │   ├── config.php               # Main config (56 lines)
│   │   └── database.php             # DB connection (69 lines)
│   │
│   ├── 📁 controllers/               # Business logic
│   │   ├── AuthController.php       # Authentication
│   │   ├── EmployeeController.php   # Employee CRUD
│   │   ├── LunchEntryController.php # Lunch tracking
│   │   ├── DashboardController.php  # Dashboard stats
│   │   ├── ReportController.php     # Report generation
│   │   ├── SettingsController.php   # System settings
│   │   ├── DepartmentController.php # Departments
│   │   └── ChartController.php      # Analytics
│   │
│   ├── 📁 models/                    # Data models
│   │   ├── Employee.php
│   │   ├── LunchEntry.php
│   │   ├── MealRate.php
│   │   └── Settings.php
│   │
│   ├── 📁 utils/                     # Helper classes
│   │   ├── Response.php             # API responses (70 lines)
│   │   ├── Validator.php            # Input validation (132 lines)
│   │   └── Auth.php                 # JWT authentication (210 lines)
│   │
│   └── 📁 logs/                      # Log files
│       ├── error.log
│       └── db_error.log
│
├── 📁 database/                      # Database files
│   └── schema.sql                   # Complete schema (357 lines)
│
└── 📁 uploads/                       # User uploads
    └── .gitkeep
```

---

## 🔑 Key Features Summary

### ✅ Authentication
- JWT token-based
- Role-based access (Admin/Employee)
- Secure password hashing
- Session management

### ✅ Employee Management
- Add/Edit/Delete employees
- Department assignment
- Photo upload
- Status management
- Search & filter

### ✅ Lunch Tracking
- Daily entry marking
- Full/Half/None options
- Date-wise tracking
- Automatic calculations

### ✅ Reports & Analytics
- Monthly reports
- Employee-wise bills
- PDF export
- Excel export
- Interactive charts

### ✅ System Settings
- Company configuration
- Meal rate management
- Extra expenses
- System preferences

---

## 🗄️ Database Schema Overview

### Core Tables (9)
1. **users** - Authentication data
2. **employees** - Employee information
3. **departments** - Department data
4. **lunch_entries** - Daily lunch records
5. **meal_rates** - Rate history
6. **extra_expenses** - Monthly expenses
7. **system_settings** - Configuration
8. **locked_months** - Finalized months
9. **audit_logs** - Activity tracking

### Views (3)
- `v_employee_lunch_summary`
- `v_daily_lunch_stats`
- `v_monthly_expense_summary`

### Stored Procedures (2)
- `sp_calculate_employee_monthly_bill`
- `sp_get_monthly_report`

---

## 🔌 API Endpoints Quick Reference

### Authentication
```
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
```

### Employees
```
GET    /api/employees
GET    /api/employees/{id}
POST   /api/employees
PUT    /api/employees/{id}
DELETE /api/employees/{id}
```

### Lunch Entries
```
GET  /api/lunch-entries/date?date=YYYY-MM-DD
POST /api/lunch-entries/save-bulk
GET  /api/lunch-entries/month?year=YYYY&month=MM
```

### Dashboard
```
GET /api/dashboard/stats
GET /api/dashboard/recent-entries
GET /api/dashboard/missed-lunch?date=YYYY-MM-DD
```

### Reports
```
GET /api/reports/monthly?year=YYYY&month=MM
GET /api/reports/employee?employee_id=X&year=YYYY&month=MM
```

### Settings
```
GET /api/settings
GET /api/settings/meal-rate
PUT /api/settings/meal-rate
GET /api/settings/expenses?year=YYYY&month=MM
PUT /api/settings/expenses
```

### Charts
```
GET /api/charts/lunch-trend
GET /api/charts/department-distribution
GET /api/charts/cost-breakdown?year=YYYY&month=MM
GET /api/charts/daily-stats?year=YYYY&month=MM
```

---

## 🛡️ Security Features

✅ **Password Security**
- bcrypt hashing
- Password pepper
- Secure storage

✅ **Authentication**
- JWT tokens
- Token expiration
- Secure sessions

✅ **Input Protection**
- SQL injection prevention (PDO)
- XSS protection
- Input sanitization
- Server-side validation

✅ **Access Control**
- Role-based permissions
- Route protection
- API authentication

✅ **Security Headers**
- X-Frame-Options
- X-Content-Type-Options
- X-XSS-Protection
- Referrer-Policy

---

## 📊 Technology Stack

### Frontend
- HTML5
- CSS3 (Grid, Flexbox, Animations)
- JavaScript ES6+
- Chart.js 4.x
- Font Awesome 6.x
- jsPDF
- SheetJS

### Backend
- PHP 7.4+
- MySQL 5.7+
- PDO
- JWT
- RESTful API

### Architecture
- MVC Pattern
- Singleton Pattern
- RESTful design
- Clean code principles

---

## 🎯 Production Checklist

Before going live:

1. ✅ Import database schema
2. ✅ Update `api/config/config.php`
3. ✅ Change `JWT_SECRET_KEY`
4. ✅ Change `PASSWORD_PEPPER`
5. ✅ Set `APP_ENV` to 'production'
6. ✅ Change default admin password
7. ✅ Enable HTTPS
8. ✅ Set proper file permissions
9. ✅ Configure backups
10. ✅ Test all features
11. ✅ Monitor error logs

---

## 🆘 Troubleshooting

### Database Connection Error
```bash
# Check MySQL is running
systemctl status mysql

# Test connection
mysql -u root -p -e "SELECT 1"
```

### API 404 Errors
```bash
# Enable mod_rewrite
sudo a2enmod rewrite

# Restart Apache
sudo systemctl restart apache2
```

### Permission Errors
```bash
# Set permissions
chmod -R 755 /path/to/project
chmod -R 777 /path/to/project/api/logs
chmod -R 777 /path/to/project/uploads
```

---

## 📞 Support Resources

- **Setup Verification:** `/setup.php`
- **Main Docs:** `README.md`
- **Installation Guide:** `INSTALLATION.md`
- **Database Schema:** `database/schema.sql`

---

## 📈 Performance Tips

1. **Enable OpCache** (php.ini):
```ini
opcache.enable=1
opcache.memory_consumption=128
```

2. **Enable Query Cache**:
```sql
SET GLOBAL query_cache_size = 67108864;
```

3. **Use CDN** for external libraries

4. **Enable Gzip** compression (already in .htaccess)

---

## 🔄 Backup Commands

### Database Backup
```bash
mysqldump -u root -p lunch_management > backup.sql
```

### Restore Database
```bash
mysql -u root -p lunch_management < backup.sql
```

### Automated Daily Backup (Linux)
```bash
# Add to crontab
0 2 * * * mysqldump -u root -pYOUR_PASSWORD lunch_management > /backups/lunch_$(date +\%Y\%m\%d).sql
```

---

## 🎓 Learning Resources

### Understanding the Code
1. **Frontend:** Check `script.js` - DataManager class
2. **Backend:** Check `api/index.php` - Routing
3. **Database:** Check `database/schema.sql` - Schema
4. **API:** Check `api/controllers/` - Logic

### Key Files to Understand
- `api/config/config.php` - Configuration
- `api/utils/Auth.php` - Authentication
- `api/utils/Validator.php` - Validation
- `script.js` - Frontend logic

---

## ✨ Features by User Role

### Admin Features
- ✅ Full dashboard access
- ✅ Employee management
- ✅ Daily lunch entry
- ✅ Meal rate configuration
- ✅ Monthly reports
- ✅ Analytics & charts
- ✅ System settings
- ✅ Export (PDF/Excel)

### Employee Features
- ✅ View personal lunch bill
- ✅ View lunch history
- ✅ Month-wise breakdown
- ✅ Personal statistics

---

## 🚀 Ready to Go!

Your system is now fully configured and ready for production use!

**Next Steps:**
1. Run setup verification: `http://localhost/lunch-management/setup.php`
2. Launch application: `http://localhost/lunch-management/`
3. Login with admin credentials
4. Add your first employee
5. Start tracking lunch!

---

**Need Help?** Check `INSTALLATION.md` for detailed guide.

**Version:** 1.0.0 | **Last Updated:** January 2024
