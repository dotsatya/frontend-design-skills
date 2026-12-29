<#
.SYNOPSIS
  Syncs your local Antigravity frontend rule, global memory, and custom local skills
  into this repository before committing and pushing updates to GitHub.
#>
$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$geminiRoot = Join-Path $HOME ".gemini"

$copies = @(
  @{
    Src = Join-Path $geminiRoot "config\rules\frontend-design.md"
    Dst = Join-Path $repoRoot "rules\frontend-design.md"
  },
  @{
    Src = Join-Path $geminiRoot "GEMINI.md"
    Dst = Join-Path $repoRoot "memory\GEMINI.md"
  },
  @{
    Src = Join-Path $geminiRoot "config\skills\frontend-design\SKILL.md"
    Dst = Join-Path $repoRoot "skills\frontend-design\SKILL.md"
  },
  @{
    Src = Join-Path $geminiRoot "config\skills\ui-registries-and-inspiration\SKILL.md"
    Dst = Join-Path $repoRoot "skills\ui-registries-and-inspiration\SKILL.md"
  },
  @{
    Src = Join-Path $geminiRoot "config\skills\animated-web-extras\SKILL.md"
    Dst = Join-Path $repoRoot "skills\animated-web-extras\SKILL.md"
  },
  @{
    Src = Join-Path $geminiRoot "config\skills\design-and-prototyping\SKILL.md"
    Dst = Join-Path $repoRoot "skills\design-and-prototyping\SKILL.md"
  }
)

foreach ($item in $copies) {
  if (Test-Path $item.Src) {
    $parent = Split-Path -Parent $item.Dst
    if (-not (Test-Path $parent)) { New-Item -ItemType Directory -Path $parent -Force | Out-Null }
    Copy-Item -LiteralPath $item.Src -Destination $item.Dst -Force
    Write-Host "[synced] $($item.Src) -> $($item.Dst)"
  } else {
    Write-Warning "Missing source file: $($item.Src)"
  }
}

Write-Host "`nNext steps to publish your updates:"
Write-Host "  git status"
Write-Host "  git add . && git commit -m `"Update frontend design rule and skills`" && git push"
