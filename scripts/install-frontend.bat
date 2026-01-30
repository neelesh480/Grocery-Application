@echo off
REM install-frontend.bat
REM Usage: install-frontend.bat [ci]
SET NPM_CMD=npm
%NPM_CMD% -v >NUL 2>&1
IF %ERRORLEVEL% NEQ 0 (
  echo npm not found in PATH. Please install Node.js and npm.
  exit /b 1
)

pushd "%~dp0.."
IF "%1"=="ci" (
  echo Running: npm ci
  %NPM_CMD% ci
) ELSE (
  echo Running: npm install
  %NPM_CMD% install
)
IF %ERRORLEVEL% NEQ 0 (
  echo npm install failed with exit code %ERRORLEVEL%
  popd
  exit /b %ERRORLEVEL%
)

echo Frontend dependencies installed.
popd
