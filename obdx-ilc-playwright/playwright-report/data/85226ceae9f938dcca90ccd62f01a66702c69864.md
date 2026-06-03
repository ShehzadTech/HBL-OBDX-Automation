# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: trade-finance\view-import-lc.spec.ts >> View Import Letter of Credit — Read-Only Maker View >> Header Summary Bar >> TC-VLC-006 @smoke  LC Reference No. displays correctly
- Location: tests\trade-finance\view-import-lc.spec.ts:132:9

# Error details

```
Test timeout of 180000ms exceeded.
```

```
TimeoutError: locator.click: Timeout 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Open Menu' })

```

```
Tearing down "context" exceeded the test timeout of 180000ms.
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - dialog "Session Warning" [ref=e3]:
    - generic [ref=e4]:
      - generic [ref=e5]:
        - heading "Session Warning" [level=1] [ref=e6]
        - generic "Close" [ref=e7]:
          - button "Close" [ref=e8] [cursor=pointer]:
            - generic [ref=e9]:
              - generic [ref=e11]: 
              - generic [ref=e12]: Close
      - generic [ref=e16]:
        - 'img "Data Visualization: Gauge. 0" [active] [ref=e18]':
          - img [ref=e19]:
            - generic [ref=e23]: "0"
          - img [ref=e27]
        - generic [ref=e28]: Your session has expired! The session expires automatically due to inactivity on the page.
      - button "Login" [ref=e34] [cursor=pointer]:
        - generic [ref=e36]: Login
  - generic [ref=e39]:
    - link [ref=e40] [cursor=pointer]:
      - /url: "#maincontent"
      - text: Skip to main content
    - generic [ref=e41]:
      - banner [ref=e42]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - generic [ref=e45]:
              - button [ref=e47] [cursor=pointer]:
                - generic [ref=e50]: 
              - link [ref=e52] [cursor=pointer]:
                - /url: "#"
                - img [ref=e53]
            - generic [ref=e57]:
              - generic [ref=e59]: 
              - combobox [ref=e60]:
                - textbox [ref=e61]:
                  - /placeholder: Search
            - generic [ref=e62]:
              - button [ref=e65] [cursor=pointer]:
                - generic [ref=e68]:
                  - text: 
                  - generic [ref=e69]: 99+
              - button [ref=e72] [cursor=pointer]:
                - generic [ref=e73]:
                  - img [ref=e75]:
                    - generic [ref=e78]: CM
                  - text:  
          - generic [ref=e84]:
            - heading [level=1] [ref=e85]: Overview
            - button [ref=e89] [cursor=pointer]:
              - generic [ref=e90]:
                - generic [ref=e91]: Personalization Menu
                - generic [ref=e92]: 
      - main [ref=e94]:
        - generic [ref=e104]:
          - generic [ref=e119]:
            - heading [level=2] [ref=e124]: Bulk File Upload
            - generic [ref=e129]:
              - generic [ref=e132]:
                - combobox [ref=e133]:
                  - generic [ref=e137]: Identifier
                  - generic [ref=e139]: 
                - text: 
                - generic [ref=e142]: Required
              - generic [ref=e145]:
                - generic [ref=e149]: Upload
                - generic [ref=e152] [cursor=pointer]:  Choose File
            - button [ref=e157] [cursor=pointer]:
              - generic [ref=e159]: Submit
          - generic [ref=e166]:
            - heading [level=2] [ref=e171]: Quick Links
            - list [ref=e175]:
              - listitem [ref=e176]:
                - link [ref=e177] [cursor=pointer]:
                  - /url: "#"
                  - generic [ref=e178]: Make Payment
              - listitem [ref=e179]:
                - link [ref=e180] [cursor=pointer]:
                  - /url: "#"
                  - generic [ref=e181]: File Upload
              - listitem [ref=e182]:
                - link [ref=e183] [cursor=pointer]:
                  - /url: "#"
                  - generic [ref=e184]: Uploaded Files Inquiry
          - generic [ref=e189]:
            - heading [level=2] [ref=e194]: Transactions
            - generic [ref=e197]:
              - generic [ref=e201]:
                - text: 
                - tablist [ref=e204]:
                  - tab [selected] [ref=e205] [cursor=pointer]:
                    - generic [ref=e207]: Pending For Approval
                  - tab [ref=e208] [cursor=pointer]:
                    - generic [ref=e210]: My Initiated List
                  - tab [ref=e211] [cursor=pointer]:
                    - generic [ref=e213]: Transaction Log
                  - tab [ref=e214] [cursor=pointer]:
                    - generic [ref=e216]: My Approved List
                  - tab [ref=e217] [cursor=pointer]:
                    - generic [ref=e219]: Modification Requested
                - button [ref=e221] [cursor=pointer]:
                  - generic [ref=e222]: 
              - generic [ref=e226]:
                - generic [ref=e229]:
                  - generic [ref=e230]: All
                  - generic [ref=e233]: "0"
                - generic [ref=e236]:
                  - generic [ref=e237]: Financial
                  - generic [ref=e240]: "0"
                - generic [ref=e243]:
                  - generic [ref=e244]: Non Financial
                  - generic [ref=e247]: "0"
                - generic [ref=e250]:
                  - generic [ref=e251]: Urgent
                  - generic [ref=e254]: "0"
              - generic [ref=e255]:
                - toolbar [ref=e257]:
                  - generic [ref=e258] [cursor=pointer]:
                    - generic [ref=e261]: Financial
                    - radio [checked] [ref=e262]
                  - generic [ref=e263] [cursor=pointer]:
                    - generic [ref=e266]: Non Financial
                    - radio [ref=e267]
                - generic [ref=e268]:
                  - toolbar [ref=e269]:
                    - generic [ref=e270] [cursor=pointer]:
                      - generic [ref=e273]: 隷
                      - radio [checked] [ref=e274]
                    - generic [ref=e275] [cursor=pointer]:
                      - generic [ref=e278]: 
                      - radio [ref=e279]
                  - link [ref=e281] [cursor=pointer]:
                    - /url: "#"
                    - generic [ref=e282]: 
  - text:   兩                                   
```