import {test,expect} from "@playwright/test";

test('special locators',async ({page})=>
{
 await page.goto('https://rahulshettyacademy.com/angularpractice/');
 //getByLabel is used to get the element by label text
 await page.getByLabel("Check me out if you Love IceCreams!").check();
 await page.getByLabel("Employed").check();
 //selectOption is used to select the option from the dropdown and it will return the element which is selected
 await page.getByLabel("Gender").selectOption("Female");
 await page.getByPlaceholder("Password").fill("Learning@830$3mK2");
 await page.getByRole("button",{name: 'Submit'}).click();
 //timeout is used to wait for the element to be visible and it will return boolean value for the step only
 
 await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
 /*by default timeout expect is 5 seconds but we can change the timeout by using timeout option for the step only
 for global  expect: {
   timeout: 5000
 }, in config.js file we can change the timeout for all the steps */

 /* isVisible is used to check the element is visible or not and it will return boolean value
 but toBeVisible is used to check the element is visible or not and using expect we can asssert */

 await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 5000});
 await page.getByRole("link",{name: "Shop"}).click();
//app-card is the tag name which is match with multile elements so we are filtering the element by using filter
//  method and hasText is used to check the text of the element and it will return boolean value 
//then getByRole is used to get the button so we can click
 await page.locator("app-card").filter({hasText: "Blackberry"}).getByRole("button").click();
});

test('timeout test',async ({page})=>
{
  test.setTimeout(10000); //manually we set the time out in test levelit will override the global timeout which is set in config.js file   
  //manually we set the time out,wheather it uses,  it will override the global timeout which is set in config.js file
  const slowtime=expect.config.timeout=10000;
 await page.goto('https://rahulshettyacademy.com/angularpractice/');
 //getByLabel is used to get the element by label text
 await page.getByLabel("Check me out if you Love IceCreams!").check();
 await page.getByLabel("Employed").check();
 await page.getByLabel("Gender").selectOption("Female");
 await page.getByPlaceholder("Password").fill("Learning@830$3mK2");
 await page.getByRole("button",{name: 'Submit'}).click();
 await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
 slowtime(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 5000});
 await page.getByRole("link",{name: "Shop"}).click();
 await page.locator("app-card").filter({hasText: "Blackberry"}).getByRole("button").click();

});

