@echo off
REM start-frontend-dev.bat
SET NPM_CMD=npm
%NPM_CMD% -v >NUL 2>&1
IF %ERRORLEVEL% NEQ 0 (
  echo npm not found in PATH. Please install Node.js and npm.
  exit /b 1
)

pushd "%~dp0.."
echo Starting Vite dev server (npm run dev)
%NPM_CMD% run dev
popd
