@echo off

:: Change to script directory
cd /d "%~dp0"

:: Install dependencies
echo Installing dependencies...
npm install

:: Fix known vulnerabilities
echo Fixing vulnerabilities...
npm audit fix --force

:: Build the project
echo Building project...
npm run build

:: Start development server
echo Starting development server...
npm run dev

pause
