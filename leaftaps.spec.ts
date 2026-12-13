
import { test } from '@playwright/test';

test('Create a Lead', async ({ page }) => {

    // URL
    await page.goto('https://leaftaps.com/opentaps/control/main');

    // username
    await page.locator('#username').fill('Demosalesmanager');

    // password
    await page.locator('#password').fill('crmsfa');

    // Click Login
    await page.locator('.decorativeSubmit').click();

    // Click CRM/SFA
    await page.getByRole('link', { name: 'CRM/SFA' }).click();

    // Click Leads
    await page.getByRole('link', { name: 'Leads' }).click();

    // Click Create Lead
    await page.getByRole('link', { name: 'Create Lead' }).click({ force: true });

    //Company Name
    await page.locator('#createLeadForm_companyName').fill('Test Company');

    //First Name
    await page.locator('#createLeadForm_firstName').fill('Archana');

    //  Fill Last Name
    await page.locator('#createLeadForm_lastName').fill('Kumar');

    // Salutation
    await page.locator('#createLeadForm_personalTitle').fill('Miss');

    // Title
    await page.locator('#createLeadForm_generalProfTitle').fill('Manager');

    
    await page.locator('#createLeadForm_annualRevenue').fill('500000');

    await page.locator('#createLeadForm_departmentName').fill('Testing');

    
    await page.locator('#createLeadForm_primaryPhoneNumber').fill('9800000210');

    await page.locator('input[name="submitButton"]').click();

});
