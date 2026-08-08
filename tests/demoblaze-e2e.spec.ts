import { test, expect, Page } from '@playwright/test';

async function showStep(page: Page, stepNumber: number, description: string) {
  await page.evaluate(({ step, desc }) => {
    const existing = document.getElementById('test-step-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'test-step-overlay';
    overlay.style.cssText = `
      position: fixed; top: 10px; left: 10px; z-index: 99999;
      background: rgba(0, 0, 0, 0.85); color: #00ff88;
      padding: 12px 20px; border-radius: 8px; font-family: monospace;
      font-size: 16px; font-weight: bold; border: 2px solid #00ff88;
      box-shadow: 0 4px 12px rgba(0,0,0,0.5);
    `;
    overlay.textContent = `Step ${step}: ${desc}`;
    document.body.appendChild(overlay);
  }, { step: stepNumber, desc: description });
  await page.waitForTimeout(1500);
}

test.describe('DemoBlaze - Product Purchase Flow', () => {
  test('browse and purchase a laptop', async ({ page }) => {
    // Step 1: Homepage
    await page.goto('/');
    await showStep(page, 1, 'Navigate to DemoBlaze homepage');

    // Step 2: Browse Laptops category
    await page.click('a:has-text("Laptops")');
    await page.waitForTimeout(1000);
    await showStep(page, 2, 'Select Laptops category');

    // Step 3: Select a product
    await page.click('a:has-text("Sony vaio i5")');
    await page.waitForTimeout(2000);
    await showStep(page, 3, 'View Sony Vaio i5 product details');

    // Step 4: Verify product info
    await expect(page.locator('.name')).toContainText('Sony vaio i5');
    await expect(page.locator('.price-container')).toBeVisible();
    await showStep(page, 4, 'PASS: Product name and price displayed');

    // Step 5: Add to cart
    page.on('dialog', async (dialog) => { await dialog.accept(); });
    await page.click('a:has-text("Add to cart")');
    await page.waitForTimeout(1500);
    await showStep(page, 5, 'Add to cart - alert accepted');

    // Step 6: Navigate to cart
    await page.click('#cartur');
    await page.waitForTimeout(2000);
    await showStep(page, 6, 'Navigate to Cart page');

    // Step 7: Verify cart has item
    await expect(page.locator('#tbodyid tr')).toHaveCount(1);
    await showStep(page, 7, 'PASS: Cart contains 1 item');

    // Step 8: Place order
    await page.click('button:has-text("Place Order")');
    await page.waitForTimeout(500);
    await showStep(page, 8, 'Open Place Order form');

    // Step 9: Fill order details
    await page.fill('#name', 'Darrius Jones');
    await page.fill('#country', 'United States');
    await page.fill('#city', 'Atlanta');
    await page.fill('#card', '4111111111111111');
    await page.fill('#month', '12');
    await page.fill('#year', '2027');
    await showStep(page, 9, 'Fill payment and shipping details');

    // Step 10: Confirm purchase
    await page.click('button:has-text("Purchase")');
    await page.waitForTimeout(1000);
    await expect(page.locator('.sweet-alert')).toBeVisible();
    await expect(page.locator('.sweet-alert h2')).toHaveText('Thank you for your purchase!');
    await showStep(page, 10, 'PASS: Purchase confirmed successfully!');

    await page.waitForTimeout(2000);
  });
});

test.describe('DemoBlaze - Navigation & Categories', () => {
  test('verify all product categories load', async ({ page }) => {
    await page.goto('/');
    await showStep(page, 1, 'Navigate to homepage');

    // Phones
    await page.click('a:has-text("Phones")');
    await page.waitForTimeout(1000);
    const phones = await page.locator('.card-title').count();
    expect(phones).toBeGreaterThan(0);
    await showStep(page, 2, `PASS: Phones category loaded (${phones} items)`);

    // Laptops
    await page.click('a:has-text("Laptops")');
    await page.waitForTimeout(1000);
    const laptops = await page.locator('.card-title').count();
    expect(laptops).toBeGreaterThan(0);
    await showStep(page, 3, `PASS: Laptops category loaded (${laptops} items)`);

    // Monitors
    await page.click('a:has-text("Monitors")');
    await page.waitForTimeout(1000);
    const monitors = await page.locator('.card-title').count();
    expect(monitors).toBeGreaterThan(0);
    await showStep(page, 4, `PASS: Monitors category loaded (${monitors} items)`);

    await page.waitForTimeout(1500);
  });

  test('verify contact form opens', async ({ page }) => {
    await page.goto('/');
    await showStep(page, 1, 'Navigate to homepage');

    await page.click('a:has-text("Contact")');
    await page.waitForTimeout(500);
    await expect(page.locator('#exampleModal')).toBeVisible();
    await showStep(page, 2, 'PASS: Contact modal opened');

    await page.fill('#recipient-email', 'darrius@test.com');
    await page.fill('#recipient-name', 'Darrius Jones');
    await page.fill('#message-text', 'Automated test message');
    await showStep(page, 3, 'Fill contact form fields');

    await page.click('#exampleModal button:has-text("Close")');
    await showStep(page, 4, 'Close contact modal');

    await page.waitForTimeout(1500);
  });
});
