@echo off
REM build-backend.bat
REM Usage: build-backend.bat [skip-tests]
SET M2_CMD=mvn
%M2_CMD% -v >NUL 2>&1
IF %ERRORLEVEL% NEQ 0 (
  echo Maven not found in PATH. Please install Maven and add to PATH.
  exit /b 1
)

pushd "%~dp0..\backend"
SET ARGS=clean install
IF "%1"=="skip-tests" (
  SET ARGS=%ARGS% -DskipTests
)
echo Running: mvn %ARGS% in %CD%
%M2_CMD% %ARGS%
IF %ERRORLEVEL% NEQ 0 (
  echo Maven build failed with exit code %ERRORLEVEL%
  popd
  exit /b %ERRORLEVEL%
)

echo Backend build completed successfully.
popd
