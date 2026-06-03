# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: trade-finance\view-import-lc.spec.ts >> View Import Letter of Credit — Read-Only Maker View >> Header Summary Bar >> TC-VLC-007 @regression  OBDX Reference Number displays
- Location: tests\trade-finance\view-import-lc.spec.ts:139:9

# Error details

```
Error: page.goto: net::ERR_NETWORK_IO_SUSPENDED at http://172.20.3.113:7777/home.html?ojr=login-form-main
Call log:
  - navigating to "http://172.20.3.113:7777/home.html?ojr=login-form-main", waiting until "load"

```

```
Tearing down "context" exceeded the test timeout of 180000ms.
```