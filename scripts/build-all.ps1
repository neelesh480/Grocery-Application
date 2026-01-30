# build-all.ps1
param(
  [switch]$SkipBackendTests
)

Write-Host "Starting full build: backend -> frontend"

$scriptDir = $PSScriptRoot
$backendScript = Join-Path $scriptDir "build-backend.ps1"
$frontendScript = Join-Path $scriptDir "build-frontend.ps1"

# Run backend
if ($SkipBackendTests) {
  & powershell -NoProfile -ExecutionPolicy Bypass -File $backendScript -SkipTests
} else {
  & powershell -NoProfile -ExecutionPolicy Bypass -File $backendScript
}
if ($LASTEXITCODE -ne 0) { throw "Backend build failed with exit code $LASTEXITCODE" }

# Run frontend build
& powershell -NoProfile -ExecutionPolicy Bypass -File $frontendScript
if ($LASTEXITCODE -ne 0) { throw "Frontend build failed with exit code $LASTEXITCODE" }

Write-Host "Full build completed successfully."
