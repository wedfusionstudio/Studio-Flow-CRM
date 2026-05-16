@echo off
TITLE Wed Fusion Studio Backend Server
echo ---------------------------------------------------
echo    WED FUSION STUDIO CRM - BACKEND SERVER STARTING
echo ---------------------------------------------------
cd /d "%~dp0backend"
node index.js
pause
