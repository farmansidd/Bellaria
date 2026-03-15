const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./server/database');
const authRoutes = require('./server/routes/auth'); // We will create this next

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Redirect root to register page
app.get('/', (req, res) => {
    res.redirect('/register.html');
});

app.use(express.static('public')); // Serve static files from public directory

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/orders', require('./server/routes/orders'));
app.use('/api/admin', require('./server/routes/admin'));
app.use('/api/cart', require('./server/routes/cart'));

app.get('/index(.html)?', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
