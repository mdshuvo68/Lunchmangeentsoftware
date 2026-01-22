<?php
/**
 * Main API Entry Point
 * Routes all API requests to appropriate controllers
 */

// Enable CORS
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Include dependencies
require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/utils/Response.php';
require_once __DIR__ . '/utils/Validator.php';
require_once __DIR__ . '/utils/Auth.php';

// Error handling
set_exception_handler(function($e) {
    error_log("Unhandled exception: " . $e->getMessage());
    Response::error('Internal server error', 500);
});

// Get request method and path
$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$path = str_replace('/api', '', $path);
$path = trim($path, '/');

// Parse path segments
$segments = explode('/', $path);
$resource = $segments[0] ?? '';
$id = $segments[1] ?? null;

// Get request body for POST/PUT
$input = json_decode(file_get_contents('php://input'), true) ?? [];

// Route handling
try {
    switch ($resource) {
        case 'auth':
            require_once __DIR__ . '/controllers/AuthController.php';
            $controller = new AuthController();
            
            if ($id === 'login' && $method === 'POST') {
                $controller->login($input);
            } elseif ($id === 'logout' && $method === 'POST') {
                $controller->logout();
            } elseif ($id === 'me' && $method === 'GET') {
                $controller->getCurrentUser();
            } else {
                Response::notFound();
            }
            break;
            
        case 'employees':
            require_once __DIR__ . '/controllers/EmployeeController.php';
            $controller = new EmployeeController();
            
            switch ($method) {
                case 'GET':
                    if ($id) {
                        $controller->getById($id);
                    } else {
                        $controller->getAll($_GET);
                    }
                    break;
                case 'POST':
                    $controller->create($input);
                    break;
                case 'PUT':
                    $controller->update($id, $input);
                    break;
                case 'DELETE':
                    $controller->delete($id);
                    break;
                default:
                    Response::error('Method not allowed', 405);
            }
            break;
            
        case 'lunch-entries':
            require_once __DIR__ . '/controllers/LunchEntryController.php';
            $controller = new LunchEntryController();
            
            if ($id === 'date' && $method === 'GET') {
                $controller->getByDate($_GET['date'] ?? null);
            } elseif ($id === 'save-bulk' && $method === 'POST') {
                $controller->saveBulk($input);
            } elseif ($id === 'month' && $method === 'GET') {
                $controller->getByMonth($_GET['year'] ?? null, $_GET['month'] ?? null);
            } elseif ($method === 'GET' && !$id) {
                $controller->getAll($_GET);
            } else {
                Response::notFound();
            }
            break;
            
        case 'dashboard':
            require_once __DIR__ . '/controllers/DashboardController.php';
            $controller = new DashboardController();
            
            if ($id === 'stats' && $method === 'GET') {
                $controller->getStats();
            } elseif ($id === 'recent-entries' && $method === 'GET') {
                $controller->getRecentEntries();
            } elseif ($id === 'missed-lunch' && $method === 'GET') {
                $controller->getMissedLunch($_GET['date'] ?? null);
            } else {
                Response::notFound();
            }
            break;
            
        case 'reports':
            require_once __DIR__ . '/controllers/ReportController.php';
            $controller = new ReportController();
            
            if ($id === 'monthly' && $method === 'GET') {
                $controller->getMonthlyReport($_GET['year'] ?? null, $_GET['month'] ?? null);
            } elseif ($id === 'employee' && $method === 'GET') {
                $controller->getEmployeeReport($_GET['employee_id'] ?? null, $_GET['year'] ?? null, $_GET['month'] ?? null);
            } else {
                Response::notFound();
            }
            break;
            
        case 'settings':
            require_once __DIR__ . '/controllers/SettingsController.php';
            $controller = new SettingsController();
            
            if ($method === 'GET' && !$id) {
                $controller->getAll();
            } elseif ($method === 'GET' && $id) {
                $controller->getByKey($id);
            } elseif ($method === 'PUT' && $id) {
                $controller->update($id, $input);
            } elseif ($id === 'meal-rate' && $method === 'GET') {
                $controller->getMealRate();
            } elseif ($id === 'meal-rate' && $method === 'PUT') {
                $controller->updateMealRate($input);
            } elseif ($id === 'expenses' && $method === 'GET') {
                $controller->getExpenses($_GET['year'] ?? null, $_GET['month'] ?? null);
            } elseif ($id === 'expenses' && $method === 'PUT') {
                $controller->updateExpenses($input);
            } else {
                Response::notFound();
            }
            break;
            
        case 'departments':
            require_once __DIR__ . '/controllers/DepartmentController.php';
            $controller = new DepartmentController();
            
            if ($method === 'GET') {
                $controller->getAll();
            } else {
                Response::notFound();
            }
            break;
            
        case 'charts':
            require_once __DIR__ . '/controllers/ChartController.php';
            $controller = new ChartController();
            
            if ($id === 'lunch-trend' && $method === 'GET') {
                $controller->getLunchTrend();
            } elseif ($id === 'department-distribution' && $method === 'GET') {
                $controller->getDepartmentDistribution();
            } elseif ($id === 'cost-breakdown' && $method === 'GET') {
                $controller->getCostBreakdown($_GET['year'] ?? null, $_GET['month'] ?? null);
            } elseif ($id === 'daily-stats' && $method === 'GET') {
                $controller->getDailyStats($_GET['year'] ?? null, $_GET['month'] ?? null);
            } else {
                Response::notFound();
            }
            break;
            
        default:
            Response::notFound('API endpoint not found');
    }
    
} catch (Exception $e) {
    error_log("API Error: " . $e->getMessage());
    Response::error('An error occurred processing your request');
}
