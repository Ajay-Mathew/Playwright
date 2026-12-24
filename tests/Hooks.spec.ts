import { test, expect, Locator } from "@playwright/test";

let page : any;
test.beforeEach('Hooks', async ({browser}) => {
    page = await browser.newPage()
    await page.goto('https://www.demoblaze.com/index.html')
    await page.click('#login2')
    await page.fill('#loginusername', "gajendrans")
    await page.fill('#loginpassword', "11112000")
    await page.locator('//button [text()="Log in"]').click()
})


test.afterEach('hooks after test', async () => {
    await page.click('#logout2')
})

test.beforeAll('hooks beforeall test', async () => {
    console.log("Task started")
})

test.afterAll('hooks afterall test', async () => {
    console.log("Task completed")
})

test('module one', async () => {
    const product : Locator = await page.locator('.card')
    await expect(product).toHaveCount(9)
})

test("module two", async () => {
    await page.click('//a[text()="Samsung galaxy s6"]')
    await page.click('//a[text()="Add to cart"]')
    page.on("dialog", async dialog =>{
        await dialog.accept()
    })
})