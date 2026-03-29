@echo off
echo Access Control Mechanisms Demo Runner
echo =====================================
echo.

echo 1. RBAC + MFA Web App
echo   node server.js ^& start http://localhost:3000
echo.

echo 2. DAC Windows NTFS
echo   cd dac_demo ^& setup_ntfs.bat ^& test_ntfs.bat
echo.

echo 3. DAC Linux ACL (WSL)
echo   dac_demo\\install_wsl.bat then wsl bash setup_linux.sh
echo.

echo 4. MAC SELinux (WSL)
echo   wsl cd /mnt/c/Users/travis/Desktop/ACCESS\ CONTROL\ MECHANISMS/mac_selinux ^& sudo ./install_selinux.sh ^& sudo ./test_mac.sh
echo.

echo 5. Logs IDS
echo   Windows: powershell windows_audit.ps1
echo   Linux: wsl cd logs_demo ^& sudo ./auditd_setup.sh ^& ./analyze.sh ^& python3 ids.py
echo.

pause
