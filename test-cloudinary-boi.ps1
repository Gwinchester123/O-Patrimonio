$ErrorActionPreference = "Stop"

$cloudinaryPhotoIds = @(
  "01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11",
  "15", "16", "17", "18", "19", "20",
  "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32",
  "33", "34", "35", "36", "37", "38", "39", "40", "41", "42",
  "45", "46", "47", "48", "49", "50", "51", "53", "54", "55",
  "56", "57", "58", "59", "60", "62", "63", "64",
  "68", "69", "70", "80", "81", "82", "83", "84", "85", "86", "87",
  "88", "89"
)

$photoDirectory = Join-Path $PSScriptRoot "src\imagens\Brincantes do Boi"
if (-not (Test-Path -LiteralPath $photoDirectory -PathType Container)) {
  throw "Local photo folder not found: $photoDirectory"
}

$localPhotos = @(Get-ChildItem -LiteralPath $photoDirectory -File)
$photos = foreach ($id in $cloudinaryPhotoIds) {
  $matches = @($localPhotos | Where-Object { $_.BaseName -eq "Foto$id" })
  if ($matches.Count -ne 1) {
    throw "Esperava exatamente um arquivo local Foto$id; encontrei $($matches.Count)."
  }
  $matches[0]
}

if ($photos.Count -ne 69) {
  throw "Esperava 69 arquivos correspondentes; encontrei $($photos.Count)."
}

$baseUrl = "https://res.cloudinary.com/nmvcfqcp/image/upload"
$errors = @()

foreach ($photo in $photos) {
  $url = "$baseUrl/$($photo.Name)"
  try {
    $response = Invoke-WebRequest `
      -Uri $url `
      -Method Head `
      -MaximumRedirection 5 `
      -TimeoutSec 20 `
      -UseBasicParsing

    $statusCode = [int]$response.StatusCode
    if ($statusCode -lt 200 -or $statusCode -ge 300) {
      $errors += [pscustomobject]@{ File = $photo.Name; Status = $statusCode; Url = $url }
      Write-Output ("ERROR HTTP {0} {1}" -f $statusCode, $url)
    }
    else {
      Write-Output ("OK    HTTP {0} {1}" -f $statusCode, $url)
    }
  }
  catch {
    $statusCode = "NO RESPONSE"
    if ($_.Exception.Response -and $_.Exception.Response.StatusCode) {
      $statusCode = [int]$_.Exception.Response.StatusCode
    }
    $errors += [pscustomobject]@{ File = $photo.Name; Status = $statusCode; Url = $url }
    Write-Output ("ERROR HTTP {0} {1}" -f $statusCode, $url)
  }
}

Write-Output ""
Write-Output ("Testadas: {0}; com erro: {1}" -f $photos.Count, $errors.Count)
if ($errors.Count -gt 0) {
  Write-Output "URLs com erro:"
  $errors | ForEach-Object {
    Write-Output ("{0} HTTP {1} - {2}" -f $_.File, $_.Status, $_.Url)
  }
  exit 1
}
