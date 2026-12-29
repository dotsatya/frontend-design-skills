param(
  [switch]$SkipUpstream,
  [switch]$SkipMcp,
  [switch]$SkipMemory,
  [switch]$DryRun,
  [string]$TargetHome = ""
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Error "Node.js (v18+) is required. Install Node.js from https://nodejs.org/ and re-run."
}

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$nodeScript = Join-Path $scriptDir "configure-antigravity.mjs"

$nodeArgs = @($nodeScript)
if ($SkipUpstream) { $nodeArgs += "--skip-upstream" }
if ($SkipMcp)      { $nodeArgs += "--skip-mcp" }
if ($SkipMemory)   { $nodeArgs += "--skip-memory" }
if ($DryRun)       { $nodeArgs += "--dry-run" }
if ($TargetHome)   { $nodeArgs += @("--target-home", $TargetHome) }

& node @nodeArgs
if ($LASTEXITCODE -ne 0) {
  exit $LASTEXITCODE
}
