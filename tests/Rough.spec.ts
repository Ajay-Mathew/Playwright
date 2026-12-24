// import {test, expect} from "@playwright/test";

// test ('Frame', async ({page}) => {
//     await page.goto('https://letcode.in/frame')
//     const frm = page.frameLocator('#firstFr')
//     await frm.getByPlaceholder('Enter name').fill('Ajay')
//     // await frm.locator('//input[@name="fname"]').fill('Ajay')
//     await page.waitForTimeout(5000)
//     const framecount = await page.frames()
//     console.log(framecount.length);
// })

// import {test, expect, Locator} from "@playwright/test";

// test('Multiple Check Box', async ({page}) => {
//     await page.goto('https://testautomationpractice.blogspot.com/')
//     const checkboxes : Locator[] = [page.locator('#sunday'), page.locator('#monday'), page.locator('#tuesday')]
//     for(const checkboxes1 of checkboxes) {
//         await checkboxes1.check()
//     }
//     await page.waitForTimeout(3000)
// })

import {test, expect, Locator} from "@playwright/test";

test('Alerts', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    page.on('dialog', async dialog =>{
        // expect (dialog.type()).toBe('alert')
        // expect (dialog.message()).toBe('I am an alert box!')
        // await page.waitForTimeout(5000)
        // await dialog.accept()
        expect (dialog.type()).toBe('confirm')
        expect (dialog.message()).toBe('Press a button!')
        await page.waitForTimeout(5000)
        await dialog.accept()
        // expect (dialog.type()).toBe('prompt')
        // expect (dialog.message()).toBe('Please enter your name:')
        // await page.waitForTimeout(3000)
        // await dialog.accept('Ajay')
    })
    // await page.getByText('Simple Alert').click()
    await page.getByText('Confirmation Alert').click()
    const txt1: Locator = await page.locator('#demo')
    await expect(txt1).toHaveText('You pressed OK!')
    await page.waitForTimeout(3000)    
    // await page.getByText('Prompt Alert').click()
    // const txt: Locator = await page.locator('#demo')
    // await expect(txt).toHaveText('Hello Ajay! How are you today?')
    // await page.waitForTimeout(3000)
})

    // const txt: Locator = await page.getByText('Data Entry Form')
    // await expect(txt).toHaveText('Data Entry Form')