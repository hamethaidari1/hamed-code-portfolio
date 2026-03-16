const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { verifyToken } = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');
const jwt = require('jsonwebtoken');

// Optional auth middleware to identify admins but allow public access
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (token) {
    try {
      req.user = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      // Ignore invalid token for optional auth
    }
  }
  next();
};

// Public routes (with optional auth to allow admins to see drafts)
router.get('/', optionalAuth, projectController.getProjects);
router.get('/:id', optionalAuth, projectController.getProjectById);

// Admin only routes
router.post('/', verifyToken, adminOnly, projectController.createProject);

router.put('/:id', verifyToken, adminOnly, projectController.updateProject);

router.delete('/:id', verifyToken, adminOnly, projectController.deleteProject);

router.patch('/:id/feature', verifyToken, adminOnly, projectController.toggleFeature);

module.exports = router;
