# Bitcoin Qnics: open the web wallet (this computer only: the node serves it on 127.0.0.1).
$ErrorActionPreference = "Continue"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8432
try {
    $null = Invoke-WebRequest -UseBasicParsing -TimeoutSec 5 "http://127.0.0.1:$port/btqwallet/api/info"
} catch {
    Write-Host "The node does not answer. Run 2-start-btq.bat and wait a minute." -ForegroundColor Red
    exit 1
}
Write-Host "Wallet on this computer: http://127.0.0.1:$port/btqwallet/" -ForegroundColor Green
Start-Process "http://127.0.0.1:$port/btqwallet/"
