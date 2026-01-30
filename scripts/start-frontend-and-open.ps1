<#
Starts the frontend Vite dev server in a new window and opens http://localhost:5173 when ready.
Usage (from repo root):
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\start-frontend-and-open.ps1

Parameters:
  -Port       : port to run the dev server on (default 5173)
  -TimeoutSec : max seconds to wait for the server to become available (default 120)
#>
param(
  [int]$Port = 5173,
  [int]$TimeoutSec = 120
)

$scriptRoot = Split-Path -Path $MyInvocation.MyCommand.Definition -Parent
$projRoot = Resolve-Path (Join-Path $scriptRoot "..")
$projRoot = $projRoot.ProviderPath

Write-Host "Project root: $projRoot"

# Build start command (run npm run dev with the specified port via environment variable in case Vite reads it)
# Vite listens on default 5173; we pass PORT env for some setups or use --port if using vite directly.
$startCmd = "cd `"$projRoot`"; $env:PORT=$Port; npm run dev"
Write-Host "Starting frontend dev server in a new PowerShell window on port $Port..."

# Start in a new window so logs are visible
Start-Process -FilePath "powershell" -ArgumentList "-NoExit","-ExecutionPolicy","Bypass","-Command",$startCmd

# Poll the frontend URL until it responds or timeout
$healthUrl = "http://127.0.0.1:$Port/"
$endTime = (Get-Date).AddSeconds($TimeoutSec)
Write-Host "Waiting up to $TimeoutSec seconds for frontend to respond at $healthUrl"

while ((Get-Date) -lt $endTime) {
  try {
    $resp = Invoke-WebRequest -Uri $healthUrl -UseBasicParsing -TimeoutSec 3 -ErrorAction Stop
    if ($resp.StatusCode -ge 200 -and $resp.StatusCode -lt 400) {
      Write-Host "Frontend is responding (status $($resp.StatusCode)). Opening http://localhost:$Port in default browser..."
      Start-Process "http://localhost:$Port"
      exit 0
    }
  } catch {
    # ignore and retry
  }
  Start-Sleep -Seconds 2
}

Write-Error "Timed out waiting for frontend to become available after $TimeoutSec seconds. Check the new PowerShell window for logs."
exit 2
