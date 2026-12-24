import { Page, Locator} from "@playwright/test";

class locators {
page: Page;
signin : Locator;
username : Locator;
password : Locator;
login : Locator;
constructor(page: Page) {
this.page = page;
this.signin = page.locator('#login2')
this.username = page.locator('#loginusername')
this.password = page.locator('#loginpassword')
this.login = page.locator('//button [text()="Log in"]')
}
async loginpage (u : string, p : string) {
await this.page.goto('https://www.demoblaze.com/index.html')
await this.signin.click()
await this.username.fill(u)
await this.password.fill(p)
await this.login.click()
}
}
export default locators;