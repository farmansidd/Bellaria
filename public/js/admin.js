const API_URL = 'http://localhost:3000/api/admin';

document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('admin_token');
    if (token) {
        showDashboard();
    }
});

const loginForm = document.getElementById('login-form');
const loginView = document.getElementById('admin-login');
const dashboardView = document.getElementById('admin-dashboard');
const tableBody = document.getElementById('admin-data-body');

// LOGIN
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('admin-user').value;
    const password = document.getElementById('admin-pass').value;

    try {
        const res = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();

        if (res.ok) {
            localStorage.setItem('admin_token', data.token);
            showDashboard();
        } else {
            alert(data.error);
        }
    } catch (error) {
        console.error(error);
        alert('Login failed');
    }
});

// LOGOUT
document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('admin_token');
    location.reload();
});

// SHOW DASHBOARD & FETCH DATA
function showDashboard() {
    loginView.style.display = 'none';
    dashboardView.style.display = 'block';
    fetchData();
}

async function fetchData() {
    try {
        const res = await fetch(`${API_URL}/orders`);
        const rows = await res.json();

        tableBody.innerHTML = '';

        rows.forEach(row => {
            const tr = document.createElement('tr');

            const hasOrder = row.order_id !== null;
            const status = row.status || 'No Order';
            const amount = row.total_amount ? `₹${row.total_amount}` : '-';
            const date = row.order_date ? new Date(row.order_date).toLocaleDateString() : '-';
            const address = row.billing_address_1 || 'N/A';

            let statusCell = `<td><span class="status-badge status-${status.replace(/\s+/g, '')}">${status}</span></td>`;
            if (hasOrder) {
                statusCell = `<td>
                    <select class="form-control status-select" onchange="updateOrderStatus(${row.order_id}, this.value)" style="width: 140px; padding: 4px; border-radius: 4px;">
                        <option value="Pending" ${status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="Getting Pack" ${status === 'Getting Pack' ? 'selected' : ''}>Getting Pack</option>
                        <option value="On the Way" ${status === 'On the Way' ? 'selected' : ''}>On the Way</option>
                        <option value="Delivered" ${status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                    </select>
                </td>`;
            }

            tr.innerHTML = `
                <td>${row.user_name || 'Guest'}</td>
                <td>${row.user_email || 'N/A'}</td>
                <td>${row.order_id || '-'}</td>
                <td>${date}</td>
                <td>${amount}</td>
                ${statusCell}
                <td>${address}</td>
            `;
            tableBody.appendChild(tr);
        });

    } catch (error) {
        console.error('Error fetching data:', error);
        tableBody.innerHTML = '<tr><td colspan="7" class="text-center text-danger">Failed to load data</td></tr>';
    }
}

// UPDATE ORDER STATUS
window.updateOrderStatus = async function(orderId, newStatus) {
    try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch(`${API_URL}/orders/${orderId}/status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status: newStatus })
        });
        
        const data = await res.json();
        
        if (!res.ok) {
            alert('Failed to update status: ' + (data.error || 'Unknown error'));
            fetchData(); // Reset to backend state
        }
    } catch (error) {
        console.error('Error updating status:', error);
        alert('Failed to update status due to network error');
        fetchData();
    }
};
