import {test, expect} from "@playwright/test";

test('Screenshot', async ({page}) => {
    await page.goto('https://www.amazon.in/')
    await page.waitForTimeout(5000)
    await page.screenshot({path : 'C:/Users/Ajay/VS Code Ajay/Playwright/screenshots/text'+Date.now()+'homepage.png'})
    await page.screenshot({path : 'C:/Users/Ajay/VS Code Ajay/Playwright/screenshots/text'+Date.now()+'fullpage.png',fullPage:true})
    await page.locator('#nav-logo-sprites').screenshot({path : 'C:/Users/Ajay/VS Code Ajay/Playwright/screenshots/text'+Date.now()+'element.png'})
})


