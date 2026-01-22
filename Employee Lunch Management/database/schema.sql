-- ============================================
-- Employee Lunch Management System Database
-- Version: 1.0
-- Author: System Administrator
-- ============================================

-- Drop database if exists (CAUTION: Use only for fresh installation)
-- DROP DATABASE IF EXISTS lunch_management;

-- Create database
CREATE DATABASE IF NOT EXISTS lunch_management 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE lunch_management;

-- ============================================
-- Table: users
-- Purpose: Store user authentication data
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'employee') NOT NULL DEFAULT 'employee',
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    is_active TINYINT(1) DEFAULT 1,
    last_login DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_role (role),
    INDEX idx_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: departments
-- Purpose: Store department information
-- ============================================
CREATE TABLE IF NOT EXISTS departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: employees
-- Purpose: Store employee information
-- ============================================
CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    employee_id VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    department_id INT,
    photo_url VARCHAR(255),
    phone VARCHAR(20),
    joining_date DATE,
    status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL,
    INDEX idx_employee_id (employee_id),
    INDEX idx_status (status),
    INDEX idx_department (department_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: lunch_entries
-- Purpose: Store daily lunch records
-- ============================================
CREATE TABLE IF NOT EXISTS lunch_entries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    entry_date DATE NOT NULL,
    lunch_status ENUM('full', 'half', 'none') NOT NULL DEFAULT 'none',
    remarks TEXT,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
    UNIQUE KEY unique_employee_date (employee_id, entry_date),
    INDEX idx_date (entry_date),
    INDEX idx_status (lunch_status),
    INDEX idx_employee_date (employee_id, entry_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: meal_rates
-- Purpose: Store meal rate history
-- ============================================
CREATE TABLE IF NOT EXISTS meal_rates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    rate DECIMAL(10, 2) NOT NULL,
    effective_from DATE NOT NULL,
    effective_to DATE,
    is_active TINYINT(1) DEFAULT 1,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_effective_dates (effective_from, effective_to),
    INDEX idx_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: extra_expenses
-- Purpose: Store monthly extra expenses
-- ============================================
CREATE TABLE IF NOT EXISTS extra_expenses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    year INT NOT NULL,
    month INT NOT NULL,
    expense_type ENUM('rice', 'gas', 'cook', 'guest', 'other') NOT NULL,
    amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    description TEXT,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
    UNIQUE KEY unique_year_month_type (year, month, expense_type),
    INDEX idx_year_month (year, month)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: system_settings
-- Purpose: Store application configuration
-- ============================================
CREATE TABLE IF NOT EXISTS system_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    setting_type VARCHAR(50) DEFAULT 'string',
    description TEXT,
    updated_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_key (setting_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: locked_months
-- Purpose: Store locked months that cannot be edited
-- ============================================
CREATE TABLE IF NOT EXISTS locked_months (
    id INT AUTO_INCREMENT PRIMARY KEY,
    year INT NOT NULL,
    month INT NOT NULL,
    locked_by INT,
    locked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    remarks TEXT,
    FOREIGN KEY (locked_by) REFERENCES users(id) ON DELETE SET NULL,
    UNIQUE KEY unique_year_month (year, month),
    INDEX idx_year_month (year, month)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: audit_logs
-- Purpose: Store system activity logs
-- ============================================
CREATE TABLE IF NOT EXISTS audit_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    action VARCHAR(100) NOT NULL,
    table_name VARCHAR(100),
    record_id INT,
    old_value TEXT,
    new_value TEXT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user (user_id),
    INDEX idx_action (action),
    INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Insert default data
-- ============================================

-- Insert default admin user (password: admin123)
INSERT INTO users (username, password_hash, role, full_name, email, is_active) VALUES
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 'System Administrator', 'admin@company.com', 1);

-- Insert default departments
INSERT INTO departments (name, description, is_active) VALUES
('IT', 'Information Technology', 1),
('HR', 'Human Resources', 1),
('Sales', 'Sales and Marketing', 1),
('Finance', 'Finance and Accounting', 1),
('Operations', 'Operations Management', 1);

-- Insert default meal rate
INSERT INTO meal_rates (rate, effective_from, is_active, created_by) VALUES
(50.00, CURDATE(), 1, 1);

-- Insert default system settings
INSERT INTO system_settings (setting_key, setting_value, setting_type, description) VALUES
('company_name', 'Lunch Management System', 'string', 'Company name displayed in the application'),
('company_logo', 'https://via.placeholder.com/80', 'string', 'Company logo URL'),
('currency_symbol', '৳', 'string', 'Currency symbol used in the application'),
('working_days', '6', 'integer', 'Working days per week'),
('default_theme', 'light', 'string', 'Default application theme'),
('date_format', 'Y-m-d', 'string', 'Date format used in the application'),
('timezone', 'Asia/Dhaka', 'string', 'Application timezone'),
('records_per_page', '25', 'integer', 'Number of records per page in tables');

-- ============================================
-- Create Views for reporting
-- ============================================

-- View: Employee lunch summary
CREATE OR REPLACE VIEW v_employee_lunch_summary AS
SELECT 
    e.id AS employee_id,
    e.employee_id AS emp_code,
    e.full_name,
    d.name AS department,
    YEAR(le.entry_date) AS year,
    MONTH(le.entry_date) AS month,
    SUM(CASE WHEN le.lunch_status = 'full' THEN 1 ELSE 0 END) AS full_lunch_count,
    SUM(CASE WHEN le.lunch_status = 'half' THEN 0.5 ELSE 0 END) AS half_lunch_count,
    SUM(CASE 
        WHEN le.lunch_status = 'full' THEN 1 
        WHEN le.lunch_status = 'half' THEN 0.5 
        ELSE 0 
    END) AS total_lunch_count
FROM employees e
LEFT JOIN departments d ON e.department_id = d.id
LEFT JOIN lunch_entries le ON e.id = le.employee_id
WHERE e.status = 'active'
GROUP BY e.id, e.employee_id, e.full_name, d.name, YEAR(le.entry_date), MONTH(le.entry_date);

-- View: Daily lunch statistics
CREATE OR REPLACE VIEW v_daily_lunch_stats AS
SELECT 
    le.entry_date,
    COUNT(DISTINCT le.employee_id) AS total_employees,
    SUM(CASE WHEN le.lunch_status = 'full' THEN 1 ELSE 0 END) AS full_lunch,
    SUM(CASE WHEN le.lunch_status = 'half' THEN 1 ELSE 0 END) AS half_lunch,
    SUM(CASE 
        WHEN le.lunch_status = 'full' THEN 1 
        WHEN le.lunch_status = 'half' THEN 0.5 
        ELSE 0 
    END) AS total_lunch_count
FROM lunch_entries le
WHERE le.lunch_status != 'none'
GROUP BY le.entry_date
ORDER BY le.entry_date DESC;

-- View: Monthly expense summary
CREATE OR REPLACE VIEW v_monthly_expense_summary AS
SELECT 
    year,
    month,
    SUM(CASE WHEN expense_type = 'rice' THEN amount ELSE 0 END) AS rice_cost,
    SUM(CASE WHEN expense_type = 'gas' THEN amount ELSE 0 END) AS gas_cost,
    SUM(CASE WHEN expense_type = 'cook' THEN amount ELSE 0 END) AS cook_cost,
    SUM(CASE WHEN expense_type = 'guest' THEN amount ELSE 0 END) AS guest_cost,
    SUM(CASE WHEN expense_type = 'other' THEN amount ELSE 0 END) AS other_cost,
    SUM(amount) AS total_extra_expenses
FROM extra_expenses
GROUP BY year, month;

-- ============================================
-- Stored Procedures
-- ============================================

DELIMITER //

-- Procedure: Calculate monthly bill for an employee
CREATE PROCEDURE sp_calculate_employee_monthly_bill(
    IN p_employee_id INT,
    IN p_year INT,
    IN p_month INT,
    OUT p_lunch_count DECIMAL(10,2),
    OUT p_meal_rate DECIMAL(10,2),
    OUT p_total_bill DECIMAL(10,2)
)
BEGIN
    -- Get lunch count
    SELECT 
        SUM(CASE 
            WHEN lunch_status = 'full' THEN 1 
            WHEN lunch_status = 'half' THEN 0.5 
            ELSE 0 
        END) INTO p_lunch_count
    FROM lunch_entries
    WHERE employee_id = p_employee_id
        AND YEAR(entry_date) = p_year
        AND MONTH(entry_date) = p_month;
    
    -- Get current meal rate
    SELECT rate INTO p_meal_rate
    FROM meal_rates
    WHERE is_active = 1
    ORDER BY effective_from DESC
    LIMIT 1;
    
    -- Calculate total bill
    SET p_total_bill = IFNULL(p_lunch_count, 0) * IFNULL(p_meal_rate, 0);
END //

-- Procedure: Get monthly report
CREATE PROCEDURE sp_get_monthly_report(
    IN p_year INT,
    IN p_month INT
)
BEGIN
    SELECT 
        e.employee_id AS emp_code,
        e.full_name,
        d.name AS department,
        SUM(CASE WHEN le.lunch_status = 'full' THEN 1 ELSE 0 END) AS full_lunch,
        SUM(CASE WHEN le.lunch_status = 'half' THEN 1 ELSE 0 END) AS half_lunch,
        SUM(CASE 
            WHEN le.lunch_status = 'full' THEN 1 
            WHEN le.lunch_status = 'half' THEN 0.5 
            ELSE 0 
        END) AS total_count,
        (SELECT rate FROM meal_rates WHERE is_active = 1 ORDER BY effective_from DESC LIMIT 1) AS meal_rate,
        SUM(CASE 
            WHEN le.lunch_status = 'full' THEN 1 
            WHEN le.lunch_status = 'half' THEN 0.5 
            ELSE 0 
        END) * (SELECT rate FROM meal_rates WHERE is_active = 1 ORDER BY effective_from DESC LIMIT 1) AS amount
    FROM employees e
    LEFT JOIN departments d ON e.department_id = d.id
    LEFT JOIN lunch_entries le ON e.id = le.employee_id 
        AND YEAR(le.entry_date) = p_year 
        AND MONTH(le.entry_date) = p_month
    WHERE e.status = 'active'
    GROUP BY e.id, e.employee_id, e.full_name, d.name
    ORDER BY e.employee_id;
END //

DELIMITER ;

-- ============================================
-- Grant privileges (adjust as needed)
-- ============================================
-- GRANT ALL PRIVILEGES ON lunch_management.* TO 'lunch_user'@'localhost' IDENTIFIED BY 'secure_password';
-- FLUSH PRIVILEGES;

-- ============================================
-- Database setup complete
-- ============================================
