const { test: base } = require('@playwright/test');

// Extend the base test and expose a fixture that supplies reusable test data.
exports.testDataFixture = base.extend({
    testDataFixture: async ({}, use) => {
        await use({
            userName: 'rahulshetty@gmail.com',
            passWord: 'Iamking@000',
            productName: 'ZARA COAT 3'
        });
    }
});