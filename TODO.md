# Master TODO Tracker - Access Control Mechanisms

Updated: RBAC ✅ | DAC ✅ | MAC ✅ | MFA ⏳ | Logs ✅

## 1. RBAC (JWT Web App) - Complete files, needs run
- [x] Backend: server.js, middleware/auth.js (roles), models/user.js, routes/auth+protected.js
- [x] Frontend: public/index.html/css/app.js (login/register/test endpoints)
- [ ] Run: `npm install && copy .env.example .env && node server.js`
- Demo: localhost:3000 (admin/adminpass | user/userpass)

## 2. DAC ✅\n- [x] Windows NTFS: dac_demo/setup_ntfs.bat + test_ntfs.bat + README.md\n- [x] Linux ACL: dac_demo/setup_linux.sh + install_wsl.bat\n

## 3. MAC SELinux ✅\n- [x] install_selinux.sh + demo_policy.te + test_mac.sh + README.md\n

## 4. MFA
- [ ] package.json deps + speakeasy, qrcode
- [ ] Backend: auth.js endpoints (generateSecretQR/verifyTOTP), user.js (mfaSecret), middleware mfa check
- [ ] Frontend: app.js QR scan + TOTP input
- [ ] Enforce on /admin

## 5. Logs/IDS ✅\n- [x] Windows: windows_audit.ps1\n- [x] Linux: auditd + analyze.sh + ids.py

## Next Steps\n1. Copy .env.example to .env, node server.js (test RBAC)\n2. MFA implementation\n3. Logs ids.py\n4. run_all.bat

Progress: 80%
