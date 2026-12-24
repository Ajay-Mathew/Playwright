import {test, expect, Locator} from "@playwright/test";

test('Web  Table', async ({page}) => {
    await page. goto('https://testautomationpractice.blogspot.com/')
    const table : Locator = page.locator('#productTable')

    //Column
    const column : Locator = table.locator('thead tr th')
    expect (await column.count()).toBe(4)
    console.log(await column.count());

    //Rows
    const rows : Locator = table.locator('tbody tr')
    expect (await rows.count()).toBe(5)
    console.log(await rows.count());

    //Filter & Check
    const uniqrow1 : Locator = rows.filter({
        has : page.locator('td'),
        hasText : 'Smartwatch'
    })
    await uniqrow1.locator('input').check()
    await page.waitForTimeout(3000)
})