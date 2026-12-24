import {test, expect, Locator} from "@playwright/test";

test('Alerts', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    page.on('dialog', async dialog =>{
        expect (dialog.type()).toBe('alert')
        expect (dialog.message()).toBe('I am an alert box!')
        await page.waitForTimeout(5000)
        await dialog.accept()
        // expect (dialog.type()).toBe('confirm')
        // expect (dialog.message()).toBe('Press a button!')
        // await page.waitForTimeout(5000)
        // await dialog.accept()
        // expect (dialog.type()).toBe('prompt')
        // expect (dialog.message()).toBe('Please enter your name:')
        // await page.waitForTimeout(5000)
        // await dialog.accept()
    })
    await page.getByText('Simple Alert').click()
    // await page.getByText('Confirmation Alert').click()
    // await page.getByText('Prompt Alert').click()
})