import {test, expect} from "@playwright/test";

import LoginSwagLab from "./ProjectSwagLab2i";
import ScrollAndAddToCart from "./ProjectSwagLab2ii";
import Remove1CheckoutFillDetails from "./ProjectSwagLab2iii";
import AssertionFinishScreenshot from "./ProjectSwagLab2iv";

test.only('SwagLab2', async ({page}) => {

    const ExecuteLoginSwagLab = new LoginSwagLab(page);
    await ExecuteLoginSwagLab.LoginSwagLab('standard_user', 'secret_sauce')

    const ExecuteScrollAndAddToCart = new ScrollAndAddToCart(page);
    await ExecuteScrollAndAddToCart.ScrollAndAddToCart()

    const ExecuteRemove1CheckoutFillDetails = new Remove1CheckoutFillDetails(page);
    await ExecuteRemove1CheckoutFillDetails.Remove1CheckoutFillDetails('Ajay', 'S', '600099')

    const ExecuteAssertionFinishScreenshot = new AssertionFinishScreenshot(page);
    await ExecuteAssertionFinishScreenshot.AssertionFinishScreenshot()
})