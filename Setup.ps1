param(
    [ValidateRange(1, 65535)]
    [int]$TaskNotesPort = 8080,
    [switch]$SkipCodexIntegration
)

$ErrorActionPreference = 'Stop'
$projectRoot = $PSScriptRoot
$mcpRoot = Join-Path $projectRoot 'MCP'
$vault = Join-Path $projectRoot 'TAP Second Brain'
$node = Get-Command node -ErrorAction Stop
$pnpm = Get-Command pnpm -ErrorAction Stop
$nodeMajor = [int](& $node.Source --print 'process.versions.node.split(".")[0]')
if ($LASTEXITCODE -ne 0 -or $nodeMajor -lt 24) { throw 'Tin AIr requires Node.js 24 or later.' }

& $pnpm.Source --dir $mcpRoot install --frozen-lockfile --ignore-scripts
if ($LASTEXITCODE -ne 0) { throw 'Installing the MCP dependencies failed.' }

& $node.Source --test (Join-Path $mcpRoot 'test/core.test.mjs') (Join-Path $mcpRoot 'test/codex-integration.test.mjs')
if ($LASTEXITCODE -ne 0) { throw 'The Core smoke tests failed.' }

& (Join-Path $mcpRoot 'Configure.ps1') -VaultPath $vault -Port $TaskNotesPort
$configPath = Join-Path $mcpRoot 'mcp.local.json'
$config = @{
    mcpServers = @{
        tap = @{
            command = $node.Source
            args = @((Join-Path $mcpRoot 'server.mjs'))
            env = @{ OBSIDIAN_VAULT = $vault }
        }
    }
}
$config | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath $configPath -Encoding utf8
Write-Host "MCP client configuration: $configPath"
Write-Host "Open this vault in Obsidian: $vault"
Write-Host "Enable TaskNotes API on port $TaskNotesPort in Obsidian. Copy its token into apiToken in MCP/tasknotes.local.json."

if (-not $SkipCodexIntegration) {
    & $node.Source (Join-Path $mcpRoot 'integrate-codex.mjs')
    if ($LASTEXITCODE -ne 0) { throw 'Optional global integration could not be completed. TAP project setup is available.' }
}
