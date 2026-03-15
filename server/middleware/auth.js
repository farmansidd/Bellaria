const jwt = require('jsonwebtoken');
require('dotenv').config();

const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];

    console.log('VerifyToken Middleware Hit');
    console.log('Headers:', req.headers);
    console.log('Token received:', token);

    if (!token) {
        console.log('No token provided');
        return res.status(403).json({ error: 'No token provided' });
    }

    try {
        // Remove 'Bearer ' prefix if present
        const tokenString = token.startsWith('Bearer ') ? token.slice(7, token.length) : token;
        // Handle potential extra spaces
        const finalToken = tokenString.trim();

        console.log('Token to verify:', finalToken);
        console.log('Secret being used:', process.env.JWT_SECRET || 'secret-key');

        const decoded = jwt.verify(finalToken, process.env.JWT_SECRET || 'secret-key', { algorithms: ['HS256'] });
        req.user = decoded;
        console.log('Token Verified. User:', decoded);
        next();
    } catch (err) {
        console.error('Token Verification Failed:', err.message);
        return res.status(401).json({ error: 'Unauthorized', details: err.message });
    }
};

module.exports = verifyToken;
