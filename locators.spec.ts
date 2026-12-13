
import { test, expect } from '@playwright/test';

test('ParaBank Locator Assignment', async ({ page }) => {

    // Open ParaBank website
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    // 1. Click Forgot login info using getByRole()
    await page.getByRole('link', { name: 'Forgot login info?' }).click();

    // 2. Click ParaBank logo using getByAltText()
    await page.getByAltText('ParaBank').click();

    // 3. Click Locations using getByText()
    await page.getByText('Locations', { exact: true }).click();

    // 4. Click Search icon using getByRole()
    await page.getByRole('button', { name: /search/i }).click();

    // 5. Locate Search textbox using getByPlaceholder()
    const searchBox = page.getByPlaceholder('Search');

    // 6. Enter chennai
    await searchBox.fill('chennai');

    // Verify entered value
    await expect(searchBox).toHaveValue('chennai');

});
