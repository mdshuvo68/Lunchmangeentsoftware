# Employee Lunch Management System

A comprehensive, professional web-based system for managing employee lunch tracking, billing, and reporting in offices, factories, and IT companies.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![PHP](https://img.shields.io/badge/PHP-7.4%2B-purple)
![MySQL](https://img.shields.io/badge/MySQL-5.7%2B-orange)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### 🔐 **Authentication & Authorization**
- Secure login system with JWT tokens
- Role-based access (Admin/Employee)
- Password encryption with bcrypt
- Session management
- Show/hide password functionality

### 📊 **Dashboard**
- Real-time statistics cards
- Total employees count
- Today's lunch count
- Monthly lunch tracking
- Per meal rate display
- Total monthly cost calculation
- Recent entries feed
- Missed lunch alerts

### 👥 **Employee Management**
- Add, edit, delete employees
- Employee profiles with photos
- Department assignment
- Status management (Active/Inactive)
- Search and filter capabilities
- Bulk operations support

### 🍽️ **Daily Lunch Entry**
- Date-wise lunch marking
- Three status options: Full, Half, None
- Visual employee cards
- Quick entry interface
- Automatic calculations
- Historical tracking

### 💰 **Meal Rate & Expenses**
- Configurable meal rates
- Extra expense tracking
  - Rice cost
  - Gas expenses
  - Cook salary
  - Guest meals
  - Other expenses
- Historical rate tracking

### 📈 **Reports & Analytics**
- Monthly reports with breakdowns
- Employee-wise calculations
- Department summaries
- Export to PDF
- Export to Excel
- Print-friendly format
- Date range filtering

### 📉 **Charts & Visualizations**
- Lunch trend analysis (Line chart)
- Department distribution (Pie chart)
- Cost breakdown (Bar chart)
- Daily statistics (Bar chart)
- Interactive Chart.js graphs

### ⚙️ **System Settings**
- Company information
- Logo management
- Currency configuration
- Working days setup
- Theme preferences
- System parameters

### 🎨 **Modern UI/UX**
- Responsive design (mobile/tablet/desktop)
- Light/Dark mode toggle
- Smooth animations
- Professional color scheme
- Intuitive navigation
- Loading states
- Empty states
- Status badges

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Structure
- **CSS3** - Modern styling with CSS Grid & Flexbox
- **JavaScript (ES6+)** - Interactive functionality
- **Chart.js** - Data visualization
- **Font Awesome** - Icons
- **jsPDF** - PDF generation
- **SheetJS** - Excel export

### Backend
- **PHP 7.4+** - Server-side logic
- **MySQL 5.7+** - Database
- **PDO** - Database abstraction
- **JWT** - Authentication tokens
- **RESTful API** - Clean architecture

### Architecture
- **MVC Pattern** - Organized code structure
- **Singleton Pattern** - Database connection
- **RESTful API** - Standardized endpoints
- **JSON** - Data exchange format

## 🚀 Quick Start

### Prerequisites
```bash
# Required
- Web server (Apache/Nginx)
- PHP 7.4 or higher
- MySQL 5.7 or higher
- Web browser (Chrome, Firefox, Edge)
```

### Installation (5 Minutes)

1. **Extract Files**
```bash
# Extract to your web root
# XAMPP: C:\xampp\htdocs\lunch-management
# WAMP: C:\wamp\www\lunch-management
# Linux: /var/www/html/lunch-management
```

2. **Import Database**
```bash
# Using MySQL command line
mysql -u root -p
CREATE DATABASE lunch_management;
USE lunch_management;
SOURCE database/schema.sql;
```

3. **Configure Database**
Edit `api/config/config.php`:
```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'lunch_management');
define('DB_USER', 'root');
define('DB_PASS', '');
```

4. **Access Application**
```
http://localhost/lunch-management
```

5. **Login**
```
Username: admin
Password: admin123
```

## 📖 Documentation

- **[Installation Guide](INSTALLATION.md)** - Complete setup instructions
- **[API Documentation](docs/API_DOCUMENTATION.md)** - API endpoints reference
- **[User Guide](docs/USER_GUIDE.md)** - How to use the system
- **[Database Schema](database/schema.sql)** - Database structure

## 🏗️ Project Structure

```
lunch-management/
│
├── index.html              # Main application
├── style.css              # Styles
├── script.js              # Frontend logic
│
├── api/                   # Backend API
│   ├── index.php         # API router
│   ├── config/           # Configuration
│   ├── controllers/      # Business logic
│   ├── models/           # Data models
│   ├── utils/            # Helper classes
│   └── logs/             # Log files
│
├── database/             # Database files
│   └── schema.sql       # DB schema
│
├── uploads/              # User uploads
└── docs/                 # Documentation
```

## 🔌 API Endpoints

### Authentication
```http
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me
```

### Employees
```http
GET    /api/employees
GET    /api/employees/{id}
POST   /api/employees
PUT    /api/employees/{id}
DELETE /api/employees/{id}
```

### Lunch Entries
```http
GET    /api/lunch-entries/date?date=YYYY-MM-DD
POST   /api/lunch-entries/save-bulk
GET    /api/lunch-entries/month?year=YYYY&month=MM
```

### Dashboard
```http
GET    /api/dashboard/stats
GET    /api/dashboard/recent-entries
GET    /api/dashboard/missed-lunch
```

### Reports
```http
GET    /api/reports/monthly?year=YYYY&month=MM
GET    /api/reports/employee?employee_id=ID&year=YYYY&month=MM
```

## 🔒 Security Features

✅ Password hashing with bcrypt  
✅ JWT token authentication  
✅ SQL injection prevention (PDO prepared statements)  
✅ XSS protection (input sanitization)  
✅ CSRF protection  
✅ Role-based access control  
✅ Secure session management  
✅ Input validation  
✅ Error logging  
✅ HTTPS ready  

## 🎯 Use Cases

### Office Environment
- Track employee lunch consumption
- Calculate individual bills
- Manage mess expenses
- Generate monthly reports

### Factory/Manufacturing
- Manage canteen operations
- Track worker meal counts
- Calculate subsidized meal costs
- Department-wise analysis

### IT Companies
- Monitor team lunch patterns
- Budget tracking
- Expense allocation
- Employee self-service portal

## 📱 Responsive Design

- ✅ Desktop (1920x1080+)
- ✅ Laptop (1366x768)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667)

## 🌐 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+

## 📊 Database Schema

### Tables
- `users` - User authentication
- `employees` - Employee information
- `departments` - Department data
- `lunch_entries` - Daily lunch records
- `meal_rates` - Rate history
- `extra_expenses` - Monthly expenses
- `system_settings` - Configuration
- `locked_months` - Finalized months
- `audit_logs` - Activity logs

### Views
- `v_employee_lunch_summary` - Employee summaries
- `v_daily_lunch_stats` - Daily statistics
- `v_monthly_expense_summary` - Expense summaries

### Stored Procedures
- `sp_calculate_employee_monthly_bill` - Bill calculation
- `sp_get_monthly_report` - Report generation

## 🔧 Configuration

### Environment Settings
```php
// Development
define('APP_ENV', 'development');

// Production
define('APP_ENV', 'production');
```

### Security Keys
```php
// Generate strong random keys
define('JWT_SECRET_KEY', 'your-secret-key');
define('PASSWORD_PEPPER', 'your-pepper-salt');
```

### Database
```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'lunch_management');
define('DB_USER', 'your_username');
define('DB_PASS', 'your_password');
```

## 🐛 Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check credentials in config.php
- Ensure database exists

### API 404 Error
- Enable mod_rewrite
- Check .htaccess file
- Verify AllowOverride All

### Permission Denied
```bash
chmod -R 755 /path/to/project
chmod -R 777 /path/to/project/api/logs
chmod -R 777 /path/to/project/uploads
```

## 📞 Support

For issues, questions, or contributions:
- **Email:** support@yourcompany.com
- **GitHub:** https://github.com/yourcompany/lunch-management
- **Documentation:** https://docs.yourcompany.com

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Font Awesome for icons
- Chart.js for visualizations
- jsPDF for PDF generation
- SheetJS for Excel export

## 🔄 Version History

### Version 1.0.0 (2024-01)
- Initial release
- Complete feature set
- Production ready
- Full documentation

## 👥 Authors

**Development Team**
- Full-stack development
- Database design
- UI/UX design
- Documentation

## 🚀 Deployment

### Production Deployment Checklist

1. ✅ Update database credentials
2. ✅ Change security keys
3. ✅ Set APP_ENV to 'production'
4. ✅ Enable HTTPS
5. ✅ Configure backup system
6. ✅ Set proper file permissions
7. ✅ Test all features
8. ✅ Monitor error logs

### Recommended Hosting
- **Shared Hosting:** Any PHP/MySQL hosting
- **VPS:** DigitalOcean, Linode, AWS EC2
- **Cloud:** AWS, Google Cloud, Azure

## 📈 Future Enhancements

- [ ] Mobile app (iOS/Android)
- [ ] Email notifications
- [ ] SMS alerts
- [ ] Advanced analytics
- [ ] Multi-location support
- [ ] Integration with HR systems
- [ ] Barcode/QR code scanning
- [ ] Biometric integration

---

**Made with ❤️ for efficient lunch management**

**⭐ If you find this useful, please star the repository!**
