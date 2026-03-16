const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const { verifyToken } = require('../middleware/auth');
const axios = require('axios'); // Added missing import for axios used in OAuth callbacks

// == REGULAR AUTH ROUTES ==

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    const exists = await pool.query(
      'SELECT id FROM users WHERE email = $1', 
      [email]
    );
    if (exists.rows.length > 0) {
      return res.status(400).json({ 
        error: 'Email already exists' 
      });
    }
    
    const hash = await bcrypt.hash(password, 12);
    const result = await pool.query(
      `INSERT INTO users (username, email, password_hash, role)
       VALUES ($1, $2, $3, 'user') RETURNING id, username, 
       email, role`,
      [username, email, hash]
    );
    
    const user = result.rows[0];
    const token = jwt.sign(
      { id: user.id, email: user.email, 
        role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    
    res.status(201).json({ token, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    
    if (result.rows.length === 0) {
      return res.status(401).json({ 
        error: 'Invalid credentials' 
      });
    }
    
    const user = result.rows[0];
    const valid = await bcrypt.compare(
      password, user.password_hash
    );
    
    if (!valid) {
      return res.status(401).json({ 
        error: 'Invalid credentials' 
      });
    }
    
    await pool.query(
      'UPDATE users SET last_login = NOW() WHERE id = $1',
      [user.id]
    );
    
    const token = jwt.sign(
      { id: user.id, email: user.email, 
        role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    
    res.json({ 
      token, 
      user: { 
        id: user.id, 
        username: user.username,
        email: user.email, 
        role: user.role 
      } 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get current user
router.get('/me', verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, username, email, role, 
       created_at FROM users WHERE id = $1`,
      [req.user.id]
    );
    res.json({ user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Logout
router.post('/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

// == GOOGLE OAUTH ==
router.get('/google', (req, res) => {
  const googleAuthURL = 
    'https://accounts.google.com/o/oauth2/v2/auth?' + 
    new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID,
      redirect_uri: `http://localhost:5000/api/auth/google/callback`,
      response_type: 'code',
      scope: 'openid email profile',
      access_type: 'offline'
    });
  res.redirect(googleAuthURL);
});

router.get('/google/callback', async (req, res) => {
  try {
    const { code } = req.query;
    
    const tokenRes = await axios.post(
      'https://oauth2.googleapis.com/token',
      {
        code,
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: `http://localhost:5000/api/auth/google/callback`,
        grant_type: 'authorization_code'
      }
    );
    
    const { access_token } = tokenRes.data;
    const userRes = await axios.get(
      'https://www.googleapis.com/oauth2/v2/userinfo',
      { headers: { Authorization: `Bearer ${access_token}` } }
    );
    
    const { email, name } = userRes.data;
    
    let user = await pool.query(
      'SELECT * FROM users WHERE email = $1', [email]
    );
    
    if (user.rows.length === 0) {
      user = await pool.query(
        `INSERT INTO users 
         (username, email, password_hash, role)
         VALUES ($1, $2, $3, 'user') RETURNING *`,
        [name.replace(/\s/g, '_'), email, 'google_oauth']
      );
    }
    
    const userData = user.rows[0];
    const token = jwt.sign(
      { id: userData.id, email: userData.email,
        role: userData.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    const userJSON = encodeURIComponent(JSON.stringify({
      id: userData.id,
      username: userData.username,
      email: userData.email,
      role: userData.role
    }));
    
    res.redirect(
      `${process.env.FRONTEND_URL}/auth/callback?token=${token}&user=${userJSON}`
    );
  } catch (err) {
    console.error('Google OAuth error:', err.message);
    res.redirect(
      `${process.env.FRONTEND_URL}/login?error=google_failed`
    );
  }
});

// == GITHUB OAUTH ==
router.get('/github', (req, res) => {
  const githubAuthURL = 
    'https://github.com/login/oauth/authorize?' + 
    new URLSearchParams({
      client_id: process.env.GITHUB_CLIENT_ID,
      redirect_uri: `http://localhost:5000/api/auth/github/callback`,
      scope: 'user:email'
    });
  res.redirect(githubAuthURL);
});

router.get('/github/callback', async (req, res) => {
  try {
    const { code } = req.query;
    
    const tokenRes = await axios.post(
      'https://github.com/login/oauth/access_token',
      {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: `http://localhost:5000/api/auth/github/callback`
      },
      { headers: { Accept: 'application/json' } }
    );
    
    const { access_token } = tokenRes.data;
    
    const userRes = await axios.get(
      'https://api.github.com/user',
      { headers: { Authorization: `Bearer ${access_token}` } }
    );
    
    const emailRes = await axios.get(
      'https://api.github.com/user/emails',
      { headers: { Authorization: `Bearer ${access_token}` } }
    );
    
    const primaryEmail = emailRes.data.find(
      e => e.primary
    )?.email || userRes.data.email;
    
    const username = userRes.data.login;
    
    let user = await pool.query(
      'SELECT * FROM users WHERE email = $1', 
      [primaryEmail]
    );
    
    if (user.rows.length === 0) {
      user = await pool.query(
        `INSERT INTO users 
         (username, email, password_hash, role)
         VALUES ($1, $2, $3, 'user') RETURNING *`,
        [username, primaryEmail, 'github_oauth']
      );
    }
    
    const userData = user.rows[0];
    const token = jwt.sign(
      { id: userData.id, email: userData.email,
        role: userData.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    const userJSON = encodeURIComponent(JSON.stringify({
      id: userData.id,
      username: userData.username,
      email: userData.email,
      role: userData.role
    }));
    
    res.redirect(
      `${process.env.FRONTEND_URL}/auth/callback?token=${token}&user=${userJSON}`
    );
  } catch (err) {
    console.error('GitHub OAuth error:', err.message);
    res.redirect(
      `${process.env.FRONTEND_URL}/login?error=github_failed`
    );
  }
});

module.exports = router;
