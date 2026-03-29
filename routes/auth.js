const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const speakeasy = require('speakeasy');
const QRCode = require('qrcode');
const { addUser, findUser, users } = require('../models/user');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

router.post('/register', async (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password || !['admin', 'user'].includes(role)) {
    return res.status(400).json({ message: 'Invalid input. Role must be admin or user.' });
  }

  const existingUser = findUser(username);
  if (existingUser) return res.status(400).json({ message: 'User exists' });

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = addUser(username, hashedPassword, role);
  const fullUser = users.find(u => u.id === newUser.id);
  const token = jwt.sign({ id: newUser.id, username: newUser.username, role: newUser.role, hasMFA: fullUser.hasMFA }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token, user: { id: newUser.id, username: newUser.username, role: newUser.role, hasMFA: fullUser.hasMFA } });
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = findUser(username);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, username: user.username, role: user.role, hasMFA: user.hasMFA }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token, user: { id: user.id, username: user.username, role: user.role, hasMFA: user.hasMFA } });
});

router.post('/mfa/setup', verifyToken, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const secret = speakeasy.generateSecret({ name: `AccessControl (${user.username})`, issuer: 'AccessControlDemo' });
  user.mfaSecret = secret.base32;
  user.hasMFA = true;

  QRCode.toDataURL(secret.otpauth_url, (err, data_url) => {
    if (err) return res.status(500).json({ message: 'QR generation failed' });
    res.json({ secret: secret.base32, qr: data_url });
  });
});

router.post('/mfa/verify', verifyToken, (req, res) => {
  const { token: totp } = req.body;
  const user = users.find(u => u.id === req.user.id);
  if (!user || !user.mfaSecret) return res.status(400).json({ message: 'MFA not set up' });

  const verified = speakeasy.totp.verify({
    secret: user.mfaSecret,
    encoding: 'base32',
    token: totp,
    window: 1
  });

  if (verified) {
    const mfaToken = jwt.sign({ ...req.user, mfaVerified: true }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ mfaToken });
  } else {
    res.status(401).json({ message: 'Invalid TOTP' });
  }
});

module.exports = router;
