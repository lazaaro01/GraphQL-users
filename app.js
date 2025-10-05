const GRAPHQL_ENDPOINT = 'http://localhost:4000/graphql';

let currentUser = null;
let authToken = null;

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    checkAuthStatus();
});

function initializeApp() {
    hideAllSections();
    showWelcomeSection();
}

function setupEventListeners() {
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('profileForm').addEventListener('submit', handleProfileUpdate);
}

function checkAuthStatus() {
    const token = localStorage.getItem('authToken');
    if (token) {
        authToken = token;
        verifyToken();
    }
}

async function verifyToken() {
    try {
        const response = await fetch(GRAPHQL_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({
                query: `
                    query {
                        me {
                            id
                            name
                            email
                        }
                    }
                `
            })
        });

        const result = await response.json();
        
        if (result.data && result.data.me) {
            currentUser = result.data.me;
            showAuthenticatedUI();
            showDashboard();
        } else {
            logout();
        }
    } catch (error) {
        console.error('Token verification failed:', error);
        logout();
    }
}

async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    showLoading('Fazendo login...');
    
    try {
        const response = await fetch(GRAPHQL_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                query: `
                    mutation Login($email: String!, $password: String!) {
                        login(email: $email, password: $password) {
                            token
                            user {
                                id
                                name
                                email
                            }
                        }
                    }
                `,
                variables: { email, password }
            })
        });

        const result = await response.json();
        
        if (result.data && result.data.login) {
            authToken = result.data.login.token;
            currentUser = result.data.login.user;
            
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            hideLoading();
            showAlert('Login realizado com sucesso!', 'success');
            showAuthenticatedUI();
            showDashboard();
        } else {
            hideLoading();
            showAlert(result.errors ? result.errors[0].message : 'Erro ao fazer login', 'danger');
        }
    } catch (error) {
        hideLoading();
        showAlert('Erro de conexão. Tente novamente.', 'danger');
        console.error('Login error:', error);
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    showLoading('Criando conta...');
    
    try {
        const response = await fetch(GRAPHQL_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                query: `
                    mutation CreateUser($name: String!, $email: String!, $password: String!) {
                        createUser(name: $name, email: $email, password: $password) {
                            id
                            name
                            email
                        }
                    }
                `,
                variables: { name, email, password }
            })
        });

        const result = await response.json();
        
        if (result.data && result.data.createUser) {
            hideLoading();
            showAlert('Conta criada com sucesso! Faça login para continuar.', 'success');
            showLogin();
            document.getElementById('registerForm').reset();
        } else {
            hideLoading();
            showAlert(result.errors ? result.errors[0].message : 'Erro ao criar conta', 'danger');
        }
    } catch (error) {
        hideLoading();
        showAlert('Erro de conexão. Tente novamente.', 'danger');
        console.error('Register error:', error);
    }
}

async function handleProfileUpdate(e) {
    e.preventDefault();
    
    const name = document.getElementById('profileName').value;
    const email = document.getElementById('profileEmail').value;
    
    showLoading('Salvando alterações...');
    
    try {
        const response = await fetch(GRAPHQL_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({
                query: `
                    mutation UpdateUser($id: ID!, $name: String, $email: String) {
                        updateUser(id: $id, name: $name, email: $email) {
                            id
                            name
                            email
                        }
                    }
                `,
                variables: { id: currentUser.id, name, email }
            })
        });

        const result = await response.json();
        
        if (result.data && result.data.updateUser) {
            currentUser = result.data.updateUser;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            hideLoading();
            showAlert('Perfil atualizado com sucesso!', 'success');
        } else {
            hideLoading();
            showAlert(result.errors ? result.errors[0].message : 'Erro ao atualizar perfil', 'danger');
        }
    } catch (error) {
        hideLoading();
        showAlert('Erro de conexão. Tente novamente.', 'danger');
        console.error('Profile update error:', error);
    }
}

function showWelcomeSection() {
    hideAllSections();
    document.getElementById('welcomeSection').classList.remove('d-none');
    document.getElementById('welcomeSection').classList.add('fade-in');
}

function showLogin() {
    hideAllSections();
    document.getElementById('loginSection').classList.remove('d-none');
    document.getElementById('loginSection').classList.add('slide-in');
}

function showRegister() {
    hideAllSections();
    document.getElementById('registerSection').classList.remove('d-none');
    document.getElementById('registerSection').classList.add('slide-in');
}

function showDashboard() {
    hideAllSections();
    document.getElementById('dashboardSection').classList.remove('d-none');
    document.getElementById('dashboardSection').classList.add('fade-in');
    loadUsers();
}

function showProfile() {
    hideAllSections();
    document.getElementById('profileSection').classList.remove('d-none');
    document.getElementById('profileSection').classList.add('fade-in');
    document.getElementById('profileName').value = currentUser.name;
    document.getElementById('profileEmail').value = currentUser.email;
}

function hideAllSections() {
    const sections = ['welcomeSection', 'loginSection', 'registerSection', 'dashboardSection', 'profileSection'];
    sections.forEach(section => {
        document.getElementById(section).classList.add('d-none');
        document.getElementById(section).classList.remove('fade-in', 'slide-in');
    });
}

function showAuthenticatedUI() {
    document.getElementById('loginLink').parentElement.classList.add('d-none');
    document.getElementById('registerLink').parentElement.classList.add('d-none');
    document.getElementById('dashboardLink').classList.remove('d-none');
    document.getElementById('profileLink').classList.remove('d-none');
    document.getElementById('logoutLink').classList.remove('d-none');
}

function showUnauthenticatedUI() {
    document.getElementById('loginLink').parentElement.classList.remove('d-none');
    document.getElementById('registerLink').parentElement.classList.remove('d-none');
    document.getElementById('dashboardLink').classList.add('d-none');
    document.getElementById('profileLink').classList.add('d-none');
    document.getElementById('logoutLink').classList.add('d-none');
}

function logout() {
    authToken = null;
    currentUser = null;
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    showUnauthenticatedUI();
    showWelcomeSection();
    showAlert('Logout realizado com sucesso!', 'info');
}
async function loadUsers() {
    const tableBody = document.getElementById('usersTableBody');
    tableBody.innerHTML = `
        <tr>
            <td colspan="4" class="text-center text-muted">
                <i class="fas fa-spinner fa-spin me-2"></i>Carregando usuários...
            </td>
        </tr>
    `;
    
    try {
        const response = await fetch(GRAPHQL_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({
                query: `
                    query {
                        users {
                            id
                            name
                            email
                        }
                    }
                `
            })
        });

        const result = await response.json();
        
        if (result.data && result.data.users) {
            displayUsers(result.data.users);
            updateStats(result.data.users);
        } else {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center text-danger">
                        <i class="fas fa-exclamation-triangle me-2"></i>
                        Erro ao carregar usuários
                    </td>
                </tr>
            `;
        }
    } catch (error) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="4" class="text-center text-danger">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Erro de conexão
                </td>
            </tr>
        `;
        console.error('Load users error:', error);
    }
}

function displayUsers(users) {
    const tableBody = document.getElementById('usersTableBody');
    
    if (users.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="4" class="text-center text-muted">
                    <i class="fas fa-users me-2"></i>Nenhum usuário encontrado
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = users.map(user => `
        <tr>
            <td><span class="badge bg-primary">${user.id}</span></td>
            <td>
                <div class="d-flex align-items-center">
                    <div class="avatar-sm bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2">
                        ${user.name.charAt(0).toUpperCase()}
                    </div>
                    ${user.name}
                </div>
            </td>
            <td>${user.email}</td>
            <td>
                <div class="btn-group" role="group">
                    <button class="btn btn-sm btn-outline-primary" onclick="editUser(${user.id})" title="Editar">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteUser(${user.id})" title="Excluir">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function updateStats(users) {
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('onlineUsers').textContent = Math.floor(users.length * 0.3);
    document.getElementById('newUsers').textContent = Math.floor(users.length * 0.1);
}

// User Management Functions
async function editUser(userId) {
    const user = await getUserById(userId);
    if (user) {
        showAlert(`Editar usuário: ${user.name}`, 'info');
    }
}

async function getUserById(userId) {
    try {
        const response = await fetch(GRAPHQL_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({
                query: `
                    query GetUser($id: ID!) {
                        user(id: $id) {
                            id
                            name
                            email
                        }
                    }
                `,
                variables: { id: userId }
            })
        });

        const result = await response.json();
        return result.data ? result.data.user : null;
    } catch (error) {
        console.error('Get user error:', error);
        return null;
    }
}

async function deleteUser(userId) {
    if (!confirm('Tem certeza que deseja excluir este usuário?')) {
        return;
    }
    
    showLoading('Excluindo usuário...');
    
    try {
        const response = await fetch(GRAPHQL_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({
                query: `
                    mutation DeleteUser($id: ID!) {
                        deleteUser(id: $id) {
                            id
                            name
                            email
                        }
                    }
                `,
                variables: { id: userId }
            })
        });

        const result = await response.json();
        
        if (result.data && result.data.deleteUser) {
            hideLoading();
            showAlert('Usuário excluído com sucesso!', 'success');
            loadUsers();
        } else {
            hideLoading();
            showAlert(result.errors ? result.errors[0].message : 'Erro ao excluir usuário', 'danger');
        }
    } catch (error) {
        hideLoading();
        showAlert('Erro de conexão. Tente novamente.', 'danger');
        console.error('Delete user error:', error);
    }
}

function showLoading(text = 'Carregando...') {
    document.getElementById('loadingText').textContent = text;
    const modal = new bootstrap.Modal(document.getElementById('loadingModal'));
    modal.show();
}

function hideLoading() {
    const modal = bootstrap.Modal.getInstance(document.getElementById('loadingModal'));
    if (modal) {
        modal.hide();
    }
}

function showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alertContainer');
    const alertId = 'alert-' + Date.now();
    
    const alertHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert" id="${alertId}">
            <i class="fas fa-${getAlertIcon(type)} me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    alertContainer.insertAdjacentHTML('beforeend', alertHTML);

    setTimeout(() => {
        const alert = document.getElementById(alertId);
        if (alert) {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }
    }, 5000);
}

function getAlertIcon(type) {
    const icons = {
        'success': 'check-circle',
        'danger': 'exclamation-triangle',
        'warning': 'exclamation-circle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}
