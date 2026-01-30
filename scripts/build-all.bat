@echo off
REM build-all.bat
REM Usage: build-all.bat [skip-tests]
SET SCRIPTDIR=%~dp0
IF "%1"=="skip-tests" (
  powershell -NoProfile -ExecutionPolicy Bypass -File "%SCRIPTDIR%build-backend.ps1" -SkipTests
) ELSE (
  powershell -NoProfile -ExecutionPolicy Bypass -File "%SCRIPTDIR%build-backend.ps1"
)
IF %ERRORLEVEL% NEQ 0 (
  echo Backend build failed with exit code %ERRORLEVEL%
  exit /b %ERRORLEVEL%
)

echo Backend build succeeded. Now building frontend.
powershell -NoProfile -ExecutionPolicy Bypass -File "%SCRIPTDIR%build-frontend.ps1"
IF %ERRORLEVEL% NEQ 0 (
  echo Frontend build failed with exit code %ERRORLEVEL%
  exit /b %ERRORLEVEL%
)

echo Full build completed successfully.
