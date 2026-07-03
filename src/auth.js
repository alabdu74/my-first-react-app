/**
 * Authentication module
 * Handles admin user authentication with localStorage persistence
 * 
 * SECURITY WARNING: This is frontend-only auth for demo purposes.
 * For production, implement proper JWT/OAuth backend authentication.
 */

const ADMIN_PASSWORD = process.env.REACT_APP_ADMIN_PASSWORD || 'admin123';
const AUTH_KEY = 'isAdmin';
const AUTH_TIMESTAMP_KEY = 'authTimestamp';
const AUTH_TIMEOUT_MS = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Check if user is currently authenticated
 * @returns {boolean} True if user has active session
 */
export function isAuthenticated() {
  const isAdmin = localStorage.getItem(AUTH_KEY);
  if (!isAdmin) return false;

  // Optional: Check if session has expired (24 hours)
  const timestamp = localStorage.getItem(AUTH_TIMESTAMP_KEY);
  if (timestamp) {
    const now = Date.now();
    if (now - parseInt(timestamp) > AUTH_TIMEOUT_MS) {
      logout(); // Session expired
      return false;
    }
  }

  return true;
}

/**
 * Authenticate user with password
 * @param {string} password - Admin password to validate
 * @returns {boolean} True if password is correct
 */
export function login(password) {
  if (!password) {
    console.warn('Login attempt with empty password');
    return false;
  }

  // Constant-time comparison to prevent timing attacks
  if (constantTimeCompare(password, ADMIN_PASSWORD)) {
    localStorage.setItem(AUTH_KEY, '1');
    localStorage.setItem(AUTH_TIMESTAMP_KEY, String(Date.now()));
    console.info('User logged in successfully');
    return true;
  }

  console.warn('Failed login attempt');
  return false;
}

/**
 * Log out current user
 * Clears all authentication data
 */
export function logout() {
  localStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(AUTH_TIMESTAMP_KEY);
  console.info('User logged out');
}

/**
 * Constant-time string comparison
 * Prevents timing attacks when comparing sensitive strings
 * @param {string} a - First string
 * @param {string} b - Second string
 * @returns {boolean} True if strings are equal
 */
function constantTimeCompare(a, b) {
  if (a.length !== b.length) return false;

  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }

  return result === 0;
}

/**
 * Get session remaining time in milliseconds
 * @returns {number} Milliseconds until session expires, or -1 if not authenticated
 */
export function getSessionTimeRemaining() {
  if (!isAuthenticated()) return -1;

  const timestamp = localStorage.getItem(AUTH_TIMESTAMP_KEY);
  if (!timestamp) return AUTH_TIMEOUT_MS;

  const elapsed = Date.now() - parseInt(timestamp);
  return Math.max(0, AUTH_TIMEOUT_MS - elapsed);
}