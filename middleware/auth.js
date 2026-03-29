const jwt = require('jsonwebtoken');
const speakeasy = require('speakeasy');
const { users } = require('../models/user');

const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = decoded;
    next();
  });
};

const checkRole = (requiredRole) => (req, res, next) => {
  if (!req.user || req.user.role !== requiredRole) {
    return res.status(403).json({ message: `Access denied. Requires ${requiredRole} role.` });
  }
  next();
};

const checkMFA = (req, res, next) => {
  if (!req.user.mfaVerified) {
    return res.status(403).json({ message: 'MFA verification required for this action.' });
  }
  next();
};

module.exports = { verifyToken, checkRole, checkMFA };
