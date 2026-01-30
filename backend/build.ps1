<#
PowerShell helper to build and optionally run the Spring Boot backend.
Usage examples (run from repo root or execute this script directly):

# From backend folder:
# .\build.ps1 -Profile dev -SkipTests -Run
# or specify profile and don't run:
# .\build.ps1 -Profile prod

# From repo root (PowerShell):
# & .\backend\build.ps1 -Profile dev -SkipTests -Run

Parameters:
-Profile : spring profile to activate (default: dev)
-SkipTests : switch to pass -DskipTests to Maven
-Run : switch to run the produced jar after a successful build
-AdditionalArgs : pass additional arguments to java when running the jar
#>
[CmdletBinding()]
param(
    [string] $Profile = 'dev',
    [switch] $SkipTests,
    [switch] $Run,
    [string] $AdditionalArgs = ''
)

# Move to script directory to ensure relative paths work
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
Push-Location $scriptDir

try {
    Write-Host "Building backend in: $scriptDir"

    $mvnCmd = 'mvn'
    $mvnArgs = 'clean', 'install'
    if ($SkipTests) { $mvnArgs += '-DskipTests' }

    # Run maven
    $mvnFull = "$mvnCmd $($mvnArgs -join ' ')"
    Write-Host "Running: $mvnFull"
    $mvnProc = Start-Process -FilePath $mvnCmd -ArgumentList $mvnArgs -NoNewWindow -Wait -PassThru
    if ($mvnProc.ExitCode -ne 0) {
        throw "Maven build failed with exit code $($mvnProc.ExitCode)"
    }

    Write-Host "Maven build succeeded."

    if ($Run) {
        # Find jar in target
        $targetDir = Join-Path $scriptDir 'target'
        $jar = Get-ChildItem -Path $targetDir -Filter '*.jar' | Where-Object { $_.Name -notlike '*original*' } | Sort-Object LastWriteTime -Descending | Select-Object -First 1
        if (-not $jar) { throw "No jar found in $targetDir" }

        $jarPath = $jar.FullName
        Write-Host "Found jar: $jarPath"

        $javaArgs = "-Dspring.profiles.active=$Profile -jar `"$jarPath`""
        if ($AdditionalArgs) { $javaArgs += ' ' + $AdditionalArgs }

        Write-Host "Starting jar with profile '$Profile'"
        Write-Host "Command: java $javaArgs"

        # Start process and forward output
        & java -Dspring.profiles.active=$Profile -jar "$jarPath"
    }
}
finally {
    Pop-Location
}
