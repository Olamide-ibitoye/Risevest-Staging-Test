# Test Execution Results

## Latest run

- Command: `npm run test:cross`
- Browsers: Chromium and Firefox
- Workers: `--workers=1` for each browser (serial execution)
- Result:
  - Chromium: 7 passed
  - Firefox: 7 passed

## Notes

- Some runs may surface intermittent UI modals (e.g., "Allow notifications" / "Direct Bank Funding"). The test suite includes resilient modal dismissal.
- Firefox runs can be slower; serial execution is used for stability.
