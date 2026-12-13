
import { test } from '@playwright/test';
import { chromium, webkit } from '@playwright/test';

test('RedBus and Flipkart', async () => {

    //  RedBus
    const edge = await chromium.launch({
        channel: 'msedge',
        headless: false
    });

    const page1 = await edge.newPage();

    await page1.goto('https://www.redbus.in');

    console.log('RedBus Title:', await page1.title());
    console.log('RedBus URL:', page1.url());


    // Flipkart
    const browser = await webkit.launch({
        headless: false
    });

    const page2 = await browser.newPage();

    await page2.goto('https://www.flipkart.com');

    console.log('Flipkart Title:', await page2.title());
    console.log('Flipkart URL:', page2.url());


    await page1.waitForTimeout(5000);

    await edge.close();
    await browser.close();

});
