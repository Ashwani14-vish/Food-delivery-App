@echo off
echo ======================================
echo   Starting FoodExpress - Food Delivery
echo ======================================
echo.

REM Build the client first (ensure latest build)
echo Building client...
cd /d %~dp0client
call npm run build
echo Client build complete.
echo.

REM Start the server (serves both API + built frontend on single port)
echo Starting Server on port 5000...
start "FoodExpress Server" cmd /c "cd /d %~dp0server && npm start"

echo.
echo ======================================
echo   App running at: http://localhost:5000
echo ======================================
echo.
echo Close this window to stop the server.
pause
