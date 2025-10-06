export function getCurrentUser() {
  const currentUser = localStorage.getItem('currentUser');
  const isLoggedIn = sessionStorage.getItem('isLoggedIn');

  if (currentUser && isLoggedIn === 'true') {
    return JSON.parse(currentUser);
  }
  return null;
}

export function signOut() {
  localStorage.removeItem('currentUser');
  sessionStorage.removeItem('isLoggedIn');
  updateAuthUI(null);
}

export function initAuth() {
  checkInitialAuth();
}

function checkInitialAuth() {
  const user = getCurrentUser();
  updateAuthUI(user);
}

function updateAuthUI(user) {
  const authButtons = document.querySelectorAll('[data-auth-required]');
  const loginButton = document.getElementById('loginButton');
  const logoutButton = document.getElementById('logoutButton');
  const userEmail = document.getElementById('userEmail');

  if (user) {
    authButtons.forEach(btn => btn.style.display = 'block');
    if (loginButton) loginButton.style.display = 'none';
    if (logoutButton) logoutButton.style.display = 'block';
    if (userEmail) userEmail.textContent = user.email;
  } else {
    authButtons.forEach(btn => btn.style.display = 'none');
    if (loginButton) loginButton.style.display = 'block';
    if (logoutButton) logoutButton.style.display = 'none';
  }
}

export function requireAuth(redirectUrl = '/login.html') {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = redirectUrl;
  }
}

export function requireAdmin(redirectUrl = '/admin/login.html') {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = redirectUrl;
    return;
  }

  if (user.role !== 'Admin') {
    alert('Access denied. Admin privileges required.');
    window.location.href = '/';
  }
}
