import { test, expect } from '@playwright/test';
import { PostSalePage } from "../pages/PostSalePage";
import { credentials } from "../pages/variables";



test('verify page contains the Post-Sale text', async ({ page }) => {
  const postSalePage = new PostSalePage(page);

  // Start from auth URL; with storageState we should be redirected as an authenticated user
  await page.waitForLoadState('networkidle');
  await page.goto(credentials.URL);


  // Verify heading
  await page.getByRole('tab', { name: 'Main' }).click();
  // await page.pause();
  await expect(page.getByText('Post-Sale')).toBeVisible();

  const bodyText = await page.locator('body').textContent();

  // Verify filters
  await expect(postSalePage.yearDropdown).toBeVisible();
  await expect(postSalePage.auctionDropdown).toBeVisible();
  await expect(postSalePage.searchfilter).toBeVisible();
  await expect(postSalePage.BrokerDropdown).toBeVisible();
  await expect(postSalePage.producerDropdown).toBeVisible();
  await expect(postSalePage.statusmenu).toBeVisible();

  // Verify sale section
  await expect(postSalePage.saleTitle).toBeVisible();
  await expect(postSalePage.lotCount).toBeVisible();

  // Select Year
  await postSalePage.yearDropdown.click();

  await expect(
    page.getByRole('option', { name: '2026' })
  ).toBeVisible();

  await page.getByRole('option', { name: '2026' }).click();

  // Select Auction
  await postSalePage.auctionDropdown.click();

  await expect(
    page.getByRole('option', { name: '2026/25' })
  ).toBeVisible();

  await page.getByRole('option', { name: '2026/25' }).click();

  // Search Lot Number
  await postSalePage.searchfilter.fill('502818');
  //select producer
    await postSalePage.producerDropdown.click();
    await postSalePage.producerDropdown.fill('KTDA MANAGEMENT SERVICES LIMITED');
    await page.getByRole('option', { name: 'KTDA MANAGEMENT SERVICES LIMITED', exact: true }).click();
  // Select Broker
  await postSalePage.BrokerDropdown.click();

  await page.waitForSelector('[role="listbox"]');

  await page.getByRole('option', { name: /ABBL/i }).click();

    //select status
    await postSalePage.statusmenu.click();
    await page.getByRole('option', { name: 'Unpaid' }).click();

  // Wait for loading overlay to disappear if present
    await page.locator('.MuiBackdrop-root').click();

  // Download file
  const downloadButton = page.getByRole('button', {
    name: /download file/i,
  });

  await expect(downloadButton).toBeVisible();
  await expect(downloadButton).toBeEnabled();

  // const downloadPromise = page.waitForEvent('download');

  await downloadButton.click();
  await page.getByRole('checkbox', { name: 'Mark' }).click();
    await page.getByRole('checkbox', { name: 'Garden Invoice' }).click();
    await page.getByRole('checkbox', { name: 'Broker', exact: true }).click();
    await page.getByRole('checkbox', { name: 'Producer', exact: true }).click();
    await page.getByRole('checkbox', { name: 'Buyer', exact: true }).click();
    await page.getByRole('button', { name: 'Download File' }).click({timeout: 10000 });



  // const download = await downloadPromise;

});
