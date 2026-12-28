const {test, expect ,request } = require('@playwright/test');
const {APIUtils} = require('../utils/APIUtils');

const loginPayloadData={userEmail:"anshika@gmail.com",userPassword:"Iamking@000"};
const orderPayLoad={orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let orderId;
let response;
        
//beforeAll is used to run the code before all the test cases are executed
test.beforeAll(async () =>{
    //creating api context to make api calls
    //request.newContext() is used to create a new api context
    //login api call to get the token
    const apiContext =await request.newContext();
    const apiUtils=new APIUtils(apiContext,loginPayloadData);
    response =await apiUtils.createOrder(orderPayLoad);
    // const loginResponse =await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
    //     data:loginPayloadData
    // });
    // expect(loginResponse.ok()).toBeTruthy();
    // const loginResponseJson =await loginResponse.json();  
    // const token=loginResponseJson.token;  
    // console.log(token);

    // //create order api call to create order and get the order id
    // const orderResponse=await apiContext.post('https://rahulshettyacademy.com/api/ecom/user/add-to-cart',{
    //     data:orderPayLoad,
    //     headers:{
    //         'Authorization':token,
    //         'Content-type':'application/json'
    //     }
    // })
    // //order response stored in orderResponseJson variable
    // const orderResponseJson=await orderResponse.json();
    // orderId=orderResponseJson.order[0];

 
    
});

//beforeEach is used to run the code before each test cases are executed
test.beforeEach(() =>{

});

//create order is success
test('@API Place the order', async ({page})=>
{ 
    await page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, response.token );
await page.goto("https://rahulshettyacademy.com/client");
 await page.locator("button[routerlink*='myorders']").click();
 await page.locator("tbody").waitFor();
const rows = await page.locator("tbody tr");
 
 
for(let i =0; i<await rows.count(); ++i)
{
   const rowOrderId =await rows.nth(i).locator("th").textContent();
   if (response.orderId.includes(rowOrderId))
   {
       await rows.nth(i).locator("button").first().click();
       break;
   }
}
const orderIdDetails =await page.locator(".col-text").textContent();
//await page.pause();
expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
 
});
 
//Verify if order created is showing in history page
// Precondition - create order -


// test ('login test',async ({page})=>
// {
//  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
//  await page.locator("#userEmail").fill("anshika@gmail.com");
//  await page.locator("#userPassword").fill("Iamking@000");
//  await page.locator("[value='Login']").click();
//  //playwright will not wait whole page to load ,immediatly it will take the action
//  //so we are using waitForLoadState('networkidle') to load network call to idel
//  //npx playwright test ClientLogin.spec.js(to run particular tc)
//  await page.waitForLoadState('networkidle');
//  const title=await page.locator(".card-body b").allTextContents();
//  console.log(title);   
// });