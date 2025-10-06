const loginForm = document.getElementById('loginForm');
const loginBtn = document.getElementById('loginBtn');
const errorMessage = document.getElementById('errorMessage');

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  errorMessage.style.display = 'none';

  if (!email || !password) {
    errorMessage.textContent = 'All fields are required';
    errorMessage.style.display = 'block';
    return;
  }

  const users = JSON.parse(localStorage.getItem('users') || '[]');

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    errorMessage.textContent = 'Invalid email or password';
    errorMessage.style.display = 'block';
    return;
  }

  localStorage.setItem('currentUser', JSON.stringify(user));
  sessionStorage.setItem('isLoggedIn', 'true');

  if (user.role === 'Admin') {
    window.location.href = '/admin/dashboard.html';
  } else {
    window.location.href = '/index.html';
  }
});
