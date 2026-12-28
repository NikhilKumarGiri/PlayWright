const { test, expect } = require('@playwright/test');

test("@API Security Test: Intercept API Call and Mock Response", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');

    await page.getByText('Orders').click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6' }))
    await page.getByRole('button', { name: 'View' }).first().click();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");

});