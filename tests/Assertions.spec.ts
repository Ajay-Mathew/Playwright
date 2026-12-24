import {test, expect, Locator} from "@playwright/test";

test('Assertion', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/')
    await expect(page).toHaveTitle('Automation Testing Practice')
    await expect(page.locator('button.start')).toBeEnabled()
    const box: Locator = await page.locator('#sunday')
    await box.check()
    await expect (box).toBeChecked()
    const txt: Locator = await page.getByText('Data Entry Form')
    await expect(txt).toHaveText('Data Entry Form')
    await expect(txt).toContainText ('Data')
    const inputbox : Locator = await page.locator('#name')
    await inputbox.fill('Ajay')
    await expect(inputbox).toHaveValue("Ajay")
    await expect(page.locator('#country option')).toHaveCount (10)
})