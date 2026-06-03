# Run the 44 tests that failed in the 2026-05-25T09:42 full-suite run.
# Each test is invoked individually to sidestep PowerShell's pipe-in-regex
# quoting issue with `-g "A|B"`. Results are appended to a log so we can
# triage afterwards without re-running.

$ErrorActionPreference = 'Continue'
$startTime = Get-Date
$logPath = Join-Path $PSScriptRoot '..\reports\failing-rerun-2026-05-25.log'
$resultsPath = Join-Path $PSScriptRoot '..\reports\failing-rerun-2026-05-25.json'
New-Item -ItemType Directory -Force -Path (Split-Path $logPath) | Out-Null

$tests = @(
  # TC-BS series
  'TC-BS-001','TC-BS-002','TC-BS-005','TC-BS-007','TC-BS-008','TC-BS-009',
  'TC-BS-010','TC-BS-011','TC-BS-012','TC-BS-013','TC-BS-017','TC-BS-020',
  'TC-BS-024','TC-BS-025','TC-BS-026','TC-BS-035','TC-BS-036','TC-BS-038',
  'TC-BS-039','TC-BS-040','TC-BS-044','TC-BS-045',
  # TC-IMPLC series
  'TC-IMPLC-004','TC-IMPLC-007','TC-IMPLC-008','TC-IMPLC-012','TC-IMPLC-014',
  'TC-IMPLC-016','TC-IMPLC-017','TC-IMPLC-018','TC-IMPLC-019','TC-IMPLC-020',
  'TC-IMPLC-021','TC-IMPLC-022','TC-IMPLC-023','TC-IMPLC-030','TC-IMPLC-031',
  'TC-IMPLC-032','TC-IMPLC-035','TC-IMPLC-038','TC-IMPLC-043','TC-IMPLC-046',
  'TC-IMPLC-048','TC-IMPLC-049'
)

"Run started: $startTime" | Set-Content $logPath -Encoding utf8
"Total tests: $($tests.Count)" | Add-Content $logPath -Encoding utf8

$results = @()
$idx = 0
foreach ($t in $tests) {
  $idx++
  $iterStart = Get-Date
  "" | Add-Content $logPath -Encoding utf8
  "[$idx/$($tests.Count)] $t  ($(Get-Date -Format 'HH:mm:ss'))" | Add-Content $logPath -Encoding utf8
  $out = & npx playwright test tests/trade-finance/ilc-create.spec.ts -g $t 2>&1 | Out-String
  $code = $LASTEXITCODE
  $out | Add-Content $logPath -Encoding utf8
  $duration = (New-TimeSpan -Start $iterStart -End (Get-Date)).TotalSeconds
  $passed = $out -match '\b1 passed\b'
  $skipped = $out -match '\b1 skipped\b' -or $out -match '\b1 did not run\b'
  $failed = $out -match '\b1 failed\b'
  $status = if ($passed) { 'passed' } elseif ($skipped) { 'skipped' } elseif ($failed) { 'failed' } else { 'unknown' }
  $results += [pscustomobject]@{ id = $t; status = $status; durationSec = [int]$duration; exitCode = $code }
  "RESULT $t = $status (exit $code, ${duration}s)" | Add-Content $logPath -Encoding utf8
}

$endTime = Get-Date
$totalDuration = (New-TimeSpan -Start $startTime -End $endTime).TotalSeconds
$results | ConvertTo-Json -Depth 3 | Set-Content $resultsPath -Encoding utf8

"" | Add-Content $logPath -Encoding utf8
"Run finished: $endTime  (total ${totalDuration}s)" | Add-Content $logPath -Encoding utf8
"Passed:  $(($results | Where-Object status -eq 'passed').Count)" | Add-Content $logPath -Encoding utf8
"Failed:  $(($results | Where-Object status -eq 'failed').Count)" | Add-Content $logPath -Encoding utf8
"Skipped: $(($results | Where-Object status -eq 'skipped').Count)" | Add-Content $logPath -Encoding utf8
"Unknown: $(($results | Where-Object status -eq 'unknown').Count)" | Add-Content $logPath -Encoding utf8

Write-Output "DONE. See $logPath and $resultsPath"
