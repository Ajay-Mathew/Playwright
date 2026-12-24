// import {test, expect} from "@playwright/test";
// test('PageMethods', async ({page}) => {
//     await page.goto('https://testautomationpractice.blogspot.com/');
//     // await page.locator('#name').fill('Ajay');
//     await page.fill('#name','Ajay');
//     await page.click('//button[@name="start"]');
//     await page.waitForTimeout(5000);
// })

import {test, expect, Locator} from "@playwright/test";
test('PageMethods', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator('#name').fill('Ajay');
    await page.fill('#name','Ajay');
    const btn : Locator = await page.locator('//button[@name="start"]');
    await btn.click();
    // await page.close();
    const url = await page.url();
    console.log(url);
    const title = await page.title();
    console.log(title);
    await page.locator('#sunday').check()
    await page.locator('#sunday').uncheck()
    await page.selectOption('#country', "india")
    await page.waitForTimeout(5000);
})

// Task 1
// import {test, expect} from "@playwright/test";
// test('PageMethods', async ({page}) => {
//     await page.goto('https://www.facebook.com/');
//     await page.locator('#_R_c9l6neappb6amH1_').fill('ajaymathew1234@gmail.com');
//     await page.locator('#_R_cdl6neappb6amH1_').fill('password');
//     await page.click('//div [@aria-label="Log in"]');
//     await page.waitForTimeout(5000);
// })