/**
 * AMPIfy — Application Logic
 * Form handling, Auth simulation, and Dashboard interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // Shared functionality
    initPasswordToggle();

    // Determine current page
    const signupForm = document.getElementById('signupForm');
    const loginForm = document.getElementById('loginForm');
    const linksTableBody = document.getElementById('linksTableBody');

    if (signupForm) initSignup(signupForm);
    if (loginForm) initLogin(loginForm);
    if (linksTableBody) initDashboard();
});

/* --- Password Visibility Toggle --- */
function initPasswordToggle() {
    const toggleBtn = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');

    if (toggleBtn && passwordInput) {
        toggleBtn.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            // Update icon
            if (type === 'text') {
                toggleBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
            } else {
                toggleBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
            }
        });
    }
}

/* --- Signup Page Logic --- */
function initSignup(form) {
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const passInput = document.getElementById('password');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        // Reset errors
        document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
        document.querySelectorAll('input').forEach(el => el.classList.remove('error'));

        // Validate
        if (!nameInput.value.trim()) {
            showError('nameError', 'Please enter your name', nameInput);
            isValid = false;
        }

        if (!validateEmail(emailInput.value)) {
            showError('emailError', 'Please enter a valid email', emailInput);
            isValid = false;
        }

        if (passInput.value.length < 8) {
            showError('passwordError', 'Password must be at least 8 characters', passInput);
            isValid = false;
        }

        if (isValid) {
            const btn = document.getElementById('signupBtn');
            btn.classList.add('loading');
            btn.textContent = 'Creating...';

            // Simulate API call
            setTimeout(() => {
                localStorage.setItem('user', JSON.stringify({
                    name: nameInput.value,
                    email: emailInput.value
                }));
                window.location.href = 'dashboard.html';
            }, 1200);
        }
    });
}

/* --- Login Page Logic --- */
function initLogin(form) {
    const emailInput = document.getElementById('email');
    const passInput = document.getElementById('password');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        // Reset errors
        document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
        document.querySelectorAll('input').forEach(el => el.classList.remove('error'));

        if (!validateEmail(emailInput.value)) {
            showError('emailError', 'Please enter a valid email', emailInput);
            isValid = false;
        }

        if (passInput.value.length < 8) {
            showError('passwordError', 'Password is too short', passInput);
            isValid = false;
        }

        if (isValid) {
            const btn = document.getElementById('loginBtn');
            btn.classList.add('loading');
            btn.textContent = 'Logging in...';

            // Simulate API call
            setTimeout(() => {
                const existingUser = JSON.parse(localStorage.getItem('user'));
                if (!existingUser) {
                    localStorage.setItem('user', JSON.stringify({
                        name: 'Demo User',
                        email: emailInput.value
                    }));
                }
                window.location.href = 'dashboard.html';
            }, 1000);
        }
    });
}

/* --- Dashboard Logic --- */
const PLATFORMS = {
    twitter: { name: 'Twitter / X', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>' },
    instagram: { name: 'Instagram', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>' },
    youtube: { name: 'YouTube', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>' },
    facebook: { name: 'Facebook', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>' },
    linkedin: { name: 'LinkedIn', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>' },
    tiktok: { name: 'TikTok', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>' },
    website: { name: 'Website', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>' }
};

let monitoredLinks = [
    { id: 1, platform: 'twitter', url: 'https://twitter.com/ampify', status: 'up', lastChecked: 'Just now', uptime: '99.9%' },
    { id: 2, platform: 'instagram', url: 'https://instagram.com/ampify_social', status: 'up', lastChecked: '2 mins ago', uptime: '100%' },
    { id: 3, platform: 'youtube', url: 'https://youtube.com/c/ampify_tech', status: 'down', lastChecked: '5 mins ago', uptime: '98.5%' },
    { id: 4, platform: 'linkedin', url: 'https://linkedin.com/company/ampify', status: 'checking', lastChecked: 'Checking...', uptime: '99.1%' }
];

function initDashboard() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        document.getElementById('displayUserName').textContent = user.name;
        document.querySelector('.user-avatar').textContent = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
    } else {
        window.location.href = 'login.html';
        return;
    }

    renderLinks();
    updateStats();

    // Modal logic
    const modal = document.getElementById('addLinkModal');
    const addBtn = document.getElementById('addLinkBtn');
    const closeBtn = document.querySelector('.close-modal');
    const addForm = document.getElementById('addLinkForm');

    addBtn.addEventListener('click', () => modal.classList.add('active'));
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    window.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });

    addForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const platform = document.getElementById('platformSelect').value;
        const url = document.getElementById('urlInput').value;

        const newLink = {
            id: Date.now(),
            platform,
            url,
            status: 'checking',
            lastChecked: 'Checking...',
            uptime: '100%'
        };

        monitoredLinks.unshift(newLink);
        renderLinks();
        updateStats();
        modal.classList.remove('active');
        addForm.reset();

        // Simulate "found" after 3 seconds
        setTimeout(() => {
            const link = monitoredLinks.find(l => l.id === newLink.id);
            if (link) {
                link.status = 'up';
                link.lastChecked = 'Just now';
                renderLinks();
                updateStats();
            }
        }, 3000);
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    });
}

function renderLinks() {
    const tableBody = document.getElementById('linksTableBody');
    tableBody.innerHTML = '';

    monitoredLinks.forEach(link => {
        const platform = PLATFORMS[link.platform];
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="platform-cell">
                    <span class="platform-icon">${platform.icon}</span>
                    <span>${platform.name}</span>
                </div>
            </td>
            <td><div class="url-cell">${link.url}</div></td>
            <td>
                <span class="status-badge status-${link.status}">
                    <span class="status-indicator"></span>
                    ${capitalize(link.status)}
                </span>
            </td>
            <td>${link.lastChecked}</td>
            <td>${link.uptime}</td>
            <td>
                <button class="btn-action" onclick="deleteLink(${link.id})">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function updateStats() {
    document.getElementById('totalLinksCount').textContent = monitoredLinks.length;
    document.getElementById('activeLinksCount').textContent = monitoredLinks.filter(l => l.status === 'up').length;
    document.getElementById('downLinksCount').textContent = monitoredLinks.filter(l => l.status === 'down').length;
}

window.deleteLink = (id) => {
    monitoredLinks = monitoredLinks.filter(l => l.id !== id);
    renderLinks();
    updateStats();
};

/* --- Helpers --- */
function validateEmail(email) {
    return String(email)
        .toLowerCase()
        .match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
}

function showError(id, msg, input) {
    document.getElementById(id).textContent = msg;
    input.classList.add('error');
}

function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
}
