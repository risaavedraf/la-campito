# Vista previa local sin instalar nada (usa .NET incluido en Windows).
# Uso: powershell -ExecutionPolicy Bypass -File .\serve.ps1

$port = 8000
$root = (Get-Location).Path.TrimEnd('\')
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Menú disponible en http://localhost:$port  (Ctrl+C para detener)" -ForegroundColor Green

$mime = @{
  '.html' = 'text/html; charset=utf-8'
  '.js'   = 'text/javascript; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.webp' = 'image/webp'
  '.ico'  = 'image/x-icon'
  '.json' = 'application/json; charset=utf-8'
}

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    $rawPath = [Uri]::UnescapeDataString($request.Url.AbsolutePath)
    if ($rawPath -eq '/' -or $rawPath -eq '') { $rawPath = '/index.html' }
    $relativePath = $rawPath.TrimStart('/').Replace('/', '\')
    $fullPath = [System.IO.Path]::GetFullPath((Join-Path $root $relativePath))

    $isInsideRoot = $fullPath.StartsWith($root + '\', [System.StringComparison]::OrdinalIgnoreCase) -or
                    $fullPath.Equals($root, [System.StringComparison]::OrdinalIgnoreCase)
    if (-not $isInsideRoot) {
      $response.StatusCode = 403
      $bytes = [Text.Encoding]::UTF8.GetBytes('403 Forbidden')
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
      $response.Close()
      continue
    }

    if (Test-Path -LiteralPath $fullPath -PathType Leaf) {
      $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
      $contentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }
      $bytes = [System.IO.File]::ReadAllBytes($fullPath)
      $response.ContentType = $contentType
      $response.ContentLength64 = $bytes.Length
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $response.StatusCode = 404
      $bytes = [Text.Encoding]::UTF8.GetBytes('404 Not Found')
      $response.ContentType = 'text/plain; charset=utf-8'
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
    }
    $response.Close()
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
