@echo off
setlocal EnableDelayedExpansion

echo ============================================
echo  Premium Coffee Shop - Project Setup
echo ============================================
echo.

where node >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo ERROR: Node.js is not installed. Install from https://nodejs.org
    pause
    exit /b 1
)

echo Node version:
node -v
echo.

echo [1/3] Installing dependencies...
call npm install
if %ERRORLEVEL% neq 0 exit /b 1

echo.
echo [2/3] Creating environment file...
if not exist .env.local (
    copy .env.local.example .env.local
    echo Created .env.local from example
) else (
    echo .env.local already exists
)

echo.
echo [3/3] Building project...
call npm run build
if %ERRORLEVEL% neq 0 (
    echo Build failed. Run 'npm run dev' to debug.
    pause
    exit /b 1
)

echo.
echo ============================================
echo  SETUP COMPLETE
echo ============================================
echo  Start dev server:  npm run dev
echo  Open browser:      http://localhost:3000
echo  Production build:  npm run build
echo  Start production:  npm start
echo ============================================
echo.
pause
