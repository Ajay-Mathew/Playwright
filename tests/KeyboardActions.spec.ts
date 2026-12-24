/*Interview Questions
How to perform keyboard actions?
We use .press and .insertText to perform keyboard action
*/
import {test, expect} from "@playwright/test";

test('Keyboard Actions', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#name').fill('abc@gmail.com')
    await page.keyboard.press('Control+A')
    await page.keyboard.press('Control+X')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Control+V')
    await page.keyboard.press('Tab')
    await page.keyboard.insertText('9941716758')
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.insertText('Ajay')
    await page.screenshot({path : 'C:/Users/Ajay/VS Code Ajay/Playwright/screenshots/text'+Date.now()+'currentpage.png'})
    await page.waitForTimeout(3000)
})