import {test, expect, Locator} from "@playwright/test";

test('Drop Down', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const DD : Locator = page.locator('#country')
    await DD.selectOption('china')
    await DD.selectOption({label:'Canada'})
    await DD.selectOption({value:'uk'})
    await DD.selectOption({index:6})
    await page.waitForTimeout(5000)
})

