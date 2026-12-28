const base =require('@playwright/test');
const {request} = require('@playwright/test');

const loginPayLoad = { userEmail: 'rahulshettyw@gmail.com', userPassword: 'Learning@830$3mK3' };
const orderPayLoad = {
  orders: [{ country: 'India', productOrderedId: '6960eac0c941646b7a8b3e68' }]};

//now anybody can access the customTest and use the authenticatedPage fixture
//extending the test so we added test.extend
//export so other files can use this customTest and use the authenticatedPage fixture
exports.customTest=base.test.extend(
   {
        authenticatedLogIn : async({browser}, use)=>
    {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("#userEmail").fill("rahulshettyw@gmail.com");
        await page.locator("#userPassword").fill("Learning@830$3mK3");
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');
        //using this use keyword we are passing the page in to the fixture so we can use the authenticatedPage (fixture) in the test cases and we can use the page in the test cases)
        await use(page);
        //anything after use will be executed after the test case is completed, 
        // so we can use this to close the page after the test case is completed
        //tear down code, so we can close the page after the test case is completed
        //db close, file close,data cleanup
        await context.close();
        
    },
        createOrder : async({}, use)=>
        {
             //Login API
        const apiContext = await request.newContext();
        const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:loginPayLoad
        })//200,201,
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);
    
        //Create Order API
        const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data : orderPayLoad,
            headers:{
                        'Authorization' :token,
                        'Content-Type'  : 'application/json'
                    },
        })
        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);
        const orderId = orderResponseJson.orders[0];
 
        await use({token,orderId});
 
 
 
    },
    //we can pass data to the test cases using this fixture, 
    // so we can use this fixture to pass data to the 
    // test cases by just using testDataForOder.productName and testDataForOder.country 
    // in the test cases
    testDataForOder :
    {
        productName : 'adidas original',
        country : 'India'
    }
}
    
)