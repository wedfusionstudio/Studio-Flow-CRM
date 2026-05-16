@echo off
echo ---------------------------------------------------
echo    WED FUSION STUDIO CRM - STOPPING SERVER
echo ---------------------------------------------------

:: Kill by Window Title
taskkill /FI "WINDOWTITLE eq Wed Fusion Studio Backend Server*" /F /T >nul 2>&1

:: Kill by Port 5000 (More reliable)
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5000 ^| findstr LISTENING') do (
    echo Closing process %%a on port 5000...
    taskkill /F /PID %%a /T >nul 2>&1
)

:: Kill any stray node processes (Optional, but safe if this is the only node app)
:: taskkill /F /IM node.exe /T >nul 2>&1

echo.
echo Server processes on port 5000 have been terminated.
echo ---------------------------------------------------
pause
