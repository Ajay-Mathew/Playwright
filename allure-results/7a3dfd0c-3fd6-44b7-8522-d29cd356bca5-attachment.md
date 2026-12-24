# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Frames.spec.ts >> Frame
- Location: tests\Frames.spec.ts:4:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://letcode.in/frame", waiting until "load"

```

# Test source

```ts
  1  | import {test, expect} from "@playwright/test";
  2  | import { log } from "node:console";
  3  | 
  4  | test ('Frame', async ({page}) => {
> 5  |     await page.goto('https://letcode.in/frame')
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  6  |     const frm = page.frame({url:'https://letcode.in/frameui'})
  7  |     // await frm.getByPlaceholder('Enter name').fill('Ajay')
  8  |     // await frm.locator('//input[@name="fname"]').fill('Ajay')
  9  |     await page.waitForTimeout(5000)
  10 |     const framecount = await page.frames()
  11 |     console.log(framecount.length);
  12 | })
```