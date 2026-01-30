# build-frontend.ps1
# Builds the frontend for production
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  Write-Error "npm not found in PATH. Install Node.js and npm and try again."
  exit 1
}

Push-Location (Join-Path $PSScriptRoot "..")
try {
  Write-Host "Installing frontend dependencies (npm ci if possible)"
  if (Test-Path package-lock.json) { & npm ci } else { & npm install }
  if ($LASTEXITCODE -ne 0) { throw "npm install failed with exit code $LASTEXITCODE" }

  Write-Host "Building frontend (npm run build)"
  & npm run build
  if ($LASTEXITCODE -ne 0) { throw "npm run build failed with exit code $LASTEXITCODE" }
  Write-Host "Frontend build completed successfully."
} finally {
  Pop-Location
}
