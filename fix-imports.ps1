# PowerShell script to replace @/ with @spa/ in all TypeScript/TSX files

$targetDir = "resources\js\spa"
$files = Get-ChildItem -Path $targetDir -Recurse -Include *.ts,*.tsx

Write-Host "Fixing imports in $($files.Count) files..." -ForegroundColor Green

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $newContent = $content -replace 'from "@/', 'from "@spa/'
    $newContent = $newContent -replace 'import "@/', 'import "@spa/'
    
    if ($content -ne $newContent) {
        Set-Content -Path $file.FullName -Value $newContent -NoNewline
        Write-Host "Fixed: $($file.Name)" -ForegroundColor Yellow
    }
}

Write-Host "All imports fixed!" -ForegroundColor Green
