import {test, expect} from "@playwright/test";

test('Check & Radio', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#male').check()
    await page.locator('#female').check()
    await page.locator('#female').uncheck()
    await page.waitForTimeout(5000)
})