# DRISHTI Automated Deployment Script
Write-Host "Creating GitHub Repository 'drishti-platform'..." -ForegroundColor Cyan

& "C:\Program Files\GitHub CLI\gh.exe" repo create drishti-platform --public --source=. --remote=origin --push

if ($LASTEXITCODE -eq 0) {
    Write-Host "Repository created successfully! Deploying to GitHub Pages..." -ForegroundColor Green
    Set-Location frontend
    npm run deploy
    Write-Host "Deployment Complete!" -ForegroundColor Green
} else {
    Write-Host "Repo creation failed or already exists. Attempting push to origin main..." -ForegroundColor Yellow
    git push -u origin main
    Set-Location frontend
    npm run deploy
}
