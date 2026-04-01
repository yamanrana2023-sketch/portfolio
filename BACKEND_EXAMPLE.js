/**
 * Example Backend Implementation
 * This is a sample Node.js Express backend for the Admin Panel
 * 
 * Prerequisites:
 * - Node.js and npm installed
 * - Express.js
 * - jsonwebtoken for JWT auth
 * - bcryptjs for password hashing
 * - MongoDB or similar database
 */

// ============================================
// Installation Commands
// ============================================
/*
npm init -y
npm install express cors dotenv jsonwebtoken bcryptjs mongoose
npm install --save-dev nodemon @types/express
*/

// ============================================
// Example Implementation (Backend Server)
// ============================================

/*
// server.js
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173', // Local dev
    'https://your-domain.vercel.app' // Production
  ]
}));
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin@123';

// ============================================
// Authentication Routes
// ============================================

app.post('/api/admin/login', async (req, res) => {
  try {
    const { password } = req.body;

    // Validate password
    if (password !== ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { role: 'admin', iat: Date.now() },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ 
      token,
      user: { 
        id: 'admin', 
        username: 'admin' 
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

app.get('/api/admin/verify', authenticateToken, (req, res) => {
  res.json({ valid: true });
});

app.post('/api/admin/logout', authenticateToken, (req, res) => {
  res.json({ message: 'Logout successful' });
});

// ============================================
// Portfolio Routes (Example)
// ============================================

// Mock portfolio data (replace with database)
let portfolioItems = [
  {
    id: '1',
    title: 'Project 1',
    description: 'Amazing React project',
    date: '2024-01-15',
    category: 'Web'
  }
];

app.get('/api/portfolio', authenticateToken, (req, res) => {
  res.json(portfolioItems);
});

app.post('/api/portfolio', authenticateToken, (req, res) => {
  const { title, description, date, category } = req.body;
  
  const newItem = {
    id: Date.now().toString(),
    title,
    description,
    date,
    category
  };
  
  portfolioItems.push(newItem);
  res.status(201).json(newItem);
});

app.put('/api/portfolio/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const index = portfolioItems.findIndex(item => item.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  
  portfolioItems[index] = { ...portfolioItems[index], ...req.body };
  res.json(portfolioItems[index]);
});

app.delete('/api/portfolio/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  portfolioItems = portfolioItems.filter(item => item.id !== id);
  res.json({ message: 'Item deleted' });
});

// ============================================
// Middleware
// ============================================

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
}

// ============================================
// Error Handling
// ============================================

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// ============================================
// Start Server
// ============================================

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
*/

// ============================================
// Environment Variables (.env)
// ============================================

/*
JWT_SECRET=your-very-secret-key-here
ADMIN_PASSWORD=admin@123
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/portfolio
*/

// ============================================
// Deployment to Different Platforms
// ============================================

/*
1. Heroku:
   - Create account at https://www.heroku.com
   - Install Heroku CLI
   - heroku create your-app-name
   - git push heroku main

2. Railway:
   - Create account at https://railway.app
   - Connect GitHub repo
   - Auto-deploy on push

3. Render:
   - Create account at https://render.com
   - Create new Web Service
   - Connect GitHub repo

4. AWS/EC2:
   - Launch EC2 instance
   - Install Node.js
   - Deploy using PM2 or Node process manager
   - Configure Nginx as reverse proxy

For production, also implement:
- Database (MongoDB Atlas, PostgreSQL)
- File storage (AWS S3, Cloudinary)
- Email service (SendGrid, Nodemailer)
- Rate limiting
- Input validation
- HTTPS/SSL certificates
*/

export {};
