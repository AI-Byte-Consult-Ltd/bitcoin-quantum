# Bitcoin Qnics (BQN): background mode with a tray icon by the clock.
# Starts, hidden, whatever is not running yet: the node, the miner, the block relay
# and the local explorer. They run as separate processes, so they keep running if
# this tray app is closed or crashes. Start it with BQN-Tray.vbs (no console window).
param([int]$Threads = 4)
$ErrorActionPreference = "Continue"
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = Split-Path -Parent $here                      # C:\NICS\BitcoinQuantum
$data = Join-Path $root "mainnet-data"
$cli = Join-Path $here "bitcoin-cli.exe"
$bitcoind = Join-Path $here "bitcoind.exe"
$explorerDir = Join-Path $root "explorer"
$walletUrl = "http://127.0.0.1:8432/btqwallet/"
$publicExplorer = "https://explorer.aibyteconsult.com/"

# Only one tray app at a time.
$created = $false
$mutex = New-Object System.Threading.Mutex($true, "Local\BQN-Tray", [ref]$created)
if (-not $created) { exit 0 }

# Not "Cli": in Windows PowerShell that is an alias of Clear-Item.
function BqnCli { param([string[]]$a) $o = & $cli "-datadir=$data" @a 2>$null; if ($LASTEXITCODE -eq 0) { ($o -join "`n") } else { $null } }
function Procs($name, $pattern) {
    Get-CimInstance Win32_Process -Filter "Name='$name'" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -match $pattern }
}
function Stop-Tree($procs) {
    foreach ($p in @($procs)) {
        if (-not $p) { continue }
        Get-CimInstance Win32_Process -Filter "ParentProcessId=$($p.ProcessId)" -ErrorAction SilentlyContinue | ForEach-Object { Stop-Tree $_ }
        Stop-Process -Id $p.ProcessId -Force -ErrorAction SilentlyContinue
    }
}
function NodeRunning { [bool](Get-Process bitcoind -ErrorAction SilentlyContinue) }
function MinerProcs { Procs "powershell.exe" "mine-main\.ps1" }
function RelayProcs { @(Procs "cmd.exe" "start-relay\.bat") + @(Procs "python.exe" "btq_relay_push\.py") }
function ExplorerProcs { Procs "python.exe" "btq_explorer\.py" }

function Start-Node {
    if (NodeRunning) { return }
    Start-Process -FilePath $bitcoind -WindowStyle Hidden -WorkingDirectory $here -ArgumentList @(
        "-datadir=`"$data`"", "-prune=10000", "-connect=0", "-listen=0", "-dbcache=4000",
        "-btqwallet=`"$(Join-Path $here 'wallet')`"", "-rpcbind=127.0.0.1", "-rpcallowip=127.0.0.1")
}
function Start-Miner {
    if (MinerProcs) { return }
    Start-Process -FilePath "powershell.exe" -WindowStyle Hidden -WorkingDirectory $here -ArgumentList @(
        "-NoProfile", "-ExecutionPolicy", "Bypass", "-WindowStyle", "Hidden",
        "-File", "`"$(Join-Path $here 'mine-main.ps1')`"", "-Threads", "$Threads")
}
function Start-Relay {
    if (Procs "python.exe" "btq_relay_push\.py") { return }
    if (Procs "cmd.exe" "start-relay\.bat") { return }
    $bat = Join-Path $explorerDir "start-relay.bat"
    if (Test-Path $bat) { Start-Process -FilePath "cmd.exe" -WindowStyle Hidden -WorkingDirectory $explorerDir -ArgumentList @("/c", "`"$bat`"") }
}
function Start-Explorer {
    if (ExplorerProcs) { return }
    $py = Join-Path $explorerDir "btq_explorer.py"
    if (Test-Path $py) {
        Start-Process -FilePath "python.exe" -WindowStyle Hidden -WorkingDirectory $explorerDir -ArgumentList @(
            "`"$py`"", "--datadir", "`"$data`"", "--bind", "127.0.0.1", "--port", "8480")
    }
}

# Our coinbase script, to recognise blocks this miner found (address file is public).
$script:ourScript = $null
function Our-Script {
    if ($script:ourScript) { return $script:ourScript }
    $f = Join-Path $here "mining-address.txt"
    if (-not (Test-Path $f)) { return $null }
    $j = BqnCli @("validateaddress", (Get-Content $f -Raw).Trim())
    if ($j) { $script:ourScript = ($j | ConvertFrom-Json).scriptPubKey }
    return $script:ourScript
}

# Tray icon: an orange disc with a white "Q".
$bmp = New-Object System.Drawing.Bitmap 32, 32
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = "AntiAlias"
$g.FillEllipse((New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(247, 147, 26))), 1, 1, 30, 30)
$font = New-Object System.Drawing.Font("Segoe UI", 15, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$sf = New-Object System.Drawing.StringFormat; $sf.Alignment = "Center"; $sf.LineAlignment = "Center"
$g.DrawString("Q", $font, [System.Drawing.Brushes]::White, (New-Object System.Drawing.RectangleF(0, 0, 32, 32)), $sf)
$g.Dispose()
$icon = [System.Drawing.Icon]::FromHandle($bmp.GetHicon())

$tray = New-Object System.Windows.Forms.NotifyIcon
$tray.Icon = $icon
$tray.Text = "Bitcoin Qnics: starting..."
$tray.Visible = $true

$menu = New-Object System.Windows.Forms.ContextMenuStrip
$miStatus = $menu.Items.Add("Starting...");      $miStatus.Enabled = $false
$miRate = $menu.Items.Add("");                   $miRate.Enabled = $false
$miFound = $menu.Items.Add("Blocks found since start: 0"); $miFound.Enabled = $false
[void]$menu.Items.Add("-")
$miWallet = $menu.Items.Add("Open wallet")
$miExplorer = $menu.Items.Add("Open explorer")
$miMining = $menu.Items.Add("Pause mining")
$miLog = $menu.Items.Add("Show log")
$miNotify = New-Object System.Windows.Forms.ToolStripMenuItem("Reward notifications")
$miNotify.CheckOnClick = $true
[void]$menu.Items.Add($miNotify)
[void]$menu.Items.Add("-")
$miStopAll = $menu.Items.Add("Stop everything")
$miExit = $menu.Items.Add("Exit tray (keep running)")
$tray.ContextMenuStrip = $menu

$script:paused = $false
$script:lastHeight = $null
$script:found = 0
$script:servicesStarted = $false

# Settings kept next to this script: notify = show a balloon when this computer earns a block reward (default off).
$settingsFile = Join-Path $here "bqn-tray-settings.json"
$script:notify = $false       # off by default; can be turned on in the menu
if (Test-Path $settingsFile) {
    try { $s = Get-Content $settingsFile -Raw | ConvertFrom-Json; if ($null -ne $s.notify) { $script:notify = [bool]$s.notify } } catch { }
}
$miNotify.Checked = $script:notify
$miNotify.add_CheckedChanged({
    $script:notify = $miNotify.Checked
    @{ notify = $script:notify } | ConvertTo-Json | Set-Content -Encoding UTF8 $settingsFile
})

$miWallet.add_Click({ Start-Process $walletUrl })
$miExplorer.add_Click({ Start-Process $publicExplorer })
$tray.add_DoubleClick({ Start-Process $walletUrl })
$miLog.add_Click({
    $log = Join-Path $data "debug.log"
    $tmp = Join-Path $env:TEMP "bqn-debug-tail.txt"
    if (Test-Path $log) { Get-Content $log -Tail 300 | Set-Content -Encoding UTF8 $tmp; Start-Process notepad.exe $tmp }
})
$miMining.add_Click({
    if ($script:paused) { $script:paused = $false; Start-Miner; $miMining.Text = "Pause mining" }
    else { $script:paused = $true; Stop-Tree (MinerProcs); $miMining.Text = "Resume mining" }
})
$miStopAll.add_Click({
    $script:paused = $true
    $miStatus.Text = "Stopping..."
    Stop-Tree (MinerProcs); Stop-Tree (RelayProcs); Stop-Tree (ExplorerProcs)
    if (NodeRunning) {
        [void](BqnCli @("stop"))
        $t = 0; while ((NodeRunning) -and $t -lt 240) { Start-Sleep 1; $t++ }
    }
    $tray.Visible = $false; $timer.Stop(); [System.Windows.Forms.Application]::Exit()
})
$miExit.add_Click({ $tray.Visible = $false; $timer.Stop(); [System.Windows.Forms.Application]::Exit() })

function Refresh {
    if (-not (NodeRunning)) { if (-not $script:paused) { Start-Node }; $miStatus.Text = "Node starting..."; $tray.Text = "Bitcoin Qnics: node starting"; return }
    $h = BqnCli @("getblockcount")
    if (-not $h) { $miStatus.Text = "Node loading..."; $tray.Text = "Bitcoin Qnics: node loading"; return }
    $h = [int]$h
    if (-not $script:servicesStarted) {
        if (-not $script:paused) { Start-Miner }
        Start-Relay; Start-Explorer
        $script:servicesStarted = $true
    } elseif (-not $script:paused) {
        Start-Miner; Start-Relay; Start-Explorer       # restart anything that stopped
    }
    if ($script:lastHeight -and $h -gt $script:lastHeight) {
        $our = Our-Script
        for ($i = $script:lastHeight + 1; $i -le $h; $i++) {
            $b = BqnCli @("getblock", (BqnCli @("getblockhash", "$i")), "2")
            $paid = if ($b -and $our) { @(($b | ConvertFrom-Json).tx[0].vout | Where-Object { $_.scriptPubKey.hex -eq $our }) } else { @() }
            if ($paid.Count -gt 0) {
                $script:found++
                $reward = ($paid | Measure-Object -Property value -Sum).Sum     # block reward + fees to our address
                if ($script:notify) {
                    $text = "+{0} Bitcoin Qnics in block {1} (spendable after 100 blocks)" -f ([decimal]$reward).ToString("0.########", [Globalization.CultureInfo]::InvariantCulture), $i
                    $tray.ShowBalloonTip(5000, "Reward received", $text, [System.Windows.Forms.ToolTipIcon]::Info)
                }
            }
        }
    }
    $script:lastHeight = $h
    $rate = BqnCli @("getnetworkhashps", "20")
    $rateText = if ($rate) { "{0:N0} tries/s (network, last 20 blocks)" -f [double]$rate } else { "" }
    $mining = if ($script:paused) { "paused" } elseif (MinerProcs) { "on" } else { "off" }
    $miStatus.Text = "Block $h  |  mining: $mining"
    $miRate.Text = $rateText
    $miFound.Text = "Blocks found since start: $($script:found)"
    $t = "BQN block $h, mining $mining"
    $tray.Text = $t.Substring(0, [Math]::Min(63, $t.Length))
}

$timer = New-Object System.Windows.Forms.Timer
$timer.Interval = 15000
$script:logFile = Join-Path $env:TEMP "bqn-tray.log"
function Log-Error($e) { "$(Get-Date -Format s) $($e.Exception.Message) at line $($e.InvocationInfo.ScriptLineNumber)" | Add-Content -Encoding UTF8 $script:logFile }
$timer.add_Tick({ try { Refresh } catch { Log-Error $_ } })
Start-Node
$timer.Start()
try { Refresh } catch { Log-Error $_ }
[System.Windows.Forms.Application]::Run()
$tray.Dispose()
$mutex.ReleaseMutex()

