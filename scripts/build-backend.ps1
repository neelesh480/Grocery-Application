# build-backend.ps1
# Builds the backend Maven project
param(
  [switch]$SkipTests
)

if (-not (Get-Command mvn -ErrorAction SilentlyContinue)) {
  Write-Error "Maven (mvn) not found in PATH. Install Maven and ensure 'mvn' is available."
  exit 1
}

$projDir = Join-Path $PSScriptRoot "..\backend"
Push-Location $projDir
try {
  $args = "clean install"
  if ($SkipTests) { $args += " -DskipTests" }
  Write-Host "Running: mvn $args (in $projDir)"
  & mvn $args
  if ($LASTEXITCODE -ne 0) { throw "mvn exited with code $LASTEXITCODE" }
  Write-Host "Backend build completed successfully."
} finally {
  Pop-Location
}
