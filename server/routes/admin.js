const express = require('express');
const db = require('../database');
const router = express.Router();

// Admin Login
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    // Hardcoded credentials as requested
    if (email === 'admin' && password === 'admin123') {
        const jwt = require('jsonwebtoken');
        // Use a consistent secret (should be in .env)
        const token = jwt.sign({ id: 'admin', email: 'admin' }, process.env.JWT_SECRET || 'secret-key', { expiresIn: '1h' });
        res.json({ message: 'Login successful', token: token });
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

// Get All Orders (with User Info)
router.get('/orders', (req, res) => {
    // In a real app, middleware would verify the admin token here.

    const sql = `
        SELECT 
            u.name as user_name, 
            u.email as user_email, 
            o.id as order_id, 
            o.total_amount, 
            o.status, 
            o.created_at as order_date,
            o.billing_address_1
        FROM users u
        LEFT JOIN orders o ON u.id = o.user_id
        ORDER BY o.created_at DESC
    `;

    db.all(sql, [], (err, rows) => {
        if (err) {
            console.error('Error fetching admin data:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(rows);
    });
});

// Update Order Status
router.put('/orders/:id/status', (req, res) => {
    // Note: In a real app, verify admin token here
    const orderId = req.params.id;
    const { status } = req.body;

    if (!['Pending', 'Getting Pack', 'On the Way', 'Delivered'].includes(status)) {
        return res.status(400).json({ error: 'Invalid status' });
    }

    const sql = `UPDATE orders SET status = ? WHERE id = ?`;
    
    db.run(sql, [status, orderId], function(err) {
        if (err) {
            console.error('Error updating status:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json({ message: 'Status updated successfully' });
    });
});

module.exports = router;
