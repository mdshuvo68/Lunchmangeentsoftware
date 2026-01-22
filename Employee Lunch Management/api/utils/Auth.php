<?php
/**
 * Authentication and Authorization Manager
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';

class Auth {
    
    private $db;
    
    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }
    
    /**
     * Authenticate user credentials
     */
    public function login($username, $password) {
        try {
            $stmt = $this->db->prepare("
                SELECT id, username, password_hash, role, full_name, email, is_active 
                FROM users 
                WHERE username = ? AND is_active = 1
            ");
            
            $stmt->execute([$username]);
            $user = $stmt->fetch();
            
            if (!$user) {
                return ['success' => false, 'message' => 'Invalid credentials'];
            }
            
            // Verify password
            if (!password_verify($password . PASSWORD_PEPPER, $user['password_hash'])) {
                $this->logFailedLogin($username);
                return ['success' => false, 'message' => 'Invalid credentials'];
            }
            
            // Update last login
            $this->updateLastLogin($user['id']);
            
            // Generate token
            $token = $this->generateToken($user);
            
            // Get employee details if role is employee
            $employeeData = null;
            if ($user['role'] === 'employee') {
                $employeeData = $this->getEmployeeByUserId($user['id']);
            }
            
            return [
                'success' => true,
                'message' => 'Login successful',
                'data' => [
                    'token' => $token,
                    'user' => [
                        'id' => $user['id'],
                        'username' => $user['username'],
                        'role' => $user['role'],
                        'name' => $user['full_name'],
                        'email' => $user['email']
                    ],
                    'employee' => $employeeData
                ]
            ];
            
        } catch (Exception $e) {
            error_log("Login error: " . $e->getMessage());
            return ['success' => false, 'message' => 'Login failed. Please try again.'];
        }
    }
    
    /**
     * Verify JWT token
     */
    public function verifyToken($token) {
        try {
            list($header, $payload, $signature) = explode('.', $token);
            
            $validSignature = $this->generateSignature($header, $payload);
            
            if ($signature !== $validSignature) {
                return false;
            }
            
            $payloadData = json_decode(base64_decode($payload), true);
            
            // Check expiration
            if (isset($payloadData['exp']) && $payloadData['exp'] < time()) {
                return false;
            }
            
            return $payloadData;
            
        } catch (Exception $e) {
            return false;
        }
    }
    
    /**
     * Generate JWT token
     */
    private function generateToken($user) {
        $header = json_encode(['typ' => 'JWT', 'alg' => JWT_ALGORITHM]);
        
        $payload = json_encode([
            'user_id' => $user['id'],
            'username' => $user['username'],
            'role' => $user['role'],
            'iat' => time(),
            'exp' => time() + JWT_EXPIRATION
        ]);
        
        $base64UrlHeader = $this->base64UrlEncode($header);
        $base64UrlPayload = $this->base64UrlEncode($payload);
        
        $signature = $this->generateSignature($base64UrlHeader, $base64UrlPayload);
        
        return $base64UrlHeader . '.' . $base64UrlPayload . '.' . $signature;
    }
    
    /**
     * Generate signature
     */
    private function generateSignature($header, $payload) {
        $signature = hash_hmac('sha256', $header . '.' . $payload, JWT_SECRET_KEY, true);
        return $this->base64UrlEncode($signature);
    }
    
    /**
     * Base64 URL encode
     */
    private function base64UrlEncode($data) {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }
    
    /**
     * Get current authenticated user from token
     */
    public function getCurrentUser() {
        $headers = getallheaders();
        $token = null;
        
        if (isset($headers['Authorization'])) {
            $token = str_replace('Bearer ', '', $headers['Authorization']);
        }
        
        if (!$token) {
            return null;
        }
        
        return $this->verifyToken($token);
    }
    
    /**
     * Check if user has required role
     */
    public function hasRole($requiredRole) {
        $user = $this->getCurrentUser();
        
        if (!$user) {
            return false;
        }
        
        if (is_array($requiredRole)) {
            return in_array($user['role'], $requiredRole);
        }
        
        return $user['role'] === $requiredRole;
    }
    
    /**
     * Hash password
     */
    public static function hashPassword($password) {
        return password_hash($password . PASSWORD_PEPPER, PASSWORD_BCRYPT);
    }
    
    /**
     * Update last login timestamp
     */
    private function updateLastLogin($userId) {
        $stmt = $this->db->prepare("UPDATE users SET last_login = NOW() WHERE id = ?");
        $stmt->execute([$userId]);
    }
    
    /**
     * Log failed login attempt
     */
    private function logFailedLogin($username) {
        error_log("Failed login attempt for username: {$username}");
    }
    
    /**
     * Get employee details by user ID
     */
    private function getEmployeeByUserId($userId) {
        $stmt = $this->db->prepare("
            SELECT e.*, d.name as department_name 
            FROM employees e
            LEFT JOIN departments d ON e.department_id = d.id
            WHERE e.user_id = ?
        ");
        $stmt->execute([$userId]);
        return $stmt->fetch();
    }
}
