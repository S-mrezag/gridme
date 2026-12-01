<#
.SYNOPSIS
  Packages the sibling GridMe CEP extension folder and INSTALL.md into
  ./downloads/GridMe-Illustrator-CEP.zip without modifying ../GridMe.
#>

$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$websiteRoot = Split-Path -Parent $scriptDir
$workspaceRoot = Split-Path -Parent $websiteRoot
$sourceExt = Join-Path $workspaceRoot "GridMe"
$installGuide = Join-Path $scriptDir "INSTALL.md"
$downloadsDir = Join-Path $websiteRoot "downloads"
$outZip = Join-Path $downloadsDir "GridMe-Illustrator-CEP.zip"

if (-not (Test-Path $sourceExt)) {
  throw "Source GridMe extension folder not found at: $sourceExt"
}
if (-not (Test-Path $installGuide)) {
  throw "INSTALL.md not found at: $installGuide"
}

New-Item -ItemType Directory -Force -Path $downloadsDir | Out-Null
if (Test-Path $outZip) {
  Remove-Item -Force $outZip
}

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$zip = [System.IO.Compression.ZipFile]::Open($outZip, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $installGuide, "INSTALL.md") | Out-Null
  $files = Get-ChildItem -Path $sourceExt -Recurse -File
  foreach ($f in $files) {
    $rel = $f.FullName.Substring($workspaceRoot.Length).TrimStart('\', '/').Replace('\', '/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $f.FullName, $rel) | Out-Null
  }
} finally {
  $zip.Dispose()
}

$info = Get-Item $outZip
Write-Host ("Built {0} ({1} bytes)" -f $info.FullName, $info.Length)
