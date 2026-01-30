<#
Starts the backend in a new window and opens http://localhost:8080 when healthy.
Usage (from repo root):
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\start-backend-and-open.ps1 -UseMaven
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\start-backend-and-open.ps1    # uses the bundled jar by default

Parameters:
  -UseMaven    : Use `mvn spring-boot:run` (requires mvn on PATH). This will open a new PowerShell window and run the Maven goal so logs are visible.
  -Jar         : Relative path to the jar under backend (default: target\grocery-store-1.0.0.jar).
  -TimeoutSec  : Max seconds to wait for the backend to become healthy (default 120).
#>

param(
  [switch]$UseMaven,
  [string]$Jar = "target\grocery-store-1.0.0.jar",
  [int]$TimeoutSec = 120,
  [int]$Port = 8080
)

$scriptRoot = Split-Path -Path $MyInvocation.MyCommand.Definition -Parent
$backendDir = Resolve-Path (Join-Path $scriptRoot "..\backend")
$backendDir = $backendDir.ProviderPath

Write-Host "Backend directory: $backendDir"

if ($UseMaven) {
  if (-not (Get-Command mvn -ErrorAction SilentlyContinue)) {
    Write-Error "Maven (mvn) not found in PATH. Install Maven or run the jar directly."
    exit 1
  }
  # pass server port to spring-boot:run via spring-boot.run.arguments
  $startCmd = "cd `"$backendDir`"; mvn -Dspring-boot.run.arguments=--server.port=$Port spring-boot:run"
  Write-Host "Starting backend using Maven in a new PowerShell window on port $Port..."
} else {
  if (-not (Get-Command java -ErrorAction SilentlyContinue)) {
    Write-Error "Java not found in PATH. Install a JDK or use -UseMaven to run with Maven."
    exit 1
  }
  $jarPath = Join-Path $backendDir $Jar
  if (-not (Test-Path $jarPath)) {
    Write-Error "Jar not found at $jarPath. Build the project first (scripts\build-all.bat) or use -UseMaven."
    exit 1
  }
  # pass server port to Spring Boot via command line argument
  $startCmd = "cd `"$backendDir`"; java -jar `"$jarPath`" --server.port=$Port"
  Write-Host "Starting backend using java -jar in a new PowerShell window on port $Port..."
}

# Launch the backend in a visible new PowerShell window so the user sees logs
Start-Process -FilePath "powershell" -ArgumentList "-NoExit","-ExecutionPolicy","Bypass","-Command",$startCmd

# Poll the application health endpoint until it responds or timeout
$healthUrl = "http://127.0.0.1:$Port/actuator/health"
$rootUrl = "http://127.0.0.1:$Port/"
$endTime = (Get-Date).AddSeconds($TimeoutSec)
Write-Host "Waiting up to $TimeoutSec seconds for backend to respond at $healthUrl or $rootUrl"

while ((Get-Date) -lt $endTime) {
  try {
    # Try actuator health first
    $resp = Invoke-WebRequest -Uri $healthUrl -UseBasicParsing -TimeoutSec 3 -ErrorAction Stop
    if ($resp.StatusCode -ge 200 -and $resp.StatusCode -lt 400) {
      Write-Host "Backend is healthy (status $($resp.StatusCode)). Opening http://localhost:$Port in default browser..."
      Start-Process "http://localhost:$Port"
      exit 0
    }
  } catch {
    # If actuator is not found (404) or not available, fall back to root
    try {
      $r2 = Invoke-WebRequest -Uri $rootUrl -UseBasicParsing -TimeoutSec 3 -ErrorAction Stop
      if ($r2.StatusCode -ge 200 -and $r2.StatusCode -lt 400) {
        Write-Host "Backend root is responding (status $($r2.StatusCode)). Opening http://localhost:$Port in default browser..."
        Start-Process "http://localhost:$Port"
        exit 0
      }
    } catch {
      # Ignore and retry
    }
  }
  Start-Sleep -Seconds 2
}

Write-Error "Timed out waiting for backend to become healthy after $TimeoutSec seconds. Check the new terminal window for logs."
exit 2
