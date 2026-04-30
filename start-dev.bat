@echo off
echo Starting LexiBot dev servers...
start "LexiBot Backend" cmd /k "cd /d "%~dp0backend" && npm run dev"
timeout /t 2 /nobreak >nul
start "LexiBot Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"
echo.
echo LexiBot is starting:
echo   Backend  -^> http://localhost:5000
echo   Frontend -^> http://localhost:5173
