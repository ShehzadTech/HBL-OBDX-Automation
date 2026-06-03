# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: trade-finance\view-import-lc.spec.ts >> View Import Letter of Credit — Read-Only Maker View >> Tab 1 — LC Details >> TC-VLC-020 @regression  View Availments link is clickable
- Location: tests\trade-finance\view-import-lc.spec.ts:240:9

# Error details

```
Error: page.goto: net::ERR_ADDRESS_UNREACHABLE at http://172.20.3.113:7777/home.html?ojr=login-form-main
Call log:
  - navigating to "http://172.20.3.113:7777/home.html?ojr=login-form-main", waiting until "load"

```

```
Tearing down "context" exceeded the test timeout of 180000ms.
```