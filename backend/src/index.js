const express = require('express');
const session = require('express-session');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const passport = require('passport');
require('dotenv').config();

// Initialize passport config BEFORE routes
require('./config/passport');

const authRoutes = require('./routes/auth');
const newsRoutes = require('./routes/news');
const projectsRoutes = require('./routes/projects');
const uploadRoutes = require('./routes/upload');
const paymentsRoutes = require('./routes/payments');

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middleware
app.use(helmet({
  crossOriginResourcePolicy: false,
}));
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:8080',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Added for form POSTs

// Session configuration
app.use(session({
  secret: process.env.JWT_SECRET || 'secret',
  resave: false,
  saveUninitialized: true,
  cookie: { 
    secure: process.env.NODE_ENV === 'production',
    maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
  }
}));

// Initialize passport middleware
app.use(passport.initialize());
app.use(passport.session()); // Optional, if using sessions with passport

// Serve static files for uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Rate limiting
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // 10 requests per windowMs
  message: { error: 'Too many requests from this IP, please try again after 15 minutes' }
});

// Routes
app.use('/api/auth', authRoutes); // Remove authLimiter for OAuth redirects
app.use('/api/news', newsRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/payments', paymentsRoutes);

// POST /set-language route
 app.post('/api/set-language', (req, res) => {
   const { language } = req.body;
   if (language) {
     req.session.language = language;
     // Redirect back to the frontend page that initiated the request
     const referer = req.get('referer') || process.env.FRONTEND_URL || 'http://localhost:8080';
     return res.redirect(referer);
   }
   return res.status(400).json({ error: 'Language is required' });
 });

// GET /get-language route
app.get('/api/get-language', (req, res) => {
  res.json({ language: req.session.language || 'en' });
});

// Basic health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Auth server is running' });
});

const initDB = require('./config/initDB');

const startServer = async () => {
  // Initialize Database
  await initDB();

  // Start Express
  app.listen(PORT, () => {
    console.log(`Auth server running on port ${PORT}`);
  });
};

startServer();
