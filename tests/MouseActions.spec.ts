/*
Interview Questions
* What are all the mouse actions in Playwright?
we use .hover and .dragto to perform mouse actions

*/

import {test, expect, Locator} from "@playwright/test";

test('Mouse Actions', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.getByText('Point Me').hover()
    const draglocation : Locator = page.locator('div#draggable')
    const droplocation : Locator = page.locator('div#droppable')
    await draglocation.dragTo(droplocation)
    await page.waitForTimeout(2000)
})