<?php
/**
 * Input Validation and Sanitization
 */

class Validator {
    
    private $errors = [];
    
    /**
     * Validate required field
     */
    public function required($field, $value, $fieldName = null) {
        if (empty($value) && $value !== '0') {
            $this->errors[$field] = ($fieldName ?? $field) . ' is required';
            return false;
        }
        return true;
    }
    
    /**
     * Validate email
     */
    public function email($field, $value, $fieldName = null) {
        if (!empty($value) && !filter_var($value, FILTER_VALIDATE_EMAIL)) {
            $this->errors[$field] = ($fieldName ?? $field) . ' must be a valid email';
            return false;
        }
        return true;
    }
    
    /**
     * Validate minimum length
     */
    public function minLength($field, $value, $min, $fieldName = null) {
        if (!empty($value) && strlen($value) < $min) {
            $this->errors[$field] = ($fieldName ?? $field) . " must be at least {$min} characters";
            return false;
        }
        return true;
    }
    
    /**
     * Validate maximum length
     */
    public function maxLength($field, $value, $max, $fieldName = null) {
        if (!empty($value) && strlen($value) > $max) {
            $this->errors[$field] = ($fieldName ?? $field) . " must not exceed {$max} characters";
            return false;
        }
        return true;
    }
    
    /**
     * Validate numeric value
     */
    public function numeric($field, $value, $fieldName = null) {
        if (!empty($value) && !is_numeric($value)) {
            $this->errors[$field] = ($fieldName ?? $field) . ' must be a number';
            return false;
        }
        return true;
    }
    
    /**
     * Validate value is in array
     */
    public function in($field, $value, $array, $fieldName = null) {
        if (!empty($value) && !in_array($value, $array)) {
            $this->errors[$field] = ($fieldName ?? $field) . ' has invalid value';
            return false;
        }
        return true;
    }
    
    /**
     * Validate date format
     */
    public function date($field, $value, $format = 'Y-m-d', $fieldName = null) {
        if (!empty($value)) {
            $d = DateTime::createFromFormat($format, $value);
            if (!$d || $d->format($format) !== $value) {
                $this->errors[$field] = ($fieldName ?? $field) . ' must be a valid date';
                return false;
            }
        }
        return true;
    }
    
    /**
     * Get all validation errors
     */
    public function getErrors() {
        return $this->errors;
    }
    
    /**
     * Check if validation failed
     */
    public function fails() {
        return !empty($this->errors);
    }
    
    /**
     * Sanitize string
     */
    public static function sanitizeString($value) {
        return htmlspecialchars(strip_tags(trim($value)), ENT_QUOTES, 'UTF-8');
    }
    
    /**
     * Sanitize email
     */
    public static function sanitizeEmail($value) {
        return filter_var(trim($value), FILTER_SANITIZE_EMAIL);
    }
    
    /**
     * Sanitize integer
     */
    public static function sanitizeInt($value) {
        return filter_var($value, FILTER_SANITIZE_NUMBER_INT);
    }
    
    /**
     * Sanitize float
     */
    public static function sanitizeFloat($value) {
        return filter_var($value, FILTER_SANITIZE_NUMBER_FLOAT, FILTER_FLAG_ALLOW_FRACTION);
    }
}
