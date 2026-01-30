<#
kill-port.ps1
Finds and (optionally) stops the process(es) that are listening on a TCP port on Windows.

Usage examples (from repo root):
  # show processes on port 8080 (no kill)
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\kill-port.ps1 -Port 8080

  # interactively confirm before killing
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\kill-port.ps1 -Port 8080

  # force kill without prompting
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\kill-port.ps1 -Port 8080 -Force

  # dry-run (show what would be killed)
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\kill-port.ps1 -Port 8080 -WhatIf

Notes:
- The script uses Get-NetTCPConnection when available and falls back to parsing netstat output.
- It attempts to show ProcessName and the path (if allowed by permission). If Path isn't available, it will show tasklist output for that PID.
- Use with care: killing processes can terminate important services.
#>

param(
  [Parameter(Mandatory=$false)]
  [int]$Port = 8080,

  [switch]$Force,
  [switch]$WhatIf
)

function Get-PidsListeningOnPort {
  param($Port)
  $pids = @()
  # Try modern API first
  try {
    $conns = Get-NetTCPConnection -LocalPort $Port -ErrorAction Stop
    if ($conns) {
      $pids = $conns | Select-Object -ExpandProperty OwningProcess -ErrorAction SilentlyContinue | Where-Object { $_ -ne $null } | Sort-Object -Unique
    }
  } catch {
    # fallback to netstat parsing
    try {
      $out = cmd /c "netstat -aon | findstr ":$Port\b"" 2>$null
      if ($out) {
        foreach ($line in $out) {
          $tokens = -split $line -ne ''
          if ($tokens.Length -ge 5) {
            $pid = $tokens[-1]
            if ($pid -match '^[0-9]+$') { $pids += [int]$pid }
          }
        }
        $pids = $pids | Sort-Object -Unique
      }
    } catch {
      # nothing
    }
  }
  return ,($pids | Where-Object { $_ -ne $null })
}

if (-not $Port -or $Port -le 0) {
  Write-Error "Invalid port: $Port"
  exit 2
}

Write-Host "Checking for processes listening on port $Port..."
$pids = Get-PidsListeningOnPort -Port $Port

if (-not $pids -or $pids.Count -eq 0) {
  Write-Host "No process is listening on port $Port."
  exit 0
}

# Gather details
$processInfos = @()
foreach ($pid in $pids) {
  $info = [pscustomobject]@{
    PID = $pid
    ProcessName = $null
    Path = $null
    CommandLine = $null
  }
  try {
    $proc = Get-Process -Id $pid -ErrorAction Stop
    $info.ProcessName = $proc.ProcessName
    try { $info.Path = $proc.Path } catch { $info.Path = $null }
    try { $info.CommandLine = (Get-CimInstance Win32_Process -Filter "ProcessId=$pid" -ErrorAction SilentlyContinue).CommandLine } catch { }
  } catch {
    # Process unavailable to Get-Process (permissions or already exited). Use tasklist as fallback
    try {
      $task = cmd /c "tasklist /FI \"PID eq $pid\" /FO LIST"
      $info.ProcessName = ($task -split "\r?\n" | Where-Object { $_ -match '^Image Name:' } | ForEach-Object { ($_ -split ':',2)[1].Trim() }) -join ','
    } catch { }
  }
  $processInfos += $info
}

# Print found processes
Write-Host "Found the following process(es) listening on port $Port:`n"
$processInfos | Format-Table -AutoSize

if ($WhatIf) {
  Write-Host "WhatIf: no processes will be killed. Pass -Force to stop them."
  exit 0
}

# If Force, kill without prompting
foreach ($info in $processInfos) {
  $pid = $info.PID
  $name = $info.ProcessName
  if ($Force) {
    Write-Host "Stopping PID $pid ($name) ..."
    try {
      Stop-Process -Id $pid -Force -ErrorAction Stop
      Write-Host "Stopped PID $pid"
    } catch {
      Write-Warning "Stop-Process failed for PID $pid - Exception: $($_.Exception.Message). Trying taskkill /F ..."
      cmd /c "taskkill /PID $pid /F" | Out-Null
    }
    continue
  }

  # Interactive prompt
  $answer = Read-Host "Stop process PID $pid ($name)? [y/N]"
  if ($answer -and $answer.ToLower().StartsWith('y')) {
    try {
      Stop-Process -Id $pid -Force -ErrorAction Stop
      Write-Host "Stopped PID $pid"
    } catch {
      Write-Warning "Stop-Process failed for PID $pid - Exception: $($_.Exception.Message). Trying taskkill /F ..."
      cmd /c "taskkill /PID $pid /F" | Out-Null
    }
  } else {
    Write-Host "Skipping PID $pid"
  }
}

Write-Host "Done."
