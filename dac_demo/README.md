# Discretionary Access Control (DAC) Demo

## Windows NTFS DAC & Ownership

DAC: Owner controls access.

**Setup**:
```
cd dac_demo
setup_ntfs.bat
```

**Tests** (`test_ntfs.bat`):
- Owner (travis) R/W ✅
- Others deny ❌

**Commands Explained**:
- `icacls private.txt /inheritance:d /grant %USERNAME%:F` : Owner full.
- `icacls private.txt /deny Everyone:(R,W)` : Deny read/write.
- `takeown /F private.txt` : Change owner.

## Linux ACLs (WSL Optional)
```
install_wsl.bat
wsl bash setup_linux.sh
```

**Ownership**: `chown user:group file`.

Run tests to see enforcement.
