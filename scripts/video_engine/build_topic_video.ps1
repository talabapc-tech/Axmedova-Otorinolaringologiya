# build_topic_video.ps1 — Bir buyruq bilan istalgan mavzu uchun 1080p 30fps Apple iOS 26 video + MP3 audio yaratadi
param(
  [Parameter(Mandatory=$true)][string]$Slug
)
$ErrorActionPreference = "Stop"
$eng = $PSScriptRoot
$root = Split-Path (Split-Path $eng -Parent) -Parent
$scriptJson = Join-Path $eng "${Slug}_script.json"
$work = Join-Path $eng "work_${Slug}"
$mediaDir = Join-Path $root "RTR_Otorinolaringologiya\public\mavzular\${Slug}\media"
$spritesDir = Join-Path $work "sprites"
$previewDir = Join-Path $work "final_previews"

Write-Host "=== 1/3: O'zbekcha neyral ovoz va so'z vaqtlari ($Slug) ===" -ForegroundColor Cyan
python (Join-Path $eng "build_audio.py") $scriptJson $work (Join-Path $mediaDir "audio.mp3")

Write-Host "=== 2/3: Apple iOS 26 Liquid Glass qatlamlarini chiqarish ($Slug) ===" -ForegroundColor Cyan
node (Join-Path $eng "extract_sprites.mjs") (Join-Path $work "timeline.json") $spritesDir

Write-Host "=== 3/3: 1080p 30fps animatsion MP4 yig'ish ($Slug) ===" -ForegroundColor Cyan
python (Join-Path $eng "compose_video.py") `
  (Join-Path $work "timeline.json") `
  $spritesDir `
  (Join-Path $work "master_audio.wav") `
  (Join-Path $mediaDir "video.mp4") `
  (Join-Path $mediaDir "poster.jpg") `
  $previewDir

python (Join-Path $eng "verify_video.py") (Join-Path $mediaDir "video.mp4")
