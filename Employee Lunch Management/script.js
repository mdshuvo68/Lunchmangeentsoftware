// ===== Data Storage & State Management =====
class DataManager {
    constructor() {
        this.initializeData();
    }

    initializeData() {
        // Initialize default data if not exists
        if (!localStorage.getItem('lunchSystem')) {
            const defaultData = {
                users: [
                    { id: 'admin', username: 'admin', password: 'admin123', role: 'admin', name: 'Admin User' }
                ],
                employees: [],
                lunchEntries: {},
                mealRate: 50,
                extraExpenses: {
                    rice: 0,
                    gas: 0,
                    cook: 0,
                    guest: 0,
                    other: 0
                },
                settings: {
                    companyName: 'Lunch Manager',
                    logoUrl: 'https://via.placeholder.com/80',
                    currency: '৳',
                    workingDays: 6,
                    theme: 'light',
                    dateFormat: 'dd/mm/yyyy'
                },
                lockedMonths: []
            };
            this.saveData(defaultData);
        }
    }

    getData() {
        return JSON.parse(localStorage.getItem('lunchSystem'));
    }

    saveData(data) {
        localStorage.setItem('lunchSystem', JSON.stringify(data));
    }

    // Employee operations
    getEmployees() {
        return this.getData().employees || [];
    }

    addEmployee(employee) {
        const data = this.getData();
        employee.id = 'EMP' + Date.now();
        employee.createdAt = new Date().toISOString();
        data.employees.push(employee);
        
        // Add user account for employee
        data.users.push({
            id: employee.empId,
            username: employee.empId,
            password: employee.password,
            role: 'employee',
            name: employee.name,
            employeeId: employee.id
        });
        
        this.saveData(data);
        return employee;
    }

    updateEmployee(id, updates) {
        const data = this.getData();
        const index = data.employees.findIndex(e => e.id === id);
        if (index !== -1) {
            data.employees[index] = { ...data.employees[index], ...updates };
            
            // Update user account
            const userIndex = data.users.findIndex(u => u.employeeId === id);
            if (userIndex !== -1) {
                data.users[userIndex].username = updates.empId;
                data.users[userIndex].name = updates.name;
                if (updates.password) {
                    data.users[userIndex].password = updates.password;
                }
            }
            
            this.saveData(data);
            return true;
        }
        return false;
    }

    deleteEmployee(id) {
        const data = this.getData();
        data.employees = data.employees.filter(e => e.id !== id);
        data.users = data.users.filter(u => u.employeeId !== id);
        this.saveData(data);
    }

    // Lunch entry operations
    saveLunchEntry(date, entries) {
        const data = this.getData();
        if (!data.lunchEntries) data.lunchEntries = {};
        data.lunchEntries[date] = entries;
        this.saveData(data);
    }

    getLunchEntry(date) {
        const data = this.getData();
        return data.lunchEntries[date] || {};
    }

    getLunchEntriesForMonth(year, month) {
        const data = this.getData();
        const entries = {};
        const prefix = `${year}-${String(month).padStart(2, '0')}`;
        
        Object.keys(data.lunchEntries).forEach(date => {
            if (date.startsWith(prefix)) {
                entries[date] = data.lunchEntries[date];
            }
        });
        
        return entries;
    }

    // Settings operations
    getSettings() {
        return this.getData().settings;
    }

    updateSettings(updates) {
        const data = this.getData();
        data.settings = { ...data.settings, ...updates };
        this.saveData(data);
    }

    getMealRate() {
        return this.getData().mealRate || 50;
    }

    setMealRate(rate) {
        const data = this.getData();
        data.mealRate = parseFloat(rate);
        this.saveData(data);
    }

    getExtraExpenses() {
        return this.getData().extraExpenses || {};
    }

    setExtraExpenses(expenses) {
        const data = this.getData();
        data.extraExpenses = expenses;
        this.saveData(data);
    }

    // Authentication
    authenticateUser(username, password, role) {
        const users = this.getData().users;
        return users.find(u => 
            u.username === username && 
            u.password === password && 
            u.role === role
        );
    }
}

// ===== Application Controller =====
class LunchManagementApp {
    constructor() {
        this.dataManager = new DataManager();
        this.currentUser = null;
        this.currentPage = 'dashboard';
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateCurrentDate();
        
        // Check if user is logged in
        const savedUser = sessionStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.showMainApp();
        } else {
            this.showLoginPage();
        }
    }

    setupEventListeners() {
        // Login
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('togglePassword').addEventListener('click', () => this.togglePassword());
        
        // Logout
        document.getElementById('logoutBtn').addEventListener('click', () => this.handleLogout());
        
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => this.handleNavigation(e));
        });
        
        // Mobile menu
        document.getElementById('mobileMenuToggle').addEventListener('click', () => this.toggleMobileMenu());
        
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
        
        // Employee management
        document.getElementById('addEmployeeBtn').addEventListener('click', () => this.openEmployeeModal());
        document.getElementById('closeEmployeeModal').addEventListener('click', () => this.closeEmployeeModal());
        document.getElementById('cancelEmployeeBtn').addEventListener('click', () => this.closeEmployeeModal());
        document.getElementById('employeeForm').addEventListener('submit', (e) => this.handleEmployeeSubmit(e));
        document.getElementById('employeeSearch').addEventListener('input', (e) => this.filterEmployees());
        document.getElementById('departmentFilter').addEventListener('change', () => this.filterEmployees());
        document.getElementById('statusFilter').addEventListener('change', () => this.filterEmployees());
        
        // Lunch entry
        document.getElementById('lunchEntryDate').addEventListener('change', () => this.loadLunchEntry());
        document.getElementById('saveLunchEntry').addEventListener('click', () => this.saveLunchEntries());
        
        // Meal rate
        document.getElementById('mealRateForm').addEventListener('submit', (e) => this.handleMealRateSubmit(e));
        document.getElementById('extraExpensesForm').addEventListener('submit', (e) => this.handleExpensesSubmit(e));
        
        // Reports
        document.getElementById('reportMonth').addEventListener('change', () => this.generateReport());
        document.getElementById('exportPDF').addEventListener('click', () => this.exportToPDF());
        document.getElementById('exportExcel').addEventListener('click', () => this.exportToExcel());
        document.getElementById('printReport').addEventListener('click', () => this.printReport());
        
        // Settings
        document.getElementById('companyInfoForm').addEventListener('submit', (e) => this.handleCompanyInfoSubmit(e));
        document.getElementById('systemConfigForm').addEventListener('submit', (e) => this.handleSystemConfigSubmit(e));
        
        // Employee self-service
        document.getElementById('empHistoryMonth')?.addEventListener('change', () => this.loadEmployeeHistory());
        
        // Set today's date as default
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('lunchEntryDate').value = today;
        
        const currentMonth = today.substring(0, 7);
        document.getElementById('reportMonth').value = currentMonth;
        if (document.getElementById('empHistoryMonth')) {
            document.getElementById('empHistoryMonth').value = currentMonth;
        }
    }

    // Authentication methods
    handleLogin(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const role = document.getElementById('userRole').value;
        
        const user = this.dataManager.authenticateUser(username, password, role);
        
        if (user) {
            this.currentUser = user;
            sessionStorage.setItem('currentUser', JSON.stringify(user));
            this.showMainApp();
        } else {
            alert('Invalid credentials. Please try again.');
        }
    }

    handleLogout() {
        if (confirm('Are you sure you want to logout?')) {
            this.currentUser = null;
            sessionStorage.removeItem('currentUser');
            this.showLoginPage();
        }
    }

    togglePassword() {
        const passwordInput = document.getElementById('password');
        const toggleBtn = document.getElementById('togglePassword');
        
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i>';
        } else {
            passwordInput.type = 'password';
            toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
        }
    }

    showLoginPage() {
        document.getElementById('loginPage').style.display = 'flex';
        document.getElementById('mainApp').style.display = 'none';
    }

    showMainApp() {
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('mainApp').style.display = 'flex';
        
        this.updateUserInfo();
        this.loadSettings();
        
        if (this.currentUser.role === 'admin') {
            this.showAdminMenu();
            this.loadDashboard();
            this.loadEmployees();
            this.loadLunchEntry();
            this.loadMealRateSettings();
        } else {
            this.showEmployeeMenu();
            this.loadEmployeeDashboard();
        }
    }

    showAdminMenu() {
        document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'block');
        document.querySelectorAll('.employee-only').forEach(el => el.style.display = 'none');
    }

    showEmployeeMenu() {
        document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.employee-only').forEach(el => el.style.display = 'block');
        
        // Navigate to employee page
        this.navigateToPage('myLunch');
    }

    updateUserInfo() {
        document.getElementById('currentUserName').textContent = this.currentUser.name;
        document.getElementById('currentUserRole').textContent = 
            this.currentUser.role === 'admin' ? 'Administrator' : 'Employee';
    }

    // Navigation
    handleNavigation(e) {
        e.preventDefault();
        const page = e.currentTarget.dataset.page;
        this.navigateToPage(page);
    }

    navigateToPage(page) {
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === page) {
                link.classList.add('active');
            }
        });
        
        // Update page content
        document.querySelectorAll('.page-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const pageElement = document.getElementById(page + 'Page');
        if (pageElement) {
            pageElement.classList.add('active');
        }
        
        // Update page title
        const titles = {
            dashboard: 'Dashboard',
            employees: 'Employee Management',
            lunchEntry: 'Daily Lunch Entry',
            mealRate: 'Meal Rate & Expenses',
            reports: 'Monthly Reports',
            charts: 'Analytics',
            settings: 'Settings',
            myLunch: 'My Lunch Bill',
            myHistory: 'My Lunch History'
        };
        
        document.getElementById('pageTitle').textContent = titles[page] || 'Dashboard';
        
        // Load page-specific data
        if (page === 'charts') {
            this.loadCharts();
        } else if (page === 'reports') {
            this.generateReport();
        } else if (page === 'myLunch') {
            this.loadEmployeeDashboard();
        } else if (page === 'myHistory') {
            this.loadEmployeeHistory();
        }
        
        this.currentPage = page;
    }

    toggleMobileMenu() {
        document.getElementById('sidebar').classList.toggle('mobile-open');
    }

    // Dashboard
    loadDashboard() {
        const employees = this.dataManager.getEmployees();
        const activeEmployees = employees.filter(e => e.status === 'active');
        const today = new Date().toISOString().split('T')[0];
        const todayEntries = this.dataManager.getLunchEntry(today);
        
        // Calculate today's lunch
        let todayLunchCount = 0;
        Object.values(todayEntries).forEach(status => {
            if (status === 'full') todayLunchCount += 1;
            else if (status === 'half') todayLunchCount += 0.5;
        });
        
        // Calculate monthly lunch
        const now = new Date();
        const monthEntries = this.dataManager.getLunchEntriesForMonth(now.getFullYear(), now.getMonth() + 1);
        let monthlyLunchCount = 0;
        
        Object.values(monthEntries).forEach(dayEntries => {
            Object.values(dayEntries).forEach(status => {
                if (status === 'full') monthlyLunchCount += 1;
                else if (status === 'half') monthlyLunchCount += 0.5;
            });
        });
        
        const mealRate = this.dataManager.getMealRate();
        const totalMonthlyCost = monthlyLunchCount * mealRate;
        
        // Update stats
        document.getElementById('totalEmployees').textContent = activeEmployees.length;
        document.getElementById('todayLunch').textContent = todayLunchCount;
        document.getElementById('monthlyLunch').textContent = monthlyLunchCount;
        document.getElementById('perMealRate').textContent = `৳${mealRate}`;
        document.getElementById('totalMonthlyCost').textContent = `৳${totalMonthlyCost.toFixed(2)}`;
        
        // Update recent entries
        this.loadRecentEntries();
        this.loadMissedLunch(today, activeEmployees, todayEntries);
    }

    loadRecentEntries() {
        const container = document.getElementById('recentEntries');
        const allEntries = this.dataManager.getData().lunchEntries;
        const dates = Object.keys(allEntries).sort().reverse().slice(0, 5);
        
        if (dates.length === 0) {
            container.innerHTML = '<p class="empty-state">No recent entries</p>';
            return;
        }
        
        let html = '<div style="display: flex; flex-direction: column; gap: 10px;">';
        dates.forEach(date => {
            const entries = allEntries[date];
            const count = Object.values(entries).filter(s => s !== 'none').length;
            html += `
                <div style="display: flex; justify-content: space-between; padding: 10px; background: var(--bg-secondary); border-radius: 8px;">
                    <span>${this.formatDate(date)}</span>
                    <strong>${count} lunches</strong>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    }

    loadMissedLunch(date, employees, entries) {
        const container = document.getElementById('missedLunch');
        const missed = employees.filter(emp => !entries[emp.id] || entries[emp.id] === 'none');
        
        if (missed.length === 0) {
            container.innerHTML = '<p class="empty-state">All employees marked</p>';
            return;
        }
        
        let html = '<div style="display: flex; flex-direction: column; gap: 8px;">';
        missed.forEach(emp => {
            html += `
                <div style="padding: 8px; background: rgba(239, 68, 68, 0.1); border-radius: 6px; color: var(--danger-color);">
                    <i class="fas fa-exclamation-circle"></i> ${emp.name} (${emp.empId})
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    }

    // Employee Management
    loadEmployees() {
        const employees = this.dataManager.getEmployees();
        this.renderEmployeeTable(employees);
        this.populateDepartmentFilter(employees);
    }

    renderEmployeeTable(employees) {
        const tbody = document.getElementById('employeeTableBody');
        
        if (employees.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No employees found</td></tr>';
            return;
        }
        
        tbody.innerHTML = employees.map(emp => `
            <tr>
                <td><img src="${emp.photo || 'https://via.placeholder.com/40'}" alt="${emp.name}"></td>
                <td>${emp.empId}</td>
                <td>${emp.name}</td>
                <td>${emp.department}</td>
                <td><span class="status-badge ${emp.status}">${emp.status}</span></td>
                <td>
                    <button class="action-btn" onclick="app.editEmployee('${emp.id}')" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="app.deleteEmployee('${emp.id}')" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    populateDepartmentFilter(employees) {
        const departments = [...new Set(employees.map(e => e.department))];
        const filter = document.getElementById('departmentFilter');
        
        filter.innerHTML = '<option value="">All Departments</option>' + 
            departments.map(dept => `<option value="${dept}">${dept}</option>`).join('');
    }

    filterEmployees() {
        const searchTerm = document.getElementById('employeeSearch').value.toLowerCase();
        const department = document.getElementById('departmentFilter').value;
        const status = document.getElementById('statusFilter').value;
        
        let employees = this.dataManager.getEmployees();
        
        employees = employees.filter(emp => {
            const matchesSearch = emp.name.toLowerCase().includes(searchTerm) || 
                                 emp.empId.toLowerCase().includes(searchTerm);
            const matchesDept = !department || emp.department === department;
            const matchesStatus = !status || emp.status === status;
            
            return matchesSearch && matchesDept && matchesStatus;
        });
        
        this.renderEmployeeTable(employees);
    }

    openEmployeeModal(employeeId = null) {
        const modal = document.getElementById('employeeModal');
        const form = document.getElementById('employeeForm');
        const title = document.getElementById('modalTitle');
        
        form.reset();
        
        if (employeeId) {
            const employee = this.dataManager.getEmployees().find(e => e.id === employeeId);
            if (employee) {
                title.innerHTML = '<i class="fas fa-user-edit"></i> Edit Employee';
                document.getElementById('employeeId').value = employee.id;
                document.getElementById('empId').value = employee.empId;
                document.getElementById('empName').value = employee.name;
                document.getElementById('empDepartment').value = employee.department;
                document.getElementById('empStatus').value = employee.status;
                document.getElementById('empPhoto').value = employee.photo || '';
                document.getElementById('empPassword').value = employee.password || '';
            }
        } else {
            title.innerHTML = '<i class="fas fa-user-plus"></i> Add Employee';
            document.getElementById('employeeId').value = '';
        }
        
        modal.classList.add('active');
    }

    closeEmployeeModal() {
        document.getElementById('employeeModal').classList.remove('active');
    }

    handleEmployeeSubmit(e) {
        e.preventDefault();
        
        const employeeData = {
            empId: document.getElementById('empId').value,
            name: document.getElementById('empName').value,
            department: document.getElementById('empDepartment').value,
            status: document.getElementById('empStatus').value,
            password: document.getElementById('empPassword').value,
            photo: document.getElementById('empPhoto').value || 'https://via.placeholder.com/150'
        };
        
        const id = document.getElementById('employeeId').value;
        
        if (id) {
            this.dataManager.updateEmployee(id, employeeData);
            alert('Employee updated successfully!');
        } else {
            this.dataManager.addEmployee(employeeData);
            alert('Employee added successfully!');
        }
        
        this.closeEmployeeModal();
        this.loadEmployees();
        this.loadDashboard();
    }

    editEmployee(id) {
        this.openEmployeeModal(id);
    }

    deleteEmployee(id) {
        if (confirm('Are you sure you want to delete this employee?')) {
            this.dataManager.deleteEmployee(id);
            this.loadEmployees();
            this.loadDashboard();
            alert('Employee deleted successfully!');
        }
    }

    // Lunch Entry
    loadLunchEntry() {
        const date = document.getElementById('lunchEntryDate').value;
        const employees = this.dataManager.getEmployees().filter(e => e.status === 'active');
        const entries = this.dataManager.getLunchEntry(date);
        
        const container = document.getElementById('lunchEntryGrid');
        
        if (employees.length === 0) {
            container.innerHTML = '<p class="empty-state">No active employees found</p>';
            return;
        }
        
        container.innerHTML = employees.map(emp => {
            const status = entries[emp.id] || 'none';
            return `
                <div class="lunch-entry-card">
                    <div class="entry-header">
                        <img src="${emp.photo || 'https://via.placeholder.com/50'}" alt="${emp.name}">
                        <div class="entry-info">
                            <h4>${emp.name}</h4>
                            <p>${emp.empId} - ${emp.department}</p>
                        </div>
                    </div>
                    <div class="lunch-options">
                        <div class="lunch-option">
                            <input type="radio" name="lunch_${emp.id}" value="full" id="full_${emp.id}" ${status === 'full' ? 'checked' : ''}>
                            <label for="full_${emp.id}">Full Lunch</label>
                        </div>
                        <div class="lunch-option">
                            <input type="radio" name="lunch_${emp.id}" value="half" id="half_${emp.id}" ${status === 'half' ? 'checked' : ''}>
                            <label for="half_${emp.id}">Half Lunch</label>
                        </div>
                        <div class="lunch-option">
                            <input type="radio" name="lunch_${emp.id}" value="none" id="none_${emp.id}" ${status === 'none' ? 'checked' : ''}>
                            <label for="none_${emp.id}">Not Taken</label>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    saveLunchEntries() {
        const date = document.getElementById('lunchEntryDate').value;
        const employees = this.dataManager.getEmployees().filter(e => e.status === 'active');
        const entries = {};
        
        employees.forEach(emp => {
            const selected = document.querySelector(`input[name="lunch_${emp.id}"]:checked`);
            if (selected) {
                entries[emp.id] = selected.value;
            }
        });
        
        this.dataManager.saveLunchEntry(date, entries);
        alert('Lunch entries saved successfully!');
        this.loadDashboard();
    }

    // Meal Rate & Expenses
    loadMealRateSettings() {
        document.getElementById('mealRateInput').value = this.dataManager.getMealRate();
        
        const expenses = this.dataManager.getExtraExpenses();
        document.getElementById('riceCost').value = expenses.rice || 0;
        document.getElementById('gasCost').value = expenses.gas || 0;
        document.getElementById('cookCost').value = expenses.cook || 0;
        document.getElementById('guestCost').value = expenses.guest || 0;
        document.getElementById('otherCost').value = expenses.other || 0;
    }

    handleMealRateSubmit(e) {
        e.preventDefault();
        const rate = document.getElementById('mealRateInput').value;
        this.dataManager.setMealRate(rate);
        alert('Meal rate updated successfully!');
        this.loadDashboard();
    }

    handleExpensesSubmit(e) {
        e.preventDefault();
        const expenses = {
            rice: parseFloat(document.getElementById('riceCost').value) || 0,
            gas: parseFloat(document.getElementById('gasCost').value) || 0,
            cook: parseFloat(document.getElementById('cookCost').value) || 0,
            guest: parseFloat(document.getElementById('guestCost').value) || 0,
            other: parseFloat(document.getElementById('otherCost').value) || 0
        };
        this.dataManager.setExtraExpenses(expenses);
        alert('Extra expenses saved successfully!');
    }

    // Reports
    generateReport() {
        const monthInput = document.getElementById('reportMonth').value;
        if (!monthInput) return;
        
        const [year, month] = monthInput.split('-').map(Number);
        const employees = this.dataManager.getEmployees().filter(e => e.status === 'active');
        const entries = this.dataManager.getLunchEntriesForMonth(year, month);
        const mealRate = this.dataManager.getMealRate();
        
        const reportData = [];
        let grandTotal = 0;
        
        employees.forEach(emp => {
            let fullLunch = 0;
            let halfLunch = 0;
            
            Object.values(entries).forEach(dayEntries => {
                if (dayEntries[emp.id] === 'full') fullLunch++;
                else if (dayEntries[emp.id] === 'half') halfLunch++;
            });
            
            const totalCount = fullLunch + (halfLunch * 0.5);
            const amount = totalCount * mealRate;
            grandTotal += amount;
            
            reportData.push({
                empId: emp.empId,
                name: emp.name,
                department: emp.department,
                fullLunch,
                halfLunch,
                totalCount,
                amount
            });
        });
        
        this.renderReportTable(reportData, grandTotal);
        
        const settings = this.dataManager.getSettings();
        document.getElementById('reportCompanyName').textContent = settings.companyName;
        document.getElementById('reportPeriod').textContent = 
            `Monthly Lunch Report - ${new Date(year, month - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;
    }

    renderReportTable(data, grandTotal) {
        const tbody = document.getElementById('reportTableBody');
        const tfoot = document.getElementById('reportTableFoot');
        
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No data for selected month</td></tr>';
            tfoot.style.display = 'none';
            return;
        }
        
        tbody.innerHTML = data.map(row => `
            <tr>
                <td>${row.empId}</td>
                <td>${row.name}</td>
                <td>${row.department}</td>
                <td>${row.fullLunch}</td>
                <td>${row.halfLunch}</td>
                <td>${row.totalCount}</td>
                <td>৳${row.amount.toFixed(2)}</td>
            </tr>
        `).join('');
        
        document.getElementById('grandTotal').textContent = `৳${grandTotal.toFixed(2)}`;
        tfoot.style.display = '';
    }

    exportToPDF() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        const settings = this.dataManager.getSettings();
        
        // Add header
        doc.setFontSize(18);
        doc.text(settings.companyName, 105, 15, { align: 'center' });
        doc.setFontSize(12);
        doc.text(document.getElementById('reportPeriod').textContent, 105, 25, { align: 'center' });
        
        // Get table data
        const table = document.getElementById('reportTable');
        
        doc.autoTable({
            html: table,
            startY: 35,
            theme: 'grid',
            headStyles: { fillColor: [79, 70, 229] }
        });
        
        doc.save(`lunch-report-${document.getElementById('reportMonth').value}.pdf`);
        alert('Report exported as PDF successfully!');
    }

    exportToExcel() {
        const table = document.getElementById('reportTable');
        const wb = XLSX.utils.table_to_book(table, { sheet: "Report" });
        XLSX.writeFile(wb, `lunch-report-${document.getElementById('reportMonth').value}.xlsx`);
        alert('Report exported as Excel successfully!');
    }

    printReport() {
        window.print();
    }

    // Charts
    loadCharts() {
        this.renderLunchTrendChart();
        this.renderDepartmentChart();
        this.renderCostChart();
        this.renderDailyChart();
    }

    renderLunchTrendChart() {
        const ctx = document.getElementById('lunchTrendChart');
        if (!ctx) return;
        
        // Get last 6 months data
        const months = [];
        const counts = [];
        
        for (let i = 5; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            const year = date.getFullYear();
            const month = date.getMonth() + 1;
            
            months.push(date.toLocaleDateString('en-US', { month: 'short' }));
            
            const entries = this.dataManager.getLunchEntriesForMonth(year, month);
            let count = 0;
            Object.values(entries).forEach(dayEntries => {
                Object.values(dayEntries).forEach(status => {
                    if (status === 'full') count += 1;
                    else if (status === 'half') count += 0.5;
                });
            });
            counts.push(count);
        }
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Lunch Count',
                    data: counts,
                    borderColor: 'rgb(79, 70, 229)',
                    backgroundColor: 'rgba(79, 70, 229, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true
            }
        });
    }

    renderDepartmentChart() {
        const ctx = document.getElementById('departmentChart');
        if (!ctx) return;
        
        const employees = this.dataManager.getEmployees();
        const deptCounts = {};
        
        employees.forEach(emp => {
            deptCounts[emp.department] = (deptCounts[emp.department] || 0) + 1;
        });
        
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(deptCounts),
                datasets: [{
                    data: Object.values(deptCounts),
                    backgroundColor: [
                        'rgb(79, 70, 229)',
                        'rgb(16, 185, 129)',
                        'rgb(245, 158, 11)',
                        'rgb(239, 68, 68)',
                        'rgb(139, 92, 246)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true
            }
        });
    }

    renderCostChart() {
        const ctx = document.getElementById('costChart');
        if (!ctx) return;
        
        const expenses = this.dataManager.getExtraExpenses();
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Rice', 'Gas', 'Cook', 'Guest', 'Other'],
                datasets: [{
                    label: 'Cost (৳)',
                    data: [expenses.rice, expenses.gas, expenses.cook, expenses.guest, expenses.other],
                    backgroundColor: 'rgba(79, 70, 229, 0.7)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true
            }
        });
    }

    renderDailyChart() {
        const ctx = document.getElementById('dailyChart');
        if (!ctx) return;
        
        const now = new Date();
        const entries = this.dataManager.getLunchEntriesForMonth(now.getFullYear(), now.getMonth() + 1);
        
        const days = [];
        const counts = [];
        
        Object.keys(entries).sort().forEach(date => {
            const day = new Date(date).getDate();
            days.push(day);
            
            let count = 0;
            Object.values(entries[date]).forEach(status => {
                if (status === 'full') count += 1;
                else if (status === 'half') count += 0.5;
            });
            counts.push(count);
        });
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: days,
                datasets: [{
                    label: 'Daily Lunch',
                    data: counts,
                    backgroundColor: 'rgba(16, 185, 129, 0.7)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true
            }
        });
    }

    // Settings
    loadSettings() {
        const settings = this.dataManager.getSettings();
        
        document.getElementById('companyName').textContent = settings.companyName;
        document.getElementById('reportCompanyName').textContent = settings.companyName;
        
        // Update logos
        if (settings.logoUrl) {
            document.getElementById('loginLogo').src = settings.logoUrl;
            document.getElementById('sidebarLogo').src = settings.logoUrl;
        }
        
        // Load settings form
        document.getElementById('settingsCompanyName').value = settings.companyName;
        document.getElementById('companyLogoUrl').value = settings.logoUrl;
        document.getElementById('currencySymbol').value = settings.currency;
        document.getElementById('workingDays').value = settings.workingDays;
        document.getElementById('defaultTheme').value = settings.theme;
        document.getElementById('dateFormat').value = settings.dateFormat;
        
        // Apply theme
        if (settings.theme === 'dark') {
            document.body.setAttribute('data-theme', 'dark');
            document.getElementById('themeToggle').innerHTML = '<i class="fas fa-sun"></i>';
        }
    }

    handleCompanyInfoSubmit(e) {
        e.preventDefault();
        
        const settings = {
            companyName: document.getElementById('settingsCompanyName').value,
            logoUrl: document.getElementById('companyLogoUrl').value,
            currency: document.getElementById('currencySymbol').value
        };
        
        this.dataManager.updateSettings(settings);
        this.loadSettings();
        alert('Company information updated successfully!');
    }

    handleSystemConfigSubmit(e) {
        e.preventDefault();
        
        const settings = {
            workingDays: parseInt(document.getElementById('workingDays').value),
            theme: document.getElementById('defaultTheme').value,
            dateFormat: document.getElementById('dateFormat').value
        };
        
        this.dataManager.updateSettings(settings);
        alert('System configuration updated successfully!');
    }

    toggleTheme() {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.body.setAttribute('data-theme', newTheme);
        document.getElementById('themeToggle').innerHTML = 
            newTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        
        this.dataManager.updateSettings({ theme: newTheme });
    }

    // Employee Self-Service
    loadEmployeeDashboard() {
        const user = this.currentUser;
        const employee = this.dataManager.getEmployees().find(e => e.id === user.employeeId);
        
        if (!employee) return;
        
        document.getElementById('empBillName').textContent = employee.name;
        document.getElementById('empBillId').textContent = employee.empId;
        
        const now = new Date();
        const entries = this.dataManager.getLunchEntriesForMonth(now.getFullYear(), now.getMonth() + 1);
        
        let lunchCount = 0;
        Object.values(entries).forEach(dayEntries => {
            if (dayEntries[employee.id] === 'full') lunchCount += 1;
            else if (dayEntries[employee.id] === 'half') lunchCount += 0.5;
        });
        
        const mealRate = this.dataManager.getMealRate();
        const totalBill = lunchCount * mealRate;
        
        document.getElementById('empLunchCount').textContent = lunchCount;
        document.getElementById('empMealRate').textContent = `৳${mealRate}`;
        document.getElementById('empTotalBill').textContent = `৳${totalBill.toFixed(2)}`;
    }

    loadEmployeeHistory() {
        const monthInput = document.getElementById('empHistoryMonth').value;
        if (!monthInput) return;
        
        const [year, month] = monthInput.split('-').map(Number);
        const user = this.currentUser;
        const employee = this.dataManager.getEmployees().find(e => e.id === user.employeeId);
        
        if (!employee) return;
        
        const entries = this.dataManager.getLunchEntriesForMonth(year, month);
        const tbody = document.getElementById('empHistoryTableBody');
        
        const dates = Object.keys(entries).sort();
        
        if (dates.length === 0) {
            tbody.innerHTML = '<tr><td colspan="2" class="empty-state">No history found</td></tr>';
            return;
        }
        
        tbody.innerHTML = dates.map(date => {
            const status = entries[date][employee.id] || 'none';
            const statusText = status === 'full' ? 'Full Lunch' : 
                              status === 'half' ? 'Half Lunch' : 'Not Taken';
            const statusClass = status === 'none' ? 'inactive' : 'active';
            
            return `
                <tr>
                    <td>${this.formatDate(date)}</td>
                    <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                </tr>
            `;
        }).join('');
    }

    // Utility methods
    updateCurrentDate() {
        const now = new Date();
        const dateStr = now.toLocaleDateString('en-US', { 
            weekday: 'short', 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
        document.getElementById('currentDate').textContent = dateStr;
    }

    formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    }
}

// Initialize application
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new LunchManagementApp();
});
