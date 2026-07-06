import { test, expect } from '@playwright/test';
import { presalepage } from "../pages/pre-salepage";
import { credentials } from "../pages/variables";



test('verify page contains the Pre-Sale text', async ({ page }) => {

  const preSalePage = new presalepage(page);

  // Start from auth URL; with storageState we should be redirected as an authenticated user
  await page.waitForLoadState('networkidle');
  await page.goto(credentials.URL);

  //  Assertion
  await page.getByRole('tab', { name: 'Pre-Sale' }).click();
  await expect(page.getByRole('heading', { name: 'Pre-Sale' })).toBeVisible();


  //  Verify Filters are visible
  await expect(preSalePage.yearDropdown).toBeVisible();
  await expect(preSalePage.auctionDropdown).toBeVisible();
  await expect(preSalePage.searchInput).toBeVisible();
  await expect(preSalePage.brokerDropdown).toBeVisible();

  //  Verify sale information
  await expect(preSalePage.saleTitle).toBeVisible();
  await expect(preSalePage.lotCount).toBeVisible();


  // Apply filter (example)
  await preSalePage.yearDropdown.click();

  //  wait for dropdown options to appear
  await expect(
    page.getByRole('option', { name: '2026' })
  ).toBeVisible();

  await page.getByRole('option', { name: '2026' }).click();

  await preSalePage.auctionDropdown.click();
  await page.getByRole('option', { name: '2026/25' }).click();


  // // Verify searchfilter visible
  // await preSalePage.SearchfilterDropdown.click();
  // await await page.waitForSelector('[role="listbox"]');
  // await page.getByRole('option', { name: 'By Producer' }).click();

  //  Search for a lot
  await preSalePage.searchInput.fill('66707');

  // Verify broker dropdown visible
  await preSalePage.brokerDropdown.click();
  await page.waitForSelector('[role="listbox"]');
  await page.getByRole('option', { name: 'ABBL' }).click();


  // Wait for UI to settle
  await page.locator('.MuiBackdrop-root').waitFor({ state: 'hidden' });

  // Click using flexible locator
  const downloadBtn = page.getByRole('button', { name: 'Download File' });

  // Ensure it's ready
  await downloadBtn.waitFor({ state: 'visible' });

  // Click
  await downloadBtn.click();
  await page.getByRole('checkbox', { name: 'Comment' }).click();
  await page.getByRole('checkbox', { name: 'Broker', exact: true }).click();
  await page.getByRole('button', { name: 'Download File' }).click({ timeout: 10000 });


});