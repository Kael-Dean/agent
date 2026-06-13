# Export each plan's .docx -> .pdf using Microsoft Word COM (== manual "Save As PDF").
# Produces PDFs that visually match Word exactly (correct Thai fonts/layout),
# unlike LibreOffice (soffice) which renders differently.
#
# Usage:
#   powershell -ExecutionPolicy Bypass -File export_pdf_via_word.ps1 -Root "<dir>" [-From 1] [-To 100]
#
# Selection: every immediate subdirectory of -Root that contains a non-temp .docx
# is treated as one plan. The plan number = first integer in the folder name,
# filtered by -From..-To. The target PDF = same path as the .docx with .pdf extension
# (the old PDF is deleted first, then re-exported).
#
# NOTE: docx produced by the `docx` npm library make Word raise "unreadable content"
# on open -> COM Open() throws 0x800A175D and can destabilise the instance. We open
# with OpenAndRepair=$true (ReadWrite) and Close without saving, so the docx is left
# unchanged. If a file still crashes Word, the instance is rebuilt for the next file.

param(
    [Parameter(Mandatory = $true)] [string]$Root,
    [int]$From = 1,
    [int]$To = 100
)

$ErrorActionPreference = 'Stop'
$miss = [System.Reflection.Missing]::Value

# Word ExportAsFixedFormat constants (match default "Save As PDF" dialog)
$wdExportFormatPDF         = 17
$wdExportOptimizeForPrint  = 0
$wdExportAllDocument       = 0
$wdExportDocumentContent   = 0
$wdExportCreateNoBookmarks = 0
$wdDoNotSaveChanges        = 0

$logPath = Join-Path $Root '_export_pdf_log.txt'
function Log($msg) { $msg | Out-File -FilePath $logPath -Append -Encoding utf8 }

Set-Content -LiteralPath $logPath -Value "=== Word PDF export run $(Get-Date -Format s) (From=$From To=$To) ===" -Encoding utf8

function New-Word {
    Get-Process WINWORD -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Milliseconds 400
    $w = New-Object -ComObject Word.Application
    $w.Visible = $false
    $w.DisplayAlerts = 0   # wdAlertsNone
    return $w
}

# Collect plan dirs: subdir with a non-temp .docx and a plan number in range
$plans = @()
foreach ($d in (Get-ChildItem -LiteralPath $Root -Directory)) {
    $docx = Get-ChildItem -LiteralPath $d.FullName -Filter '*.docx' -File |
            Where-Object { $_.Name -notlike '~$*' } | Select-Object -First 1
    if (-not $docx) { continue }
    if ($d.Name -notmatch '(\d+)') { continue }
    $n = [int]$Matches[1]
    if ($n -lt $From -or $n -gt $To) { continue }
    $plans += [pscustomobject]@{ Num = $n; Docx = $docx.FullName; Pdf = [IO.Path]::ChangeExtension($docx.FullName, '.pdf') }
}
$plans = $plans | Sort-Object Num

$msg = "Found $($plans.Count) plan(s) to export."
Write-Output $msg; Log $msg

$ok = 0; $fail = 0
$failed = @()
$word = New-Word

foreach ($p in $plans) {
    if (-not $word) { $word = New-Word }
    $doc = $null
    try {
        if (Test-Path -LiteralPath $p.Pdf) { Remove-Item -LiteralPath $p.Pdf -Force }
        # ReadOnly=$false so OpenAndRepair can run; OpenAndRepair=$true (13th positional)
        $doc = $word.Documents.Open($p.Docx, $false, $false, $false, $miss,$miss,$miss,$miss,$miss,$miss,$miss,$false, $true)
        $doc.ExportAsFixedFormat(
            $p.Pdf, $wdExportFormatPDF, $false, $wdExportOptimizeForPrint,
            $wdExportAllDocument, 0, 0, $wdExportDocumentContent,
            $true, $true, $wdExportCreateNoBookmarks, $true, $true, $false)
        $doc.Close($wdDoNotSaveChanges)   # discard the in-memory repair; docx unchanged
        $doc = $null
        $ok++
        Log ("OK   [{0}] {1}" -f $p.Num, [IO.Path]::GetFileName($p.Pdf))
    }
    catch {
        $fail++
        $name = [IO.Path]::GetFileName($p.Docx)
        $failed += ("[{0}] {1} :: {2}" -f $p.Num, $name, $_.Exception.Message)
        Log ("FAIL [{0}] {1} :: {2}" -f $p.Num, $name, $_.Exception.Message)
        # the instance may be unstable after a failure -> rebuild for the next file
        if ($doc) { try { $doc.Close($wdDoNotSaveChanges) } catch {} }
        try { $word.Quit() } catch {}
        $word = $null
    }
}

if ($word) { try { $word.Quit() } catch {} }
Get-Process WINWORD -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

Log ""
$summary = "SUMMARY ok=$ok fail=$fail total=$($plans.Count)"
Log $summary
Write-Output $summary
if ($failed.Count -gt 0) {
    Write-Output "---- FAILURES ----"
    $failed | ForEach-Object { Write-Output $_ }
}
