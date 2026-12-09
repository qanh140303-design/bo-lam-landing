# Cài bộ làm landing page trên Windows. Mở PowerShell trong thư mục này rồi chạy:
#   powershell -ExecutionPolicy Bypass -File .\cai-dat.ps1
# Chỉ cài phần mềm còn thiếu, lấy từ winget (kho chính thức của Microsoft). Không đụng tới cài đặt Claude của bạn.
Set-Location $PSScriptRoot
[Console]::OutputEncoding = [Text.Encoding]::UTF8
function Update-Duong { $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User') }
function Test-Lenh($ten) { try { & $ten --version 2>$null | Out-Null; return ($LASTEXITCODE -eq 0) } catch { return $false } }
$coWinget = [bool](Get-Command winget -ErrorAction SilentlyContinue)
$phanMem = @(
  @{ Ten = 'Node.js';       Co = { Test-Lenh node };   Ma = 'OpenJS.NodeJS.LTS' },
  @{ Ten = 'Git';           Co = { Test-Lenh git };    Ma = 'Git.Git' },
  @{ Ten = 'Python 3.12';   Co = { Test-Lenh python }; Ma = 'Python.Python.3.12' },
  @{ Ten = 'GitHub CLI';    Co = { Test-Lenh gh };     Ma = 'GitHub.cli' },
  @{ Ten = 'Google Chrome'; Co = { (Test-Path "$env:ProgramFiles\Google\Chrome\Application\chrome.exe") -or (Test-Path "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe") -or (Test-Path "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") }; Ma = 'Google.Chrome' }
)
foreach ($p in $phanMem) {
  if (& $p.Co) { Write-Host "Có sẵn: $($p.Ten)"; continue }
  if (-not $coWinget) { Write-Host "THIẾU $($p.Ten). Máy không có winget, hãy tự cài rồi chạy lại. Link ở docs\cong-cu.md"; continue }
  Write-Host "Đang cài: $($p.Ten)"
  winget install --id $p.Ma -e --source winget --accept-source-agreements --accept-package-agreements
  Update-Duong
}
if (-not (Test-Lenh node)) { Write-Host 'Chưa thấy Node. Đóng cửa sổ này, mở PowerShell mới rồi chạy lại lệnh.'; exit 1 }
node cai-dat.mjs @args
exit $LASTEXITCODE
