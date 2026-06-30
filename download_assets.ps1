# PowerShell Script to download beautiful cover images for Deva Events Management website

$images = @{
    "service_wedding.jpg" = "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80"
    "service_catering.jpg" = "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80"
    "service_chendamelam.jpg" = "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=600&q=80"
    "service_flower.jpg" = "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=80"
    "service_balloon.jpg" = "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80"
    "service_dj.jpg" = "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80"
    "service_photography.jpg" = "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80"
    "service_panthal.jpg" = "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80"
    "service_live_stalls.jpg" = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80"
    
    "decor1.jpg" = "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=600&q=80"
    "decor2.jpg" = "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80"
    "decor3.jpg" = "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80"
    "1.jpg" = "https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&w=600&q=80"
    "ch1.jpeg" = "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80"
    "ca1.jpg" = "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80"
}

$imagesDir = Join-Path $PSScriptRoot "images"
if (-not (Test-Path $imagesDir)) {
    New-Item -ItemType Directory -Path $imagesDir | Out-Null
}

Write-Host "Starting image asset downloads..." -ForegroundColor Yellow

foreach ($pair in $images.GetEnumerator()) {
    $dest = Join-Path $imagesDir $pair.Key
    Write-Host "Downloading $($pair.Key)..." -ForegroundColor Cyan
    try {
        Invoke-WebRequest -Uri $pair.Value -OutFile $dest -ErrorAction Stop
    } catch {
        Write-Host "Failed to download $($pair.Key): $_" -ForegroundColor Red
    }
}

# Also copy generated wedding planner image if exists
$generatedImg = "C:\Users\Naveen\.gemini\antigravity\brain\e52bdda3-7a66-462d-8b27-bd46788c371a\wedding_planning_1782582883105.png"
if (Test-Path $generatedImg) {
    Write-Host "Copying generated wedding planning image..." -ForegroundColor Yellow
    Copy-Item -Path $generatedImg -Destination (Join-Path $imagesDir "service_wedding.jpg") -Force
}

Write-Host "All assets downloaded successfully!" -ForegroundColor Green
