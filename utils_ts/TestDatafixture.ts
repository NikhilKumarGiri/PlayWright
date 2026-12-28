import { test as base } from '@playwright/test';
// Define the type for test data
interface TestDataFixture {
    userName: string;
    passWord: string;
    productName: string;
};

// Extend the base test with a custom fixture
export const testDataFixture = base.extend<{ testDataFixture: TestDataFixture; }>({

    testDataFixture: async ({ }, use) => {
        await use({
            userName: 'rahulshetty@gmail.com',
            passWord: 'Iamking@000',
            productName: 'ZARA COAT 3'
        });
    }
});