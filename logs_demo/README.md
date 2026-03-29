# Access Control Logs ^& IDS Demo

## Windows
```
powershell -ExecutionPolicy Bypass -File windows_audit.ps1
```
Queries Security log event 4625 (failed logins), detects brute-force (>5/IP), report + netsh IP block.

## Linux Auditd (WSL)
```
wsl
cd /mnt/c/Users/travis/Desktop/ACCESS CONTROL MECHANISMS/logs_demo
chmod +x *.sh
sudo ./auditd_setup.sh
./analyze.sh
```

Audit auth failures, report violations, auto response (iptables ban).

## IDS Logic
- Count failed attempts/IP.
- Threshold 5 → Block 10min.
- Reports: JSON/CSV.
