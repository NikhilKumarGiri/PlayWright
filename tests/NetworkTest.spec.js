const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('../utils/APIUtils');

// API request payload: these values are used to log in and place a test order.
const loginPayloadData = {
    userEmail: "anshika@gmail.com",
    userPassword: "Iamking@000"
};

const orderPayLoad = {
    orders: [{
        country: "India",
        productOrderedId: "6960eac0c941646b7a8b3e68"
    }]
};

// This fake response replaces the real "customer orders" response.
// An empty data array makes the UI show a no-orders state for testing.
const fakePayLoadOrders = { data: [], message: "No Orders" };

// Shared variable used to pass the API authentication token and order ID
// between beforeAll and the test case.
let response;

// Runs once before all tests in this file.
// 1. Creates a separate API request context.
// 2. Logs in with the API utility.
// 3. Places an order and stores the returned response.
test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayloadData);
    response = await apiUtils.createOrder(orderPayLoad);
});

// API test: verifies the UI behavior when the orders API returns a mocked response.
test('@API Place the order', async ({ page }) => {
    // Add the API authentication token to browser local storage before
    // the application JavaScript executes. This keeps the user logged in.
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    // Open the application and wait for the page to load.
    await page.goto("https://rahulshettyacademy.com/client");

    // Intercept the network call that loads the customer's orders.
    // Normal flow: Browser -> Orders API -> Real response -> Browser UI.
    // Mocked flow: Browser -> Playwright route -> Fake response -> Browser UI.
    await page.route(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            // Fetch the real request so Playwright still performs the network call.
            // In this example, only the browser-visible response is mocked.
            const realResponse = await page.request.fetch(route.request());

            // Convert the JavaScript fake payload into a JSON response body.
            const body = JSON.stringify(fakePayLoadOrders);

            // Fulfill the intercepted request with the fake body while preserving
            // the original response status, headers, and other response details.
            await route.fulfill({
                response: realResponse,
                body
            });
        }
    );

    // Navigate to the My Orders page. This click triggers the intercepted API call.
    await page.locator("button[routerlink*='myorders']").click();

    // Wait until the mocked orders API response is received by the browser.
    await page.waitForResponse(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*"
    );

    // Read and print the UI text so we can confirm what the browser rendered.
    // Because fakePayLoadOrders contains no orders, the page should show
    // a no-orders message or empty-state text.
    console.log(await page.locator(".mt-4").textContent());
    await expect(page.locator(".mt-4")).toHaveText(" You have No Orders to show at this time. Please Visit Back Us ");
    const noOrdersMessage = page.locator(".mt-4");
    await expect(noOrdersMessage).toContainText("You have No Orders");
});