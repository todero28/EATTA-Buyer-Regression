import { Page,expect } from '@playwright/test';

export class presalepage {
  readonly page! : Page;

  // ✅ URL
  readonly url = 'https://dtbx-backoffice-portal-microfrontend-uat-eatta-client.azurewebsites.net/auth';

  // ✅ Locators
  readonly preSaleHeading;
  readonly yearDropdown;
  readonly auctionDropdown;
  readonly filterDropdown;
  readonly searchInput;
  readonly brokerDropdown;
  readonly downloadButton;
  readonly saleTitle;
  readonly lotCount;
  readonly salestable;
  readonly salesMenu;
  readonly invoicesMenu;
  readonly deliveryOrdersMenu;
  readonly supportMenu;
  readonly logoutButton;
  readonly changePasswordButton;
  readonly downloadFileButton;
  readonly SearchfilterDropdown;
  readonly brokerOption;
  readonly searchfiltersection;
  /// ✅ Constructor ensures `page` is assigned
  constructor(page: Page) {

    this.preSaleHeading = page.getByRole('heading', { name: 'Pre-Sale' });
    this.yearDropdown = page.locator('#disbursement-type-selector');
    this.auctionDropdown = page.locator('input#auction-schedule-selector');
    this.filterDropdown = page.getByText('By Lot Number');
    this.brokerOption = page.locator('[role="option"]', {
    hasText: /abbl brokers/i
    });
    this.searchInput = page.locator('input[placeholder="Search Lot Number"]');
    this.SearchfilterDropdown = page.locator('div:has-text("Select Search Filter")');
    this.brokerDropdown = page.locator('input#broker-type-selector');
    this.searchfiltersection = page.locator('div:has-text("Select Search Filter")');
    this.downloadButton = page.getByRole('button', { name: 'Download File' });
    this.saleTitle = page.getByText('Main sale of');
    this.lotCount = page.getByText(/Showing \d+ Lots/);
    this.salestable = page.locator('table[aria-label="pre auction table"]');
    this.salesMenu = page.locator('text=Sales');
    this.invoicesMenu = page.locator('text=Invoices');
    this.deliveryOrdersMenu = page.locator('text=Delivery Orders');
    this.supportMenu = page.locator('text=Support');
    this.logoutButton = page.locator('text=Log Out');
    this.changePasswordButton = page.locator('text=Change Password');
    this.downloadFileButton = page.locator('text=Download File');
    
  }
  
    
  }

