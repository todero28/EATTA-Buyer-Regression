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
  await page.pause();
  await expect(page.getByRole('Post-Sale')).toBeVisible();

  console.log('Current URL:', page.url());
  const bodyText = await page.locator('body').textContent();
  console.log(bodyText);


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

  // Select Broker
  await postSalePage.BrokerDropdown.click();

  await page.waitForSelector('[role="listbox"]');

  await page.getByRole('option', { name: /ABBL/i }).click();

  // Wait for loading overlay to disappear if present
  const backdrop = page.locator('.MuiBackdrop-root');

  if (await backdrop.count()) {
    await backdrop.waitFor({ state: 'hidden', timeout: 15000 });
  }

  // Wait for results section to settle
  await page.waitForLoadState('networkidle');

  // Debug lot count
  const lotsText = await postSalePage.lotCount.textContent();
  console.log('Lot Count:', lotsText);

  // Download file
  const downloadButton = page.getByRole('button', {
    name: /download file/i,
  });

  await expect(downloadButton).toBeVisible();
  await expect(downloadButton).toBeEnabled();

  const downloadPromise = page.waitForEvent('download');

  await downloadButton.click();

  const download = await downloadPromise;

  console.log(
    'Downloaded File:',
    await download.suggestedFilename()
  );
});
