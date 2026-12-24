import { Page, Locator} from "@playwright/test";

class ScrollAndAddToCart {
    page : Page
    scrolldown : any
    product1 : Locator
    product2 : Locator
    scrollup : any
    cart : Locator

    constructor (page : Page){
        this.page = page
        this.scrolldown = page.mouse
        this.product1 = page.locator('//button[@id="add-to-cart-sauce-labs-onesie"]')
        this.product2 = page.locator('//button[@id="add-to-cart-test.allthethings()-t-shirt-(red)"]')
        this.scrollup = page.mouse
        this.cart = page.locator('//a[@class="shopping_cart_link"]')
    }
    async ScrollAndAddToCart() {
        await this.scrolldown.wheel(0,200)
        await this.page.waitForTimeout(1000)
        await this.product1.click()
        await this.page.waitForTimeout(1000)
        await this.product2.click()
        await this.page.waitForTimeout(1000)
        await this.scrollup.wheel(0,-200)
        await this.page.waitForTimeout(1000)
        await this.cart.click()
        await this.page.waitForTimeout(2000)
    }
}

export default ScrollAndAddToCart;