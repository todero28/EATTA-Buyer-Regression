import { Page, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  //  URL
  readonly url = 'https://dtbx-backoffice-portal-microfrontend-uat-eatta-client.azurewebsites.net/auth';
  ;

  //  Locators
  readonly usernameInput;
  readonly passwordInput;
  readonly rememberCheckbox;
  readonly loginButton;
  readonly emailRadio;
  readonly continueButton;
  readonly otpInputs;
  readonly submitOtpButton;
  readonly preSaleHeading;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.rememberCheckbox = page.locator('input[type="checkbox"]');
    this.loginButton = page.locator('button:has-text("Login")');



    this.emailRadio = this.page.getByText('Email').first();
    this.continueButton = page.locator('button:has-text("Continue")');

    this.otpInputs = page.locator('input[aria-label^="OTP digit"]');
    this.submitOtpButton = page.getByRole('button', { name: 'Continue' });

    // Use better selector instead of 'pre-sale'
    this.preSaleHeading = page.getByText('Pre-Sale');
  }

  // Actions
  async goto() {
    await this.page.goto(this.url);
  }

  async enterCredentials(username: string, password: string) {



    console.log(
      'Username input count:',
      await this.usernameInput.count()
    );

    //await expect(this.usernameInput).toBeVisible({ timeout: 15000 });

    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.rememberCheckbox.check();
  }

  async clickLogin() {
    await this.loginButton.click();
  }
  async selectEmailOtp() {
    await this.emailRadio.waitFor({ state: 'visible' });
    await this.emailRadio.click();

    //  Verify continue button is able to function
    await this.continueButton.click();
  }




  async enterOtp(otp: string) {
    await expect(this.otpInputs).toHaveCount(6);

    const digits = otp.split('');

    for (let i = 0; i < digits.length; i++) {
      await this.page.fill(
        `input[aria-label^="OTP digit ${i + 1}"]`,
        digits[i]);
    }
  }

  async submitOtp() {
    await this.submitOtpButton.click();
  }

  async verifyLoginSuccess() {
    await expect(this.preSaleHeading).toBeVisible();
  }
}