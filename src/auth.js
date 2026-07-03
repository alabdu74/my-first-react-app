const ADMIN_PASSWORD = process.env.REACT_APP_ADMIN_PASSWORD || 'admin123';

export function isAuthenticated() {
  return !!localStorage.getItem('isAdmin');
}

export function login(password) {
  if (password === ADMIN_PASSWORD) {
    localStorage.setItem('isAdmin', '1');
    return true;
  }
  return false;
}

export function logout() {
  localStorage.removeItem('isAdmin');
}
