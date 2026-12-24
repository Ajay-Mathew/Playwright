import { Page, Locator} from "@playwright/test";

class LoginSwagLab {
    page : Page
    username : Locator
    password : Locator
    login : Locator

    constructor (page : Page){
        this.page = page
        this.username = page.getByPlaceholder('Username')
        this.password = page.getByPlaceholder('Password')
        this.login = page.locator('#login-button')
    }
    async LoginSwagLab(username : string, password : string) {
        await this.page.goto('https://www.saucedemo.com/')
        await this.page.waitForTimeout(1000)
        await this.username.fill(username)
        await this.page.waitForTimeout(1000)
        await this.password.fill(password)
        await this.page.waitForTimeout(1000)
        await this.login.click()
        await this.page.waitForTimeout(2000)
    }
}

export default LoginSwagLab;