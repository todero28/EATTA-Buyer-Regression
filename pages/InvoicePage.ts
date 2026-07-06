import { Page, expect } from '@playwright/test';

export class InvoicePage {
    readonly page!: Page;

    // ✅ URL
    readonly url = 'https://dtbx-backoffice-portal-microfrontend-uat-eatta-client.azurewebsites.net/invoices?tab=0';


    // ✅ Locators
    readonly InvoicesHeading;
    readonly Invoicesbutton;
    readonly yearDropdown;
    readonly auctionDropdown;
    readonly filterDropdown;
    readonly saleTitle;
    readonly invoicesMenu;
    readonly bulkpaymentButton;
    readonly checkoutButton;
    readonly logoutButton;
    readonly logoutDropdown;
    readonly checkbox;
    readonly footerstate;
    readonly receivedInvoicesTab;
    readonly paidInvoicesTab;
    readonly eSlipsTab;
    readonly bulkPaymentsTab;

    //✅ Constructor ensures `page` is assigned
    constructor(page: Page) {
        this.Invoicesbutton = page.getByRole('tab', { name: 'Invoices' });
        this.InvoicesHeading = page.getByText('Invoices').first();
        this.saleTitle = page.locator('//div[contains(@class, "some-class")]//p');
        this.yearDropdown = page.getByRole('button', { name: 'Open' });
        this.auctionDropdown = page.getByRole('button', { name: 'Open' });
        this.filterDropdown = page.locator('.MuiAutocomplete-root.MuiAutocomplete-hasPopupIcon.mui-t7jsne > .MuiFormControl-root > .MuiInputBase-root > .MuiAutocomplete-endAdornment');
        this.invoicesMenu = page.getByText('Sales', { exact: true });
        this.invoicesMenu = page.getByText('Invoices', { exact: true });
        this.checkoutButton = page.getByText('0 Lots in cart');
        this.bulkpaymentButton = page.getByText('Support');
        this.logoutButton = page.locator('li', { hasText: 'Logout' });
        this.logoutDropdown = page.getByTestId('KeyboardArrowDownIcon');
        this.checkbox = page.getByRole('checkbox');
        this.footerstate = page.getByText('No more lots');
        this.receivedInvoicesTab = page.getByRole('tab', { name: 'Received Invoices' });
        this.paidInvoicesTab = page.getByRole('tab', { name: 'Paid Invoices' });
        this.eSlipsTab = page.getByRole('tab', { name: 'E-Slips' });
        this.bulkPaymentsTab = page.getByRole('tab', { name: 'Bulk Payments' });
    }
}
