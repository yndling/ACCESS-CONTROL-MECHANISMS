#!/bin/bash
echo "Testing SELinux MAC policy..."

# Start httpd (apache) - should violate policy
service httpd start || echo "Apache start failed (expected if policy denies)"

# Check AVC denials
ausearch -m AVC -ts recent | grep httpd_t || echo "No recent AVC denials found"

echo "SELinux status: $(getenforce)"
echo "Demo complete. Check /var/log/audit/audit.log for denials."
