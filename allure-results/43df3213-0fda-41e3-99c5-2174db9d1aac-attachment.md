# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleWindows.spec.ts >> Multiple Windows Handling
- Location: tests\MultipleWindows.spec.ts:23:1

# Error details

```
Error: browserType.launch: Executable doesn't exist at C:\Users\Ajay\AppData\Local\ms-playwright\chromium_headless_shell-1255\chrome-headless-shell-win64\chrome-headless-shell.exe
╔════════════════════════════════════════════════════════════╗
║ Looks like Playwright was just installed or updated.       ║
║ Please run the following command to download new browsers: ║
║                                                            ║
║     npx playwright install                                 ║
║                                                            ║
║ <3 Playwright Team                                         ║
╚════════════════════════════════════════════════════════════╝
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - navigation [ref=f2e2]:
    - link "PRODUCT STORE" [ref=f2e3]:
      - /url: index.html
    - list [ref=f2e6]:
      - listitem [ref=f2e7]:
        - link "Home (current)" [ref=f2e8]:
          - /url: index.html
          - text: Home
          - generic [ref=f2e9]: (current)
      - listitem [ref=f2e10]:
        - link "Contact" [ref=f2e11]:
          - /url: "#"
      - listitem [ref=f2e12]:
        - link "About us" [ref=f2e13]:
          - /url: "#"
      - listitem [ref=f2e14]:
        - link "Cart" [ref=f2e15]:
          - /url: cart.html
      - listitem [ref=f2e16]:
        - link "Log in" [ref=f2e17]:
          - /url: "#"
      - listitem
      - listitem
      - listitem [ref=f2e18]:
        - link "Sign up" [ref=f2e19]:
          - /url: "#"
    - generic [ref=f2e21]:
      - list [ref=f2e22]:
        - listitem [ref=f2e23] [cursor=pointer]
        - listitem [ref=f2e24] [cursor=pointer]
        - listitem [ref=f2e25] [cursor=pointer]
      - img "First slide" [ref=f2e28]
      - button "Previous" [ref=f2e29] [cursor=pointer]
      - button "Next" [ref=f2e32] [cursor=pointer]
  - generic [ref=f2e36]:
    - generic [ref=f2e38]:
      - link "CATEGORIES" [ref=f2e39]:
        - /url: ""
      - link "Phones" [ref=f2e40]:
        - /url: "#"
      - link "Laptops" [ref=f2e41]:
        - /url: "#"
      - link "Monitors" [ref=f2e42]:
        - /url: "#"
    - list [ref=f2e45]:
      - listitem [ref=f2e46]:
        - button "Previous" [ref=f2e47]
      - listitem [ref=f2e48]:
        - button "Next" [ref=f2e49] [cursor=pointer]
  - generic [ref=f2e51]:
    - generic [ref=f2e54]:
      - heading "About Us" [level=4] [ref=f2e55]
      - paragraph [ref=f2e56]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=f2e59]:
      - heading "Get in Touch" [level=4] [ref=f2e60]
      - paragraph [ref=f2e61]: "Address: 2390 El Camino Real"
      - paragraph [ref=f2e62]: "Phone: +440 123456"
      - paragraph [ref=f2e63]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=f2e67]
  - contentinfo [ref=f2e69]:
    - paragraph [ref=f2e70]: Copyright © Product Store
```

# Test source

```ts
  1  | // Handling Multiple Windows using browser and context
  2  | 
  3  | // import {test, expect, chromium} from "@playwright/test";
  4  | 
  5  | // test('Multiple Windows Handling', async () => {
  6  | //     const browser = await chromium.launch();
  7  | //     const context = await browser.newContext();
  8  | //     const page1 = await context.newPage();
  9  | 
  10 | //     await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  11 | //     await page1.waitForTimeout(2000)
  12 | 
  13 | //     const page2 = await context.newPage();
  14 | 
  15 | //     await page2.goto('http://www.orangehrm.com/')
  16 | //     await page2.waitForTimeout(2000)
  17 | // })
  18 | 
  19 | // Handling Multiple Windows using Promise.all()
  20 | 
  21 | import {test, expect, chromium} from "@playwright/test";
  22 | 
  23 | test('Multiple Windows Handling', async () => {
> 24 |     const browser = await chromium.launch();
     |                                    ^ Error: browserType.launch: Executable doesn't exist at C:\Users\Ajay\AppData\Local\ms-playwright\chromium_headless_shell-1255\chrome-headless-shell-win64\chrome-headless-shell.exe
  25 |     const context = await browser.newContext();
  26 |     const page1 = await context.newPage();
  27 | 
  28 |     await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  29 | 
  30 |     const [newtab] = await Promise.all([
  31 |         context.waitForEvent('page'),
  32 |         await page1.getByText('OrangeHRM, Inc').click()
  33 |     ])
  34 |     await page1.waitForLoadState
  35 |     await page1.waitForTimeout(2000)
  36 | })
```