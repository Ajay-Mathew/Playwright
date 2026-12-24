import {test, expect} from '@playwright/test'

test("Soft Assertions", async ({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect.soft(page.getByAltText('companybranding')).toBeVisible()
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')
    // await page.getByRole('button',{class:"oxd-button oxd-button--medium oxd-button--main orangehrm-login-button"}).click()
    await expect(page.getByAltText('profile picture')).toBeVisible()
    await expect(page.getByText('Time at Work')).toBeVisible()
    await expect(page.getByLabel('Topbar Menu')).toBeVisible()
    await page.waitForTimeout(5000)
})