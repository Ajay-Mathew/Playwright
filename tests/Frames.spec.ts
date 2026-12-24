import {test, expect} from "@playwright/test";
import { log } from "node:console";

test ('Frame', async ({page}) => {
    await page.goto('https://letcode.in/frame')
    const frm = page.frame({url:'https://letcode.in/frameui'})
    // await frm.getByPlaceholder('Enter name').fill('Ajay')
    // await frm.locator('//input[@name="fname"]').fill('Ajay')
    await page.waitForTimeout(5000)
    const framecount = await page.frames()
    console.log(framecount.length);
})