import { Page, Locator} from "@playwright/test";

class Remove1CheckoutFillDetails {
    page : Page
    removeproduct1 : Locator
    checkout : Locator
    Fill1 : Locator
    Tab1 : any
    Fill2 : any
    Tab2 : any
    Fill3 : any
    Continue : Locator

    constructor (page : Page){
        this.page = page
        this.removeproduct1 = page.locator('//button[@id="remove-sauce-labs-onesie"]')
        this.checkout = page.locator('//button[@id="checkout"]')
        this.Fill1 = page.locator('#first-name')
        this.Tab1 = page.keyboard
        this.Fill2 = page.keyboard
        this.Tab2 = page.keyboard
        this.Fill3 = page.keyboard
        this.Continue = page.locator('#continue')
    }
    async Remove1CheckoutFillDetails(FirstName : string, LastName : string, Pincode : string) {
        await this.removeproduct1.click()
        await this.page.waitForTimeout(1000)
        await this.checkout.click()
        await this.page.waitForTimeout(1000)
        await this.Fill1.fill(FirstName)
        await this.Tab1.press('Tab')
        await this.Fill2.insertText(LastName)
        await this.Tab2.press('Tab')
        await this.Fill3.insertText(Pincode)
        await this.page.waitForTimeout(1000)
        await this.Continue.click()
        await this.page.waitForTimeout(2000)
    }
}

export default Remove1CheckoutFillDetails;