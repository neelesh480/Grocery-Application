# install-frontend.ps1
# Installs NPM dependencies for the frontend (project root)
param(
  [switch]$UseCi
)
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  Write-Error "npm not found in PATH. Install Node.js and npm and try again."
  exit 1
}

Push-Location (Join-Path $PSScriptRoot "..")
try {
  if ($UseCi -and (Test-Path package-lock.json)) {
    Write-Host "Running npm ci"
    & npm ci
  } else {
    Write-Host "Running npm install"
    & npm install
  }
  if ($LASTEXITCODE -ne 0) { throw "npm install failed with exit code $LASTEXITCODE" }
  Write-Host "Frontend dependencies installed."
} finally {
  Pop-Location
}
