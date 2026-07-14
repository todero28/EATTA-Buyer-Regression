import { test, expect } from '@playwright/test';
import { credentials } from '../pages/variables';
import { InvoicePage } from '../pages/InvoicePage';




test.only('Verify invoice page loads and basic actions work', async ({ page }) => {
    // page = await globalSetup();// Perform global setup to log in and save storage state
    // Initialize page objects
    const invoicePage = new InvoicePage(page);

    // Start from auth URL; with storageState we should be redirected as an authenticated user
    await page.waitForLoadState('networkidle');
    await page.goto(credentials.URL);



    //Verify the Invoice page is visible
    await expect(page.getByText('Invoices')).toBeVisible();
    await page.getByRole('tab', { name: 'Invoices' }).click();


    // Wait for page to load
    await expect(invoicePage.InvoicesHeading).toBeVisible();

    // Verify yeardrop down option
    await page.getByRole('button', { name: 'Open' }).first().click();
    await page.getByRole('option', { name: '2026' }).click();
await page.getByRole('combobox', { name: 'Auction' }).click();
await page.getByRole('option', { name: '/23' }).click();

    // verify search by lot number
    await page.getByText('By Invoice Number').click();
    await page.getByRole('option', { name: 'By Lot Number' }).click();
    await page.getByRole('textbox', { name: 'Search Lot Number' }).click();
    await page.getByRole('textbox', { name: 'Search Lot Number' }).fill('6785026');
    await page.getByText('6785026').check();

    // Verify that  correct exact number of lots 
    await expect(page.getByText(/\d+ Lots in cart/)).toBeVisible({ timeout: 3000 });

    //Verify that the checkout button functions
    await page.getByRole('button', { name: 'Checkout' }).click();

    // Verify that the download and delete eslip buttons function
    const download2Promise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download E-Slip' }).click();
    const download = await download2Promise;
    await page.getByRole('button', { name: 'Delete Eslip' }).click();
    await page.getByRole('button', { name: 'Close' }).click();
});
