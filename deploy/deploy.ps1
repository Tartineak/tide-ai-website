<#
  一键部署：在本机构建网站，打包上传到服务器，替换线上文件。
  用的是 Windows 自带的 ssh / scp / tar，不需要额外安装软件。

  第一次（服务器刚买好）：加 -Setup，会先装好 Caddy 和配置
    powershell -ExecutionPolicy Bypass -File deploy\deploy.ps1 -Server 43.x.x.x -Key $HOME\.ssh\tide.pem -Setup

  以后每次改完网站：
    powershell -ExecutionPolicy Bypass -File deploy\deploy.ps1 -Server 43.x.x.x -Key $HOME\.ssh\tide.pem

  参数：
    -Server  服务器公网 IP
    -Key     SSH 私钥文件（腾讯云下载的 .pem）
    -User    登录用户名，腾讯云 Ubuntu 镜像默认是 ubuntu
#>
param(
  [Parameter(Mandatory = $true)][string]$Server,
  [Parameter(Mandatory = $true)][string]$Key,
  [string]$User = 'ubuntu',
  [switch]$Setup
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root
$target = "$User@$Server"
$sshOpts = @('-i', $Key, '-o', 'StrictHostKeyChecking=accept-new')

function Invoke-Native([string]$exe, [string[]]$argList) {
  & $exe @argList
  if ($LASTEXITCODE -ne 0) { throw "$exe 失败（退出码 $LASTEXITCODE）" }
}

if ($Setup) {
  Write-Host '==> 上传服务器配置并初始化（安装 Caddy）' -ForegroundColor Cyan
  Invoke-Native 'scp' ($sshOpts + @('deploy/Caddyfile', 'deploy/setup-server.sh', "${target}:/tmp/"))
  Invoke-Native 'ssh' ($sshOpts + @($target, 'sudo bash /tmp/setup-server.sh'))
}

Write-Host '==> 构建网站' -ForegroundColor Cyan
Invoke-Native 'node' @('node_modules/astro/bin/astro.mjs', 'build')

Write-Host '==> 打包' -ForegroundColor Cyan
$pkg = Join-Path $env:TEMP 'tide-dist.tgz'
if (Test-Path $pkg) { Remove-Item $pkg -Force }
Invoke-Native 'tar' @('-czf', $pkg, '-C', 'dist', '.')

Write-Host '==> 上传' -ForegroundColor Cyan
Invoke-Native 'scp' ($sshOpts + @($pkg, "${target}:/tmp/tide-dist.tgz"))

Write-Host '==> 替换线上文件（先解压到新目录，再整体切换，访客不会看到半更新的页面）' -ForegroundColor Cyan
$remote = @(
  'set -e',
  'sudo rm -rf /var/www/tide-ai-new',
  'sudo mkdir -p /var/www/tide-ai-new',
  'sudo tar -xzf /tmp/tide-dist.tgz -C /var/www/tide-ai-new',
  'sudo rm -rf /var/www/tide-ai-old',
  'if [ -d /var/www/tide-ai ]; then sudo mv /var/www/tide-ai /var/www/tide-ai-old; fi',
  'sudo mv /var/www/tide-ai-new /var/www/tide-ai',
  'rm -f /tmp/tide-dist.tgz',
  'sudo systemctl reload caddy'
) -join ' && '
Invoke-Native 'ssh' ($sshOpts + @($target, $remote))

Write-Host '完成：https://tideai.com.cn' -ForegroundColor Green
