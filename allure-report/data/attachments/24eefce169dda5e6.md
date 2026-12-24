# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SoftAssertions.spec.ts >> Soft Assertions
- Location: tests\SoftAssertions.spec.ts:3:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByAltText('companybranding')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "soft toBeVisible" getByAltText('companybranding') with timeout 5000ms
  - waiting for getByAltText('companybranding')

```

```yaml
- img "company-branding"
- heading "Login" [level=5]
- paragraph: "Username : Admin"
- paragraph: "Password : admin123"
- text:  Username
- textbox "Username"
- text:  Password
- textbox "Password"
- button "Login"
- paragraph: Forgot your password?
- link:
  - /url: https://www.linkedin.com/company/orangehrm/mycompany/
- link:
  - /url: https://www.facebook.com/OrangeHRM/
- link:
  - /url: https://twitter.com/orangehrm?lang=en
- link:
  - /url: https://www.youtube.com/c/OrangeHRMInc
- paragraph: OrangeHRM OS 5.9
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
- img "orangehrm-logo"
```

```
Error: expect(locator).toBeVisible() failed

Locator: getByAltText('profile picture')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByAltText('profile picture') with timeout 5000ms
  - waiting for getByAltText('profile picture')

```

```yaml
- img "company-branding"
- heading "Login" [level=5]
- paragraph: "Username : Admin"
- paragraph: "Password : admin123"
- text:  Username
- textbox "Username": Admin
- text:  Password
- textbox "Password": admin123
- button "Login"
- paragraph: Forgot your password?
- link:
  - /url: https://www.linkedin.com/company/orangehrm/mycompany/
- link:
  - /url: https://www.facebook.com/OrangeHRM/
- link:
  - /url: https://twitter.com/orangehrm?lang=en
- link:
  - /url: https://www.youtube.com/c/OrangeHRMInc
- paragraph: OrangeHRM OS 5.9
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
- img "orangehrm-logo"
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | 
  3  | test("Soft Assertions", async ({page}) => {
  4  |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  5  |     await expect.soft(page.getByAltText('companybranding')).toBeVisible()
  6  |     await page.getByPlaceholder('Username').fill('Admin')
  7  |     await page.getByPlaceholder('Password').fill('admin123')
  8  |     // await page.getByRole('button',{class:"oxd-button oxd-button--medium oxd-button--main orangehrm-login-button"}).click()
> 9  |     await expect(page.getByAltText('profile picture')).toBeVisible()
     |                                                        ^ Error: expect(locator).toBeVisible() failed
  10 |     await expect(page.getByText('Time at Work')).toBeVisible()
  11 |     await expect(page.getByLabel('Topbar Menu')).toBeVisible()
  12 |     await page.waitForTimeout(5000)
  13 | })
```