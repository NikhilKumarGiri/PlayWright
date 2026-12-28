// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * 
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = {
  testDir: './tests',
  retries: 1,
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  reporter: 'html',
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        headless: true,
        screenshot: 'on',
        trace: 'on',
        actionTimeout: 10 * 1000,
        navigationTimeout: 30 * 1000,
        //viewport: { width: 1280, height: 720 },
       // ...devices['iPhone 13 Pro'],

      }
    },
    // {
    //   name: 'firefox',
    //   use: {
    //     browserName: 'firefox',
    //     headless: false,
    //     screenshot: 'on',
    //     trace: 'on',
    //     actionTimeout: 10 * 1000,
    //     navigationTimeout: 30 * 1000,
    //   }
    // },
    // {
    //   name: 'webkit',
    //   use: {
    //     browserName: 'webkit',
    //     headless: false,
    //     screenshot: 'on',
    //     trace: 'on',
    //     actionTimeout: 10 * 1000,
    //     navigationTimeout: 30 * 1000,
    //    // ...devices['iPhone 13 Pro'],
    //   }
    //}
  ]


};
module.exports = config

