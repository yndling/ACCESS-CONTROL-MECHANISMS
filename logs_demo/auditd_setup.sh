#!/bin/bash
apt update
apt install -y auditd audispd-plugins

cat > /etc/audit/rules.d/access.rules << EOF
-w /var/log/auth.log -p wa -k auth-log
-a always,exit
