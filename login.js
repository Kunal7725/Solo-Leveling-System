// Check if user is already logged in
window.onload = function() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        window.location.href = 'index.html';
    }
};

function showRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
}

function showLogin() {
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
}

function register() {
    const username = document.getElementById('regUsername').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (!username || !password) {
        alert('Please fill all fields!');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || {};
    
    if (users[username]) {
        alert('Username already exists!');
        return;
    }
    
    users[username] = { password, createdAt: new Date().toISOString() };
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Account created successfully! Please login.');
    showLogin();
}

function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (!username || !password) {
        alert('Please enter username and password!');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || {};
    
    if (!users[username] || users[username].password !== password) {
        alert('Invalid username or password!');
        return;
    }
    
    localStorage.setItem('currentUser', username);
    window.location.href = 'index.html';
}