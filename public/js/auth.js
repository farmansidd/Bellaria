const API_BASE = 'http://localhost:3000/api/auth';

/**
 * UTILITY: Show/Hide Elements
 */
const show = (id) => document.getElementById(id).style.display = 'block';
const hide = (id) => document.getElementById(id).style.display = 'none';
const setText = (id, text) => document.getElementById(id).innerText = text;
const getValue = (id) => document.getElementById(id).value;

/**
 * REGISTRATION FLOW
 */
async function sendRegisterOTP() {
    const email = getValue('reg-email');
    if (!email) return alert('Please enter email');

    try {
        const res = await fetch(`${API_BASE}/register-init`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });
        const data = await res.json();

        if (res.ok) {
            hide('reg-step-1');
            show('reg-step-2');
            alert('OTP sent to console (simulated email)');
        } else {
            alert(data.error);
        }
    } catch (e) {
        console.error(e);
        alert('Error sending OTP');
    }
}

async function verifyRegisterOTPAndCreate() {
    const email = getValue('reg-email'); // Persisted from step 1 input
    const otp = getValue('reg-otp');
    const name = getValue('reg-name');
    const password = getValue('reg-password');

    if (!otp || !name || !password) return alert('Please fill all fields');

    try {
        const res = await fetch(`${API_BASE}/register-verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, otp, name, password })
        });
        const data = await res.json();

        if (res.ok) {
            if (data.token) {
                // Auto-login
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                alert('Registration Successful! Redirecting...');
                window.location.href = 'index.html';
            } else {
                // Fallback for older API behavior
                alert('Registration Successful! Please Login.');
                window.location.href = 'login.html';
            }
        } else {
            alert(data.error);
        }
    } catch (e) {
        console.error(e);
        alert('Registration Failed');
    }
}

/**
 * LOGIN FLOW
 */
async function login() {
    const email = getValue('login-email');
    const password = getValue('login-password');

    try {
        const res = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();

        if (res.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            alert('Login Successful');
            window.location.href = 'index.html';
        } else {
            alert(data.error);
        }
    } catch (e) {
        console.error(e);
        alert('Login Error');
    }
}

/**
 * FORGOT PASSWORD FLOW
 */
async function sendResetOTP() {
    const email = getValue('reset-email');
    if (!email) return alert('Please enter email');

    try {
        const res = await fetch(`${API_BASE}/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });
        const data = await res.json();

        if (res.ok) {
            hide('reset-step-1');
            show('reset-step-2');
            alert('OTP sent to console');
        } else {
            alert(data.error);
        }
    } catch (e) {
        console.error(e);
        alert('Error sending OTP');
    }
}

async function resetPassword() {
    const email = getValue('reset-email');
    const otp = getValue('reset-otp');
    const newPassword = getValue('reset-new-password');

    try {
        const res = await fetch(`${API_BASE}/reset-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, otp, newPassword })
        });
        const data = await res.json();

        if (res.ok) {
            alert('Password Updated! Please Login.');
            window.location.reload(); // Back to login state
        } else {
            alert(data.error);
        }
    } catch (e) {
        console.error(e);
        alert('Reset Failed');
    }
}
