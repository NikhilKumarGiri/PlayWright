const {test,expect} = require('@playwright/test');


test('@API browser context test',async ({browser})=>
{
    const context=await browser.newContext();
    const page=await context.newPage();
    const username=await page.locator("[name='username']");
    const password=await page.locator('#password');
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());
    //assigned in to const
    //await page.locator("[name='username']").fill("rahulshetty");
    //await page.locator('#password').fill("learning");
    username.fill("rahulshettyacademy");
    password.fill("Learning@830$3mK2");
    await page.locator('#signInBtn').click();
    //id =#id ,class= .class(css)
    //password.fill("");
    //console.log(await page.locator("[style*='block']").textContent());
    //await test.expect(page.locator("[style*='block']")).toContainText('Incorrect');
    //password.fill("");
    // username.fill("rahulshettyacademy");
    // password.fill("");
    // password.fill("Learning@830$3mK2");
    // const firstname=await page.locator(".card-body a").nth(1).textContent();
    // console.log(firstname);
    // const alltitles=await page.locator(".card-body a").allTextContents();
    // console.log(alltitles);
    
}
);

test('@Web page test',async ({page})=>
{
    await page .goto('https://www.google.com')
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
}
);

test('@Web registration', async({page})=>
{
 await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
 await page.locator(".login-wrapper-footer-text a").click();
 await page.locator("#firstName").fill("agsb");
 await page.locator("#lastName").fill("jaks");
 await page.locator("[type='email']").fill("hagsjrag@gmail.com");
 const phoneno=await page.locator("[type='text']");
 phoneno.fill("2587963258");
 await page.locator("[value='Male']").click();
 const password="Nikhil321";
 await page.locator("#userPassword").fill(password);
 await page.locator("#confirmPassword").fill(password);
 await page.locator("[formcontrolname='required']").click();

}
);