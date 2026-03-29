#!/bin/bash
apt update
apt install -y selinux-basics selinux-policy-default auditd setools policycoreutils

selinux-activate
echo "Reboot WSL: exit ^& wsl --shutdown ^& wsl"
echo "After reboot:"
