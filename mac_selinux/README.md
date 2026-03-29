# Mandatory Access Control (MAC) with SELinux Demo

**Req**: WSL2 Ubuntu (`wsl --install` → reboot → `wsl`).

**Setup**:
```
cd /mnt/c/Users/travis/Desktop/ACCESS\ CONTROL\ MECHANISMS/mac_selinux
chmod +x *.sh
sudo ./install_selinux.sh
```

**Demo**:
```
sudo ./test_mac.sh
```

**What it does**:
1. Install/enable SELinux enforcing.
2. Compile custom policy `demo_policy.te` (allow httpd_t read /var/log only).
3. Test violation → AVC denial in `ausearch -m AVC`.

**Logs**: `sudo ausearch -m AVC -ts recent` shows violations (MAC enforcement).

SELinux MAC: System-wide labels/policies override DAC.

**Note**: First SELinux activate reboots WSL.
