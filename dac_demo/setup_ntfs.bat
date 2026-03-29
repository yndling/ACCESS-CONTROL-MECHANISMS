@echo off
echo Setting up NTFS DAC demo...

mkdir files 2>nul
echo Sensitive data owned by %USERNAME% > files\private.txt
echo Public data > files\public.txt

echo Configure DAC...
icacls files\private.txt /inheritance:d /grant %USERNAME%:(OI)(F)
icacls files\private.txt /deny Everyone:(OI)(R,W)
icacls files\public.txt /grant Everyone:(R)

echo Ownership set to %USERNAME%.
takeown /F files\private.txt

echo Setup complete! Run test_ntfs.bat
pause
