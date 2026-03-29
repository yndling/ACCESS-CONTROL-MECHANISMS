#!/bin/bash
# Linux Audit Log Analysis
echo "Unauthorized attempts:"
ausearch -k auth-log --failure | head -10

echo "Failed logins count:"
ausearch -m USER_AUTH -sv yes -k auth | wc -l

# Simple IDS: Block IP with >5 fails (example IP from log)
FAILED_IP=$(ausearch -k auth --failure | tail -1 | awk '{print $NF}' | cut -d: -f1 | head -1)
if [ $(ausearch -k auth --failure | grep $FAILED_IP | wc -l) -gt 5 ]; then
  sudo iptables -A INPUT -s $FAILED_IP -j DROP
  echo "BLOCKED $FAILED_IP"
fi
