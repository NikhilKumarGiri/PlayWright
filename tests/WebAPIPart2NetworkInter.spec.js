const {test, expect} = require('@playwright/test');
let webcontext;


test.beforeAll(async ({browser}) =>{
    const context=await browser.newContext();
    const page=await context.newPage();
 await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
 await page.locator("#userEmail").fill("anshika@gmail.com");
 await page.locator("#userPassword").fill("Iamking@000");
 await page.locator("[value='Login']").click();
 await page.waitForLoadState('networkidle');
 await context.storageState({path:'state.json'});
 webcontext=await browser.newContext({storageState:'state.json'});

});

test ('login test',async ()=>
{
 const page=await webcontext.newPage();
 await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
 //playwright will not wait whole page to load ,immediatly it will take the action
 //so we are using waitForLoadState('networkidle') to load network call to idel
 //npx playwright test ClientLogin.spec.js(to run particular tc)
// await page.waitForLoadState('networkidle');
 const title=await page.locator(".card-body b").allTextContents();
 console.log(title);   
});