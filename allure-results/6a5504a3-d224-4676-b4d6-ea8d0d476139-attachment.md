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