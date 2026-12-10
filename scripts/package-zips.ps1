param([ValidateSet('source','playables')][string]$Target = 'source')
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.IO.Compression
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
function New-ZipFromFiles([string]$Destination, [string]$BaseDirectory, [string[]]$Files) {
  if (Test-Path -LiteralPath $Destination) { Remove-Item -LiteralPath $Destination -Force }
  $archive = [System.IO.Compression.ZipFile]::Open($Destination, [System.IO.Compression.ZipArchiveMode]::Create)
  try {
    foreach ($file in $Files) {
      $entry = $file.Substring($BaseDirectory.Length).TrimStart([char[]]@('\\','/')).Replace('\\','/')
      [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $file, $entry, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
    }
  } finally { $archive.Dispose() }
}
if ($Target -eq 'source') {
  $files = [System.Collections.Generic.List[string]]::new()
  foreach ($name in @('package.json','package-lock.json','vite.config.js','index.html','.gitignore','README.md')) {
    $path = Join-Path $root $name
    if (Test-Path -LiteralPath $path -PathType Leaf) { $files.Add((Resolve-Path -LiteralPath $path).Path) }
  }
  foreach ($folder in @('src','public','scripts')) {
    $path = Join-Path $root $folder
    if (Test-Path -LiteralPath $path -PathType Container) {
      Get-ChildItem -LiteralPath $path -File -Recurse | ForEach-Object { $files.Add($_.FullName) }
    }
  }
  New-ZipFromFiles (Join-Path $root 'phase-strike-github-source.zip') $root $files.ToArray()
} else {
  $dist = Join-Path $root 'dist-playables'
  if (!(Test-Path -LiteralPath (Join-Path $dist 'index.html'))) { throw 'dist-playables/index.html was not generated.' }
  $files = @(Get-ChildItem -LiteralPath $dist -File -Recurse | ForEach-Object { $_.FullName })
  New-ZipFromFiles (Join-Path $root 'phase-strike-playables.zip') $dist $files
}
