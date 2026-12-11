param([int]$IntervalSeconds = 120)
$ErrorActionPreference = 'Stop'
if ($IntervalSeconds -lt 10) { throw 'Minimalny interwal to 10 sekund.' }
Push-Location $PSScriptRoot
try {
    while ($true) {
        & node (Join-Path $PSScriptRoot 'server.mjs') --index-only
        if ($LASTEXITCODE -ne 0) { Write-Warning 'Indeksowanie nie powiodlo sie; kolejna proba po interwale.' }
        Start-Sleep -Seconds $IntervalSeconds
    }
} finally { Pop-Location }
