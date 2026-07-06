import { chromium, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { credentials } from './pages/variables';

// This runs once before all tests. It logs in and saves the auth state so
// workers reuse the signed-in session instead of each repeating the login flow.

export default async function globalSetup() {

    const browser = await chromium.launch({
        executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        slowMo: 700
    });

    const context = await browser.newContext();
    const page = await context.newPage();

    const loginPage = new LoginPage(page);

    // Go to auth page and perform login once
    await loginPage.goto();
    await loginPage.enterCredentials(credentials.BUYERNAME, credentials.B_PASSWORD);
    await loginPage.clickLogin();
    await loginPage.selectEmailOtp();
    await loginPage.enterOtp(credentials.OTP);
    await loginPage.submitOtp();

    // Verify we are in the post-login area
    await loginPage.verifyLoginSuccess();

    // Save storage state for reuse by all workers/projects
    await context.storageState({ path: 'storageState.json' });

    await browser.close();

    console.log('Global setup completed: Logged in and saved storage state.');

    // return page; // Return the page instance for further use if needed

}
