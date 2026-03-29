const express = require('express');
const { verifyToken, checkRole, checkMFA } = require('../middleware/auth');

const router = express.Router();

// Public route (no auth)
router.get('/public', (req, res) => {
  res.json({ message: 'Public data accessible to all.' });
});

// User role required
router.get('/user', verifyToken, checkRole('user'), (req, res) => {
  res.json({ message: 'User data. Requires user role or higher.', user: req.user });
});

// Admin only + MFA
router.get('/admin', verifyToken, checkRole('admin'), checkMFA, (req, res) => {
  res.json({ message: 'Admin data. Admin + MFA only.', user: req.user });
});

module.exports = router;
