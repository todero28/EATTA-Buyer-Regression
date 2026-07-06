
import { test, expect } from '@playwright/test';
// @ts-ignore
import path from 'path';
import { Supportpage } from "../pages/SupportPage";
import { credentials } from "../pages/variables";




test('verify page contains the send us a message', async ({ page }) => {

    const supportPage = new Supportpage(page);
    const filePath = path.resolve('tests/Mock invoice.pdf');
    const fileInput = page.locator('input[type="file"]');

    // Start from auth URL; with storageState we should be redirected as an authenticated user
    await page.waitForLoadState('networkidle');
    await page.goto(credentials.URL);


    //verify that the support page is visible
    await page.getByRole('tab', { name: 'Support' }).click();

    //Assertion, verify that support form is visible
    await expect(supportPage.supportform).toBeVisible();


    // Select type of user from dropdown
    await page.getByRole('combobox', { name: 'Select type' }).click();
    await page.getByRole('option', { name: 'Buyer' }).click();

    // Fill organization code
    await page.locator('input[name="organizationCode"]').fill('EKL');

    // Fill email
    await page.getByRole('textbox', { name: 'Email' }).fill('todero@dtbafrica.com');

    // Fill phone number
    await page.locator('input[name="phoneNumber"]').fill('0745 911412');


    // Fill description
    await page.getByRole('textbox', { name: 'Enter description...' }).fill('test');

    // Upload file

    await fileInput.setInputFiles(filePath);

    console.log(filePath);
    console.log('Uploading:', filePath);

    //Submit the form
    await page.getByRole('button', { name: 'Submit' }).click();




});
