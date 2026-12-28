// const { expect } = require('@playwright/test');
// const { testDataFixture } = require('../utils/TestDatafixture.js');
// const { POManager } = require('../pageObjects/POManager');
import {test,expect,Page} from '@playwright/test';
import{POManager} from '../pageObjects_ts/POManager.ts';
import {testDataFixture} from '../utils_ts/TestDatafixture.ts';

testDataFixture('login test', async ({ page, testDataFixture: data }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const dashboardPage = poManager.getDashboardPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.userName, data.passWord);
    const title = await dashboardPage.productText.allTextContents();
    await expect(title).toContain(data.productName);
    await dashboardPage.searchProductAddToCart(data.productName);
    await dashboardPage.goToCart();
    await dashboardPage.checkoutProduct();
}
)
