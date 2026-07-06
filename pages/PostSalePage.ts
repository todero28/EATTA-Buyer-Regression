import { Page, expect } from '@playwright/test';

export class PostSalePage {
  readonly page!: Page;

  // ✅ URL
  readonly url = 'https://dtbx-backoffice-portal-microfrontend-uat-eatta-client.azurewebsites.net/post-auction';


  // ✅ Locators
  readonly postsaleHeading;
  readonly producerDropdown;
  readonly yearDropdown;
  readonly auctionDropdown;
  readonly searchfilter;
  readonly BrokerDropdown;
  readonly statusmenu;
  readonly saleTitle;
  readonly lotCount;
  readonly salesTable;
  readonly salesMenu;
  readonly invoicesMenu;
  readonly deliveryOrdersMenu;
  readonly supportMenu;
  readonly logoutButton;
  readonly changePasswordButton;
  readonly downloadFileButton;
  readonly mainbutton;

  //✅ Constructor ensures `page` is assigned
  constructor(page: Page) {
    this.mainbutton = page.getByRole('tab', { name: 'Main' });
    this.postsaleHeading = page.getByText('Post-Sale');
    this.saleTitle = page.getByText(/Main sale of/);
    this.lotCount = page.getByText(/Showing \d+ Lots/);
    this.yearDropdown = page.getByRole('option', { name: 'open' });
    this.auctionDropdown = page.getByRole('button', { name: 'Open' });
    this.searchfilter = page.getByRole('textbox', { name: 'Search Lot Number' });
    this.producerDropdown = page.getByRole('combobox', { name: 'Search and select producer' });
    this.BrokerDropdown = page.getByRole('combobox', { name: 'Select Broker..' });
    this.statusmenu = page.getByText('Select Status').locator('..');
    this.downloadFileButton = page.locator('#composition-button')
    this.salesMenu = page.getByText('Sales', { exact: true });
    this.invoicesMenu = page.getByText('Invoices', { exact: true });
    this.deliveryOrdersMenu = page.getByText('Delivery Orders');
    this.supportMenu = page.getByText('Support');
    this.logoutButton = page.getByRole('button', { name: 'Log Out' });
    this.changePasswordButton = page.getByRole('button', { name: 'Change Password' });
    this.salesTable = page.locator('table');

  }
}

