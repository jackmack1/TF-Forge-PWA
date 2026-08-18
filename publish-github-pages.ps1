$ErrorActionPreference = "Stop"

$owner = "jackmack1"
$repo = "TF-Forge-PWA"
$remoteUrl = "https://github.com/$owner/$repo.git"
$token = $env:TF_FORGE_GITHUB_TOKEN
if (-not $token) { $token = $env:GITHUB_TOKEN }
if (-not $token) { $token = $env:GH_TOKEN }

if (-not $token) {
  throw "Set TF_FORGE_GITHUB_TOKEN, GITHUB_TOKEN, or GH_TOKEN before publishing."
}

git remote get-url origin *> $null
if ($LASTEXITCODE -ne 0) {
  git remote add origin $remoteUrl
}

git push -u origin main

$headers = @{
  Authorization = "Bearer $token"
  Accept = "application/vnd.github+json"
  "User-Agent" = "TF-Forge-PWA-Publish"
}

$body = @{
  source = @{
    branch = "main"
    path = "/"
  }
} | ConvertTo-Json -Depth 4

try {
  Invoke-RestMethod -Headers $headers -Uri "https://api.github.com/repos/$owner/$repo/pages" -Method Post -Body $body -ContentType "application/json" | Out-Null
  Write-Host "GitHub Pages enabled."
} catch {
  $statusCode = $_.Exception.Response.StatusCode.value__
  if ($statusCode -eq 409) {
    Invoke-RestMethod -Headers $headers -Uri "https://api.github.com/repos/$owner/$repo/pages" -Method Put -Body $body -ContentType "application/json" | Out-Null
    Write-Host "GitHub Pages settings updated."
  } else {
    throw
  }
}

Write-Host "PWA URL: https://$owner.github.io/$repo/"
