import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

import { credentials } from '../pages/variables';





test.describe('it completes the login flow', () => {
  test('✅ Buyer User logs in successfully with valid OTP', async ({ page }) => {

    const loginPage = new LoginPage(page);



    await loginPage.goto();

    await loginPage.enterCredentials(credentials.BUYERNAME, credentials.B_PASSWORD);

    await loginPage.clickLogin();

    await loginPage.selectEmailOtp();

    await loginPage.enterOtp(credentials.OTP);

    await loginPage.submitOtp();

    await loginPage.verifyLoginSuccess();

    // Verify pre-sale page is visible
    await expect(page.getByText('Pre-Sale')).toBeVisible();


  });




});