const {test,expect} = require('@playwright/test');



test('Screenshot',async({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
   await expect ( page.locator('#displayed-text')).toBeVisible();
   //screenshot of the element
   await page.locator('#hide-textbox').screenshot({path: 'screenshot1.png'});
   await page.locator('#hide-textbox').click();
   await expect ( page.locator('#displayed-text')).toBeHidden();
   await page.locator('#alertbtn').click();
   //full page screenshot
    await page.screenshot({path: 'screenshot.png'});

});

test('Visual Testing',async({page})=>{
    await page.goto('https://www.google.com');
    await expect(page.screenshot()).toMatchSnapshot('google.png');
})