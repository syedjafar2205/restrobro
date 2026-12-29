@echo off
rem Double-click to rebuild RestroBro's program files (data is kept). See Repair-RestroBro.ps1.
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0Repair-RestroBro.ps1"
