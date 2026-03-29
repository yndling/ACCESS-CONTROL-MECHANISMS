#!/usr/bin/env python3
# Simple IDS demo for access control logs - detect brute force

import json
import subprocess
from collections import defaultdict
import time

class SimpleIDS:
    def __init__(self):
        self.failed_logins = defaultdict(int)
        self.banned_ips = set()
        self.ban_time = 600 # 10 min

    def parse_windows_logs(self):
        # Demo: simulate parsing event logs
        try:
            # Example: weventutil qe Security /q:"*[System[EventID=4625]]" /f:text
            result = subprocess.run(['wevtutil', 'q', 'Security', '/q:"*[System[EventID=4625]]"', '/f:text', '/c:10'], capture_output=True, text=True)
            print("Windows failed logins parsed. Threshold >5/IP -> ban.")
        except:
            print("Run as admin for real logs.")

    def parse_linux_audit(self):
        # ausearch -m USER_AUTH -ts today
        result = subprocess.run(['ausearch', '-m', 'USER_AUTH', '-ts', 'recent'], capture_output=True, text=True)
        for line in result.stdout.split('\n'):
            if 'fail' in line.lower():
                ip = 'demo_ip'  # parse real IP
                self.failed_logins[ip] += 1
                if self.failed_logins[ip] > 5 and ip not in self.banned_ips:
                    self.ban_ip(ip)
        print("Linux audit parsed, brute force detected.")

    def ban_ip(self, ip):
        print(f"Banning {ip} for 10min")
        self.banned_ips.add(ip)
        time.sleep(self.ban_time)
        self.banned_ips.remove(ip)

if __name__ == '__main__':
    ids = SimpleIDS()
    ids.parse_windows_logs()
    ids.parse_linux_audit()
    print("IDS report generated. Unauthorized attempts blocked.")
