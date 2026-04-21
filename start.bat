@echo off
echo.
echo  ==========================================
echo   MEME COACH AGENT - Starting...
echo  ==========================================
echo.

:: Start backend
start "Meme Coach - Backend" cmd /k "cd /d %~dp0backend && python -m uvicorn main:app --reload --port 8000"

:: Wait for backend
timeout /t 3 /nobreak >nul

:: Install frontend deps if needed
if not exist "%~dp0frontend\node_modules" (
  echo Installing frontend dependencies...
  cd /d %~dp0frontend
  npm install
)

:: Start frontend
start "Meme Coach - Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

timeout /t 3 /nobreak >nul

:: Open browser
start "" "http://localhost:5173"

echo.
echo  Backend:  http://localhost:8000
echo  Frontend: http://localhost:5173
echo.
pause
