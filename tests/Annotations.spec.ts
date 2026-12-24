import {test, expect} from "@playwright/test";

//test.skip()
test.skip('skip one', async () => {
    console.log('hello typescript');
})
test('skip two', async () => {
    console.log('hello ts');
})

//test.only()
// test('only one', async () => {
//     console.log('hello playwright');
// })
// test.only('only two', async () => {
//     console.log('hello ts');
// })

//test.fixme()
test.fixme('fixme one', async () => {
    console.log('hello typescript');
})
test('fixme two', async () => {
    console.log('Welcome to ts');
})

//test.fail()
test('fail one', async () => {
    test.fail()
    expect(1).toBe(2)
})

//test.slow()
test('slow one', async ({page}) => {
    test.slow()
    await page.goto('https://testautomationpractice.blogspot.com/')
})