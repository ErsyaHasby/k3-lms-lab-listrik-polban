# PowerShell script to copy React files from lab-safe-flow-main to resources/js/spa

$source = "lab-safe-flow-main\src"
$dest = "resources\js\spa"

# Create destination directory if it doesn't exist
if (!(Test-Path $dest)) {
    New-Item -ItemType Directory -Path $dest -Force | Out-Null
}

# Files to exclude (already created manually)
$excludeFiles = @("main.tsx", "App.tsx", "index.css")
$excludeDirs = @()

Write-Host "Copying React files from $source to $dest..." -ForegroundColor Green

# Copy components folder
Write-Host "Copying components..." -ForegroundColor Yellow
$componentsSource = Join-Path $source "components"
$componentsDest = Join-Path $dest "components"
if (Test-Path $componentsSource) {
    Copy-Item -Path $componentsSource -Destination $componentsDest -Recurse -Force
    Write-Host "✓ Components copied" -ForegroundColor Green
}

# Copy hooks folder
Write-Host "Copying hooks..." -ForegroundColor Yellow
$hooksSource = Join-Path $source "hooks"
$hooksDest = Join-Path $dest "hooks"
if (Test-Path $hooksSource) {
    Copy-Item -Path $hooksSource -Destination $hooksDest -Recurse -Force
    Write-Host "✓ Hooks copied" -ForegroundColor Green
}

# Copy pages folder (excluding Labs.tsx which was modified)
Write-Host "Copying pages..." -ForegroundColor Yellow
$pagesSource = Join-Path $source "pages"
$pagesDest = Join-Path $dest "pages"
if (Test-Path $pagesSource) {
    if (!(Test-Path $pagesDest)) {
        New-Item -ItemType Directory -Path $pagesDest -Force | Out-Null
    }
    Get-ChildItem -Path $pagesSource -File | Where-Object { $_.Name -ne "Labs.tsx" } | ForEach-Object {
        Copy-Item -Path $_.FullName -Destination $pagesDest -Force
    }
    Write-Host "✓ Pages copied (excluding Labs.tsx)" -ForegroundColor Green
}

# Copy assets folder
Write-Host "Copying assets..." -ForegroundColor Yellow
$assetsSource = Join-Path $source "assets"
$assetsDest = Join-Path $dest "assets"
if (Test-Path $assetsSource) {
    Copy-Item -Path $assetsSource -Destination $assetsDest -Recurse -Force
    Write-Host "✓ Assets copied" -ForegroundColor Green
}

# Copy App.css if exists
$appCssSource = Join-Path $source "App.css"
if (Test-Path $appCssSource) {
    Copy-Item -Path $appCssSource -Destination $dest -Force
    Write-Host "✓ App.css copied" -ForegroundColor Green
}

# Copy vite-env.d.ts if exists
$viteEnvSource = Join-Path $source "vite-env.d.ts"
if (Test-Path $viteEnvSource) {
    Copy-Item -Path $viteEnvSource -Destination $dest -Force
    Write-Host "✓ vite-env.d.ts copied" -ForegroundColor Green
}

Write-Host "`n✅ All files copied successfully!" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "1. Run: npm install" -ForegroundColor White
Write-Host "2. Run: npm run dev (for development) or npm run build (for production)" -ForegroundColor White
