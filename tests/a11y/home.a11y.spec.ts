import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../../src/fixtures/test.fixture';

test.describe('Accessibility @a11y @regression', () => {
  test('home page scan runs and html lang is set', async ({ homePage, page }) => {
    await homePage.gotoHome();

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    await test.info().attach('axe-home.json', {
      body: Buffer.from(JSON.stringify(results.violations, null, 2)),
      contentType: 'application/json',
    });

    const ids = results.violations.map((v) => v.id);
    expect(ids).not.toContain('html-has-lang');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('admin login fields are labelled', async ({ adminLoginPage }) => {
    await adminLoginPage.gotoLogin();
    await expect(adminLoginPage.page.locator('label[for="username"]')).toBeVisible();
    await expect(adminLoginPage.page.locator('label[for="password"]')).toBeVisible();
  });
});
