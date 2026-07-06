
import { Page, Locator } from '@playwright/test';

export class Supportpage {
  readonly page: Page;

  // URL
  readonly url =
    'https://dtbx-backoffice-portal-microfrontend-uat-eatta-client.azurewebsites.net/customer-support';

  // Locators
  readonly supportbutton;
  readonly supportform;
  readonly typeDropdown;
  readonly buyerOption;
  readonly organizationcodeInput;
  readonly emailInput;
  readonly phoneInput;
  readonly descriptionInput;
  readonly fileinput;
  readonly uploadbutton;
  readonly submitButton;

  constructor(page: Page) {
    this.page = page;

    // Support tab
    this.supportbutton = page.getByRole('tab', { name: 'Support' });

    // Form heading
    this.supportform = page.getByRole('heading', {
      name: /send us a message/i,
    });

    // Type dropdown
    this.typeDropdown = page.getByRole('combobox', {
      name: /select type/i,
    });

    this.buyerOption = page.getByRole('option', {
      name: 'Buyer',
    });

    // Form fields
    this.organizationcodeInput = page.locator(
      'input[name="organizationCode"]'
    );

    this.emailInput = page.getByRole('textbox', {
      name: 'Email',
    });

    this.phoneInput = page.locator(
      'input[name="phoneNumber"]'
    );

    this.descriptionInput = page.getByRole('textbox', {
      name: /enter description/i,
    });

    // Upload
    this.fileinput = page.locator('input[type="file"]');

    this.uploadbutton = page.getByLabel('Drop files here');

    // Submit
    this.submitButton = page.getByRole('button', {
      name: 'Submit',
    });
  }
}

