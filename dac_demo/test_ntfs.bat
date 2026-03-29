@echo off
echo === NTFS DAC Test ===

echo 1. Owner (%USERNAME%) access private.txt:
type files\private.txt
echo.

echo 2. Attempt Everyone read (should fail/empty):
icacls files\private.txt
