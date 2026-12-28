const { test, expect } = require('@playwright/test');
const{POManager}=require('../pageObjects/POManager.js');
//json-->string-->object
const productTestData = JSON.parse(JSON.stringify(require('../utils/ProductTestData.json')));

//test will run in parallel mode because we have used test.describe.configure({mode:'parallel'})
//  and it will run the test cases in parallel mode and it will
//  run the test cases in different browser context so that the test
// cases will not interfere with each other
test.describe.configure({mode:'serial'}); 
//it will run the test cases in serial mode and 
// it will run the test cases in the same browser context and if 1 test fail other will skip

//test.describe.configure({mode:'parallel'});

test('@Web registration', async ({ page }) => {
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.locator(".login-wrapper-footer-text a").click();
   await page.locator("#firstName").fill("agsb");
   await page.locator("#lastName").fill("jaks");
   await page.locator("[type='email']").fill("hagsjrag@gmail.com");
   const phoneno = await page.locator("[type='text']");
   await phoneno.fill("2587963258");
   await page.locator("[value='Male']").click();
   const password = "Nikhil321";
   await page.locator("#userPassword").fill(password);
   await page.locator("#confirmPassword").fill(password);
   await page.locator("[formcontrolname='required']").click();

}
)
//       ==================
for(const data of productTestData){
   //we have make the test case dynamic so that we can run the same test case for multiple data sets 
test(`login test ${data.userName}`, async ({ page }) => {
   const poManager = new POManager(page);
   const loginPage = poManager.getLoginPage();
   const dashboardPage = poManager.getDashboardPage();
   await loginPage.goTo();
   //it will used for single data but now we using for loop to run the 
   // same test for multiple data so we are using data from the for loop
   //await loginPage.validLogin(productTestData.userName, productTestData.passWord);
   await loginPage.validLogin(data.userName, data.passWord);
   await dashboardPage.searchProductAddToCart(data.productName);
   await dashboardPage.goToCart();
   await dashboardPage.checkoutProduct();
   const title = await dashboardPage.productText.allTextContents();
   console.log(title);
});
}
test('UI control', async ({ page }) => {
   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   await page.locator("[name='username']").fill("rahulshetty");
   await page.locator("#password").fill("learning");
   await page.locator(".customradio").nth(1).click();
   await page.locator("#okayBtn").click();
   const dropdown = page.locator("select.form-control");
   //selectOption("value");
   await dropdown.selectOption("consult");
   //it will pause and show the inspector and the step which its executing
   // await page.pause();
   const documentlink = page.locator("[href*='documents-request']");
   console.log(await page.locator(".radiotextsty").last().isChecked());
   await expect(page.locator(".radiotextsty").last()).toBeChecked();
   await page.locator("#terms").click();
   await page.locator("#terms").uncheck();
   //verify the checkbox is unchecked
   const termsChecked = await page.locator("#terms").isChecked();
   await expect(termsChecked).toBeFalsy();

   //a link is blinking or not
   await expect(documentlink).toHaveAttribute("class", "blinkingText");


});

test('Child window handling', async ({ browser }) => {
   //browser is used to create new context and new page to give the new page to the child window
   //we are creating new context because the child window is a new page and it will not be able to access the parent page
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   const documentlink = page.locator("[href*='documents-request']");
   //we have to click on the link and wait for the new page to open and then we can do the action on the new page
   //we are using Promise.all because we have to wait for the new page to open and then we can do the action on the new page(to perform action parallelly)
   //we are using waitForEvent because we have to wait for the new page(new window) to open and then we can do the action on the new page
   //Promise.all return array so if multiple page is open then we can use array to access the page and perform action on the page
   const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      documentlink.click(),
   ]);
   const text = await newPage.locator(".im-para.red").textContent();
   console.log(text);
   //Please email us at mentor@rahulshettyacademy.com with below template to receive response 
   //need the mail id from the test and split the text and get the mail id
   //[0] is used to get the first part of the split text(right side) and [1] is used to get the second part of the split text
   const mailId = text.split("@");
   const domain = mailId[1].split(" ")[0];
   console.log(domain);
   //parent page
   await page.locator("#username").fill(domain);
   const value = await page.locator("#username").innerText();
   // .innerText is used to get the text of the element and also the text which is hidden (after dom loaded)
   console.log(value);

});

test('dynamic product select', async ({ page }) => {
   const productName = "iphone 13 pro";
   const products = page.locator(".card-body");
   const email = "anshika@gmail.com";

   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Iamking@000");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   const title = await page.locator(".card-body b").allTextContents();
   //await page.pause();
   console.log(title);
   const productCount = await products.count();
   for (let i = 0; i < productCount; i++) {
      //nth(i) is used becuase it gives the index of the product and we can use that index to get the product name 
      if (await products.nth(i).locator("b").textContent() === productName) {
         await products.nth(i).locator("text= Add To Cart").click();
         break;
      }
   }
   //isVisible is used to check the element is visible or not and it will return boolean value
   //but it will not wait for the element to be visible so we are using expect to wait for the element to be visible
   //h3: has-text('iphone 13 pro') is h3 is tag name and has-text is used to check the text of the element and it will return boolean value
   //waitFor is used to wait for the element to be visible and it will return boolean value
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h5:has-text('iphone 13 pro')").isVisible();
   expect(bool).toBeTruthy();
   //await page.pause();
   await page.locator("[routerlink*='cart']").click();
   await page.locator('button:text-is("Checkout")').click();
   //pressSequentially is used to press the keys sequentially and it will return the element which is selected after pressing the keys
   await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });;
   //await page.locator(".ta-results button").first().waitFor({ state: "visible" });
   const dropdown = await page.locator("[class*='ta-results' ]");
   await dropdown.waitFor();
   const dropdownCount = await dropdown.locator("button").count();
   for (let i = 0; i < dropdownCount; i++) {
      const countryName = await dropdown.locator("button").nth(i).textContent();
      if (countryName == " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }
   //await page.pause();
   await expect(page.locator(".user__name>label")).toHaveText(email);
   await page.locator("input[class='input txt']").nth(0).fill("876");
   await page.locator("input[class='input txt']").nth(1).fill("anshika");

   await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toContainText("Thankyou for the order.");
   const orderPlaced = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderPlaced);
   const orderId = orderPlaced.split("|")[1].trim();
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const orderIds = page.locator("tbody tr");
   for (let i = 0; i < await orderIds.count(); i++) {
      const roworderid = await orderIds.nth(i).locator("th").textContent();
      if (orderId.includes(roworderid)) {
         await orderIds.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
});