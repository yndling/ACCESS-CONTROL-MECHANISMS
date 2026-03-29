# MFA Task TODO

## Progress

### 1: [ ] Update deps
- package.json + npm install

### 2: [ ] Backend updates
- models/user.js (fields, real hashes)
- routes/auth.js (mfa endpoints)
- middleware/auth.js (mfa verify)
- routes/protected.js (enforce)
- server.js, logger.js

### 3: [ ] Frontend
- public/index.html, app.js (QR/TOTP)

**Next: 1**

**Demo**: Login pw → TOTP verify → admin access logged.
