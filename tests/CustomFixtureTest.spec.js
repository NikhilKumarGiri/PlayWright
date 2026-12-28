const {expect}=require('@playwright/test');
const{customTest} =require('../utils/fixtures.js');

customTest ('Authenticated test',async ({authenticatedLogIn,createOrder,testDataForOder})=>{
     await authenticatedLogIn.goto("https://rahulshettyacademy.com/client/#/dashboard");
     await authenticatedLogIn.getByRole('button', { name: '  ORDERS' } ).click();
     await authenticatedLogIn.locator("tbody").waitFor();
     await expect(authenticatedLogIn.getByText(createOrder.orderId)).toBeVisible();
     console.log(testDataForOder.productName);

});