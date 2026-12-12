# Bitcoin Qnics mainnet: balance of your quantum address.
$ErrorActionPreference = "Continue"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$cli = Join-Path $here "bitcoin-cli.exe"
$net = @("-datadir=C:\NICS\BitcoinQuantum\mainnet-data")
function BtqCli { (& $cli @net @args) -join "`n" }
function BtqCliJson { BtqCli @args | ConvertFrom-Json }
$addrFile = Join-Path $here "mining-address.txt"
if (-not (Test-Path $addrFile)) { Write-Host "No address yet: run 3-mine.bat."; exit 1 }
$key = [pscustomobject]@{ address = (Get-Content $addrFile -Raw).Trim() }
$height = [int](BtqCli getblockcount)
$desc = '[\"addr(' + $key.address + ')\"]'
$scan = BtqCliJson scantxoutset start $desc
Write-Host "Address:     $($key.address)"
Write-Host "Height:      $height (fork at 979,500)"
Write-Host "Balance:     $($scan.total_amount) BQN (a block reward can be spent after 100 blocks)"
