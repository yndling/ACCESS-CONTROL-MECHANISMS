let token = null;
let currentRole = null;

async function apiCall(endpoint) {
  const res = await fetch(`http://localhost:3000/api${endpoint}`, {
    headers: token ? { 'Authorization': `Bearer ${token}` } : {}
  });
  const data = await res.json();
  const resultDiv = document.getElementById('result');
  resultDiv.className = res.ok ? 'success' : 'error';
  resultDiv.innerHTML = `<strong>${res.status}: </strong>${JSON.stringify(data, null, 2)}`;
}

function register() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const role = document.getElementById('role').value;
  
  fetch('http://localhost:3000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, role })
  })
  .then(res => res.json())
  .then(data => {
    if (data.token) setToken(data);
    else showResult(data.message || 'Register failed', false);
  })
  .catch(err => showResult('Error: ' + err.message, false));
}

function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.token) setToken(data);
    else showResult(data.message || 'Login failed', false);
  })
  .catch(err => showResult('Error: ' + err.message, false));
}

function setToken(data) {
  token = data.token;
  currentRole = data.user.role;
  document.getElementById('token').textContent = token;
  document.getElementById('role-display').textContent = currentRole;
  document.getElementById('login-section').style.display = 'none';
  document.getElementById('token-section').style.display = 'block';
  showResult(`Logged in as ${data.user.username} (${currentRole})`, true);
}

function testPublic() { apiCall('/public'); }
function testUser() { apiCall('/user'); }
function testAdmin() { apiCall('/admin'); }

function logout() {
  token = null;
  currentRole = null;
  document.getElementById('login-section').style.display = 'block';
  document.getElementById('token-section').style.display = 'none';
  document.getElementById('result').innerHTML = '';
}

function showResult(msg, isSuccess) {
  const resultDiv = document.getElementById('result');
  resultDiv.className = isSuccess ? 'success' : 'error';
  resultDiv.innerHTML = msg;
}

// Pre-load demo users (register first time or use defaults: admin/adminpass, user/userpass)

