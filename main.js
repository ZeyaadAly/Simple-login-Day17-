const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const heading = document.getElementById('heading');
const loader = document.getElementById('loader');
const errorMessage = document.getElementById('errorMessage');

loginForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  errorMessage.classList.add('hidden');
  loginForm.classList.add('hidden');
  loader.classList.remove('hidden');

  setTimeout(function() {
    loader.classList.add('hidden');

    if (username === 'zeyad' && password === '123456789') {
      heading.textContent = `Hello ${username}`;
    } else {
      loginForm.classList.remove('hidden');
      errorMessage.textContent = 'Invalid Account! (Username: zeyad | Password: 123456789)';
      errorMessage.classList.remove('hidden');
    }
  }, 5000);
});
