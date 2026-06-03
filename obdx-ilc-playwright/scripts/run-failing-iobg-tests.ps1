# Re-run only the 36 IOBG tests that failed in the 2026-05-29 full-suite
# run. After the Tab 1 Beneficiary + Tab 2 locator fixes, most should
# now pass.
$ErrorActionPreference = 'Continue'
$startTime = Get-Date
$logPath = Join-Path $PSScriptRoot '..\reports\failing-iobg-rerun-2026-05-29.log'
$resultsPath = Join-Path $PSScriptRoot '..\reports\failing-iobg-rerun-2026-05-29.json'
New-Item -ItemType Directory -Force -Path (Split-Path $logPath) | Out-Null

$tests = @(
  'TC-IOBG-018','TC-IOBG-019','TC-IOBG-020','TC-IOBG-021','TC-IOBG-023',
  'TC-IOBG-027','TC-IOBG-028','TC-IOBG-029',
  'TC-IOBG-030','TC-IOBG-031','TC-IOBG-032','TC-IOBG-033','TC-IOBG-034','TC-IOBG-035','TC-IOBG-036',
  'TC-IOBG-037','TC-IOBG-038','TC-IOBG-039','TC-IOBG-040',
  'TC-IOBG-041','TC-IOBG-042','TC-IOBG-043','TC-IOBG-044','TC-IOBG-N03',
  'TC-IOBG-045','TC-IOBG-047','TC-IOBG-048','TC-IOBG-049','TC-IOBG-050','TC-IOBG-051','TC-IOBG-052',
  'TC-IOBGBS-001','TC-IOBGBS-002','TC-IOBGBS-003','TC-IOBGBS-004','TC-IOBGBS-005'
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
  $out = & npx playwright test tests/trade-finance/initiate-outward-bg.spec.ts -g $t 2>&1 | Out-String
  $code = $LASTEXITCODE
  $out | Add-Content $logPath -Encoding utf8
  $duration = (New-TimeSpan -Start $iterStart -End (Get-Date)).TotalSeconds
  $passed = $out -match '\b1 passed\b'
  $skipped = $out -match '\b1 skipped\b' -or $out -match '\b1 did not run\b'
  $failed = $out -match '\b1 failed\b' -or $out -match '\b\d+ failed\b'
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
