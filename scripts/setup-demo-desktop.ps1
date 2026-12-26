# setup-demo-desktop.ps1
# Tworzy bezpieczny folder demonstracyjny C:\FoldenDemo\ z realistycznymi plikami
# (zero prywatnych sciezek, zero .tmp.*, zero "document 1-4") do czystych zrzutow ekranu.
param(
  [string]$Root = "C:\FoldenDemo"
)

$ErrorActionPreference = "Stop"

$dirs = @(
  "Desktop\Invoices_2026",
  "Desktop\Client_Briefs",
  "Desktop\Design_Assets",
  "Projects\Folden_Desktop",
  "Projects\Portfolio_Site",
  "Projects\Shader_Notes",
  "Projects\Audio_Tools",
  "Downloads\Releases",
  "Downloads\Receipts",
  "Screenshots\UI_Refs"
)

foreach ($d in $dirs) {
  New-Item -ItemType Directory -Force -Path (Join-Path $Root $d) | Out-Null
}

$files = @(
  @{ Path = "Desktop\Invoices_2026\Invoice_2026-11_Studio.pdf"; Text = "Demo PDF placeholder" },
  @{ Path = "Desktop\Invoices_2026\Invoice_2026-12_Cloud.pdf"; Text = "Demo PDF placeholder" },
  @{ Path = "Desktop\Invoices_2026\Tax_Summary_Q4.xlsx"; Text = "Demo spreadsheet placeholder" },
  @{ Path = "Desktop\Client_Briefs\Onboarding_Guide.docx"; Text = "Demo document placeholder" },
  @{ Path = "Desktop\Client_Briefs\Roadmap_Q1_2027.pdf"; Text = "Demo PDF placeholder" },
  @{ Path = "Desktop\Design_Assets\Wireframe_Dashboard.png"; Text = "Demo image placeholder" },
  @{ Path = "Desktop\Design_Assets\Brand_Marks_v3.svg"; Text = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'/>" },
  @{ Path = "Downloads\Receipts\Domain_Renewal_Receipt.pdf"; Text = "Demo PDF placeholder" },
  @{ Path = "Downloads\Releases\Folden-v3.8.6-Portable.zip"; Text = "Demo archive placeholder" },
  @{ Path = "Downloads\Releases\Release_Notes_3.8.6.md"; Text = "# Folden 3.8.6" },
  @{ Path = "Screenshots\UI_Refs\Acrylic_Light_Test.png"; Text = "Demo screenshot placeholder" },
  @{ Path = "Screenshots\UI_Refs\Settings_Layout_Ref.png"; Text = "Demo screenshot placeholder" }
)

foreach ($f in $files) {
  $target = Join-Path $Root $f.Path
  if (-not (Test-Path $target)) {
    Set-Content -Path $target -Value $f.Text -Encoding UTF8
  }
}

Write-Host "Gotowe! Utworzono czyste dane demo w: $Root" -ForegroundColor Green
Write-Host "Wskazowki do czystych ujec (7 punktow):"
Write-Host "  1. 01-hero-desktop.webp       - czysty pulpit z $Root (zero .tmp.drivedownload / .tmp.driveupload i bez literowek w nazwach)"
Write-Host "  2. 02-quick-flop.webp         - wylacz niska przezroczystosc nad tekstem VS Code i uzyj folderu $Root\Projects"
Write-Host "  3. 03d-settings-license.webp  - pusty pasek wyszukiwania (bez 'glow'), zaktualizowane napisy Loc.cs (bez 'Portable USB drives' ani 'purchase email', nieodmienne 'Folden')"
Write-Host "  4. 04-view-modes.webp         - pokaz 3 rozne panele (Ikony + nazwy, Szczegoly, Tylko ikony)"
Write-Host "  5. 05-auto-rules.webp         - nazwa panelu np. 'Invoices', sciezka $Root\Desktop"
Write-Host "  6. 09-idle-performance-en.png - Menedzer zadan z 0% CPU, 0 MB/s Dysku i 0 Mbps Sieci"
Write-Host "  7. presets/preset-*.webp      - przypnij realistyczne pliki z $Root zamiast 'New folder' / 'document 1'"
