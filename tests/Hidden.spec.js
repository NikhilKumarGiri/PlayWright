const {test,expect} = require('@playwright/test');

test('Hidden', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    // await page.goto('https://www.google.com/');
    // await page.goBack();
    // await page.goForward();
   await expect ( page.locator('#displayed-text')).toBeVisible();
   await page.locator('#hide-textbox').click();
   await expect ( page.locator('#displayed-text')).toBeHidden();
   await page.locator('#alertbtn').click();
   // javascript dialog box/pop up by using on 
   page.on('dialog',dialog => dialog.accept());
   // mouse hover
   await page.locator('#mousehover').hover();
   //frame handling
   const framePage = page.frameLocator('#courses-iframe');
   //visible is used to click on the element which is visible on the page because there are multiple elements with the same locator
  await framePage.locator('li a[href*="lifetime-access"]:visible').click();
  const text = await framePage.locator('.text h2').textContent();
  console.log(text.split(' ')[1]);



});

