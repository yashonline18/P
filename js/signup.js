const signupForm = document.getElementById('signupForm');
const signupBtn = document.getElementById('signupBtn');
const errorMessage = document.getElementById('errorMessage');

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const role = document.getElementById('role').value;

  errorMessage.style.display = 'none';

  if (!email || !password || !role) {
    errorMessage.textContent = 'All fields are required';
    errorMessage.style.display = 'block';
    return;
  }

  if (password.length < 6) {
    errorMessage.textContent = 'Password must be at least 6 characters';
    errorMessage.style.display = 'block';
    return;
  }

  const users = JSON.parse(localStorage.getItem('users') || '[]');

  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    errorMessage.textContent = 'Email already registered';
    errorMessage.style.display = 'block';
    return;
  }

  const newUser = { email, password, role };
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));

  localStorage.setItem('currentUser', JSON.stringify(newUser));
  sessionStorage.setItem('isLoggedIn', 'true');

  if (role === 'Admin') {
    window.location.href = '/admin/dashboard.html';
  } else {
    window.location.href = '/index.html';
  }
});
