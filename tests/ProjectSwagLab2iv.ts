import { Page, Locator, expect} from "@playwright/test";

class AssertionFinishScreenshot {
    page : Page
    Total : Locator
    Finish : Locator

    constructor (page : Page){
        this.page = page
        this.Total = page.locator('//div[@class="summary_total_label"]')
        this.Finish = page.locator('#finish')
    }
    async AssertionFinishScreenshot() {
        await expect(this.Total).toContainText ('17.27')
        await this.page.waitForTimeout(1000)
        await this.Finish.click()
        await this.page.waitForTimeout(1000)
        await this.page.screenshot({path : 'C:/Users/Ajay/VS Code Ajay/Playwright/screenshots/text'+Date.now()+'SwagLabsOrderPlaced.png'})
        await this.page.waitForTimeout(2000)
    }
}

export default AssertionFinishScreenshot;