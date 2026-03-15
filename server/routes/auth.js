const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../database');
const { sendEmail } = require('../utils/email');
require('dotenv').config();

const router = express.Router();
const SECRET_KEY = process.env.JWT_SECRET || 'secret-key'; // Match middleware fallback
const OTP_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes

// Helper: Generate 6-digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// -------------------------------------------------------------------------
// REGISTRATION FLOW
// -------------------------------------------------------------------------

// 1. Initiate Registration (Send OTP)
router.post('/register-init', (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });

    // Check if user already exists
    db.get('SELECT id FROM users WHERE email = ?', [email], (err, row) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (row) return res.status(400).json({ error: 'Email already registered' });

        // Generate and Save OTP
        const otp = generateOTP();
        const expiresAt = Date.now() + OTP_EXPIRY_MS;

        // Clean up old OTPs for this email
        db.run('DELETE FROM otps WHERE email = ? AND purpose = ?', [email, 'register'], (err) => {
            if (err) console.error(err);

            db.run('INSERT INTO otps (email, otp_code, expires_at, purpose) VALUES (?, ?, ?, ?)',
                [email, otp, expiresAt, 'register'],
                async (err) => {
                    if (err) return res.status(500).json({ error: 'Failed to save OTP' });

                    await sendEmail(email, 'Your Verification Code', `Your OTP for registration is: ${otp}`);
                    res.json({ message: 'OTP sent to email' });
                }
            );
        });
    });
});

// 2. Complete Registration (Verify OTP + Create User)
router.post('/register-verify', async (req, res) => {
    const { email, otp, password, name } = req.body;
    if (!email || !otp || !password || !name) return res.status(400).json({ error: 'All fields are required' });

    // Verify OTP
    db.get('SELECT * FROM otps WHERE email = ? AND purpose = ?', [email, 'register'], async (err, row) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (!row) return res.status(400).json({ error: 'Invalid or expired OTP' });

        if (row.otp_code !== otp) return res.status(400).json({ error: 'Invalid OTP' });
        if (Date.now() > row.expires_at) return res.status(400).json({ error: 'OTP expired' });

        // Hash Password
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        // Create User
        db.run('INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)', [email, hash, name], function (err) {
            if (err) return res.status(500).json({ error: 'Failed to create user' });

            const userId = this.lastID; // Capture the new user ID

            // Cleanup OTP
            db.run('DELETE FROM otps WHERE email = ?', [email]);

            // Generate Token for Auto-Login
            const token = jwt.sign({ id: userId, email: email }, SECRET_KEY, { expiresIn: '1h', algorithm: 'HS256' });

            res.status(201).json({
                message: 'User registered successfully',
                token: token,
                user: { id: userId, name: name, email: email }
            });
        });
    });
});

// -------------------------------------------------------------------------
// LOGIN FLOW
// -------------------------------------------------------------------------

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (!user) return res.status(400).json({ error: 'Invalid credentials' });

        const match = await bcrypt.compare(password, user.password_hash);
        if (!match) return res.status(400).json({ error: 'Invalid credentials' });

        // Create Token
        const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '1h', algorithm: 'HS256' });
        res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
    });
});

// -------------------------------------------------------------------------
// PASSWORD RESET FLOW
// -------------------------------------------------------------------------

// 1. Initiate Reset (Send OTP)
router.post('/forgot-password', (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });

    // Check if user exists
    db.get('SELECT id FROM users WHERE email = ?', [email], (err, row) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (!row) return res.status(404).json({ error: 'User not found' });

        const otp = generateOTP();
        const expiresAt = Date.now() + OTP_EXPIRY_MS;

        db.run('DELETE FROM otps WHERE email = ? AND purpose = ?', [email, 'reset'], (err) => {
            db.run('INSERT INTO otps (email, otp_code, expires_at, purpose) VALUES (?, ?, ?, ?)',
                [email, otp, expiresAt, 'reset'],
                async (err) => {
                    if (err) return res.status(500).json({ error: 'Failed to save OTP' });
                    await sendEmail(email, 'Password Reset Code', `Your OTP for password reset is: ${otp}`);
                    res.json({ message: 'OTP sent to email' });
                }
            );
        });
    });
});

// 2. Complete Reset (Verify OTP + Update Password)
router.post('/reset-password', async (req, res) => {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) return res.status(400).json({ error: 'All fields are required' });

    db.get('SELECT * FROM otps WHERE email = ? AND purpose = ?', [email, 'reset'], async (err, row) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (!row) return res.status(400).json({ error: 'Invalid or expired OTP' });

        if (row.otp_code !== otp) return res.status(400).json({ error: 'Invalid OTP' });
        if (Date.now() > row.expires_at) return res.status(400).json({ error: 'OTP expired' });

        // Update Password
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(newPassword, salt);

        db.run('UPDATE users SET password_hash = ? WHERE email = ?', [hash, email], (err) => {
            if (err) return res.status(500).json({ error: 'Failed to update password' });

            db.run('DELETE FROM otps WHERE email = ?', [email]);
            res.json({ message: 'Password updated successfully' });
        });
    });
});

module.exports = router;
