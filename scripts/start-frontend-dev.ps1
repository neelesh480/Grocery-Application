# start-frontend-dev.ps1
# Starts the Vite dev server (runs in foreground)
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  Write-Error "npm not found in PATH. Install Node.js and npm and try again."
  exit 1
}

Push-Location (Join-Path $PSScriptRoot "..")
try {
  Write-Host "Starting Vite dev server (npm run dev) in project root"
  & npm run dev
} finally {
  Pop-Location
}
