#!/bin/bash
apt update
apt install acl -y
mkdir -p files_linux
echo "Linux sensitive data" > files_linux/private_linux.txt
chmod 600 files_linux/private_linux.txt
setfacl -m u:$USER:rw files_linux/private_linux.txt
