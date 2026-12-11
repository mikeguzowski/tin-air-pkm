param([string]$VaultPath = (Join-Path $PSScriptRoot '../TAP Second Brain'), [int]$Port = 8080)
$ErrorActionPreference = 'Stop'
$taskVault = (Resolve-Path -LiteralPath $VaultPath).Path
if (-not (Test-Path -LiteralPath (Join-Path $taskVault '.obsidian'))) { throw 'Brak katalogu .obsidian w wybranym vaulcie.' }
$configPath = Join-Path $PSScriptRoot 'tasknotes.local.json'
$config = @{ vaultPath = $taskVault; port = $Port }
if (Test-Path -LiteralPath $configPath) {
    $previous = Get-Content -LiteralPath $configPath -Raw | ConvertFrom-Json
    if ($previous.vaultPath -and $previous.apiToken) {
        $previousVault = Resolve-Path -LiteralPath $previous.vaultPath -ErrorAction SilentlyContinue
        if ($previousVault -and $previousVault.Path -eq $taskVault) {
            $config.apiToken = $previous.apiToken
        }
    }
}
$config | ConvertTo-Json | Set-Content -LiteralPath $configPath -Encoding UTF8
Write-Host ('Skonfigurowano TaskNotes dla: ' + $taskVault)
