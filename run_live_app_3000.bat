@echo off
cd /d "%~dp0"
set PORT=3000
"C:\Users\karlr\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe" app\server.py
