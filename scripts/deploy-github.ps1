# Deploy to GitHub Pages
# Run after: gh auth login

$ErrorActionPreference = "Stop"
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $root

gh auth status
if ($LASTEXITCODE -ne 0) {
    Write-Host "Please login first: gh auth login" -ForegroundColor Yellow
    exit 1
}

if (-not (Test-Path ".git")) {
    git init
    git branch -M main
}

git add .
git commit -m "Deploy Taoyuan LGBT Marriage Analytics dashboard" 2>$null

$repoName = "taoyuan-lgbt-dashboard"
$owner = (gh api user -q .login)

gh repo view "$owner/$repoName" 2>$null
if ($LASTEXITCODE -ne 0) {
    gh repo create $repoName --public --source=. --remote=origin --push
} else {
    git push -u origin main
}

gh api repos/$owner/$repoName/pages -X POST -f build_type=workflow 2>$null
Write-Host ""
Write-Host "Website URL: https://$owner.github.io/$repoName/" -ForegroundColor Green
Write-Host "Wait 2-3 minutes for GitHub Actions to finish building." -ForegroundColor Cyan
