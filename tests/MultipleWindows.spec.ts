// Handling Multiple Windows using browser and context

// import {test, expect, chromium} from "@playwright/test";

// test('Multiple Windows Handling', async () => {
//     const browser = await chromium.launch();
//     const context = await browser.newContext();
//     const page1 = await context.newPage();

//     await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
//     await page1.waitForTimeout(2000)

//     const page2 = await context.newPage();

//     await page2.goto('http://www.orangehrm.com/')
//     await page2.waitForTimeout(2000)
// })

// Handling Multiple Windows using Promise.all()

import {test, expect, chromium} from "@playwright/test";

test('Multiple Windows Handling', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page1 = await context.newPage();

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    const [newtab] = await Promise.all([
        context.waitForEvent('page'),
        await page1.getByText('OrangeHRM, Inc').click()
    ])
    await page1.waitForLoadState
    await page1.waitForTimeout(2000)
})