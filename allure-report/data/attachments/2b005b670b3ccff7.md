# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ProjectSwagLab.spec.ts >> Project Swag Lab
- Location: tests\ProjectSwagLab.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e10]: Swag Labs
        - button "Cart, 1 items" [ref=e13]:
          - generic [ref=e14]: "1"
      - generic [ref=e15]: "Checkout: Overview"
    - main [ref=e17]:
      - generic [ref=e18]:
        - generic [ref=e19]:
          - generic [ref=e20]: QTY
          - generic [ref=e21]: Description
          - generic [ref=e22]:
            - generic [ref=e23]: "1"
            - generic [ref=e24]:
              - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e25] [cursor=pointer]:
                - generic [ref=e26]: Test.allTheThings() T-Shirt (Red)
              - generic [ref=e27]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
              - generic [ref=e28]: $15.99
        - generic [ref=e30]:
          - generic [ref=e31]: "Payment Information:"
          - generic [ref=e32]: "SauceCard #31337"
          - generic [ref=e33]: "Shipping Information:"
          - generic [ref=e34]: Free Pony Express Delivery!
          - generic [ref=e35]: Price Total
          - generic [ref=e36]: "Item total: $15.99"
          - generic [ref=e37]: "Tax: $1.28"
          - generic [ref=e38]: "Total: $17.27"
          - generic [ref=e39]:
            - button "Cancel" [ref=e40] [cursor=pointer]
            - button "Finish" [ref=e41] [cursor=pointer]
  - contentinfo [ref=e42]:
    - list [ref=e43]:
      - listitem [ref=e44]:
        - link "X" [ref=e45] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e46]:
        - link "Facebook" [ref=e47] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e48]:
        - link "LinkedIn" [ref=e49] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e50]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import {test, expect, Locator} from "@playwright/test";
  2  | 
  3  | test('Project Swag Lab', async ({page}) => {
  4  |     await page.goto('https://www.saucedemo.com/')
  5  | 
  6  |     await page.getByPlaceholder('Username').fill('standard_user')
  7  |     await page.getByPlaceholder('Password').fill('secret_sauce')
  8  |     await page.waitForTimeout(2000)
  9  |     await page.locator('#login-button').click()
  10 |     await page.waitForTimeout(1000)
  11 |     await page.mouse.wheel(0,200)
  12 |     await page.waitForTimeout(2000)
  13 |     await page.locator('//button[@id="add-to-cart-sauce-labs-onesie"]').click()
  14 |     await page.waitForTimeout(2000)
  15 |     await page.locator('//button[@id="add-to-cart-test.allthethings()-t-shirt-(red)"]').click()
  16 |     await page.waitForTimeout(2000)
  17 |     await page.mouse.wheel(0,-200)
  18 |     await page.waitForTimeout(2000)
  19 |     await page.locator('//a[@class="shopping_cart_link"]').click()
  20 |     await page.waitForTimeout(2000)
  21 |     await page.locator('//button[@id="remove-sauce-labs-onesie"]').click()
  22 |     await page.waitForTimeout(2000)
  23 |     await page.locator('//button[@id="checkout"]').click()
  24 |     await page.waitForTimeout(2000)
  25 |     await page.locator('#first-name').fill('Ajay')
  26 |     await page.keyboard.press('Tab')
  27 |     await page.keyboard.insertText('S')
  28 |     await page.keyboard.press('Tab')
  29 |     await page.keyboard.insertText('600099')
  30 |     await page.waitForTimeout(3000)
  31 |     await page.locator('#continue').click()
  32 |     const Total: Locator = page.locator('//div[@class="summary_total_label"]')
  33 |     await expect(Total).toContainText ('17.27')
> 34 |     await page.waitForTimeout(2000)
     |                ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
  35 |     await page.locator('#finish').click()
  36 |     await page.waitForTimeout(2000)
  37 |     await page.screenshot({path : 'C:/Users/Ajay/VS Code Ajay/Playwright/screenshots/text'+Date.now()+'SwagLabsOrderPlaced.png'})
  38 |     await page.waitForTimeout(2000)
  39 | })
```