# Test Execution Results

## Latest run

- Command: `npm run test:cross`
- Browsers: Chromium and Firefox
- Workers: `--workers=1` for each browser (serial execution)
- Result:
  - Chromium: 7 passed
  - Firefox: 7 passed

## Test cases executed (all passed)

These are the test cases in `tests/risevest.e2e.spec.js` executed during the latest run.

### Chromium (7/7 passed)

- `Login › shows error for invalid email`
- `Login › shows error for invalid password`
- `Login › successfully logs in with valid credentials`
- `View Wallet: wallet section accessible and balance displayed`
- `Show/Hide Wallet Balance: toggles visibility`
- `View Plans: existing plans section displays`
- `Create a Plan: completes creation flow and verifies plan appears`

### Firefox (7/7 passed)

- `Login › shows error for invalid email`
- `Login › shows error for invalid password`
- `Login › successfully logs in with valid credentials`
- `View Wallet: wallet section accessible and balance displayed`
- `Show/Hide Wallet Balance: toggles visibility`
- `View Plans: existing plans section displays`
- `Create a Plan: completes creation flow and verifies plan appears`

## Notes

- Some runs may surface intermittent UI modals (e.g., "Allow notifications" / "Direct Bank Funding"). The test suite includes resilient modal dismissal.
- Firefox runs can be slower; serial execution is used for stability.
