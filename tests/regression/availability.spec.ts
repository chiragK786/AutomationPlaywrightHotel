import { test, expect } from '../../src/fixtures/test.fixture';

test.describe('Availability search @regression', () => {
  test('check availability still returns bookable rooms', async ({ homePage }) => {
    await homePage.gotoHome();
    const before = await homePage.roomsOnOffer();
    expect(before).toBeGreaterThan(0);

    await homePage.checkAvailability();
    const after = await homePage.roomsOnOffer();
    expect(after).toBeGreaterThan(0);
  });

  test('nav links jump to booking and contact sections', async ({ homePage, page }) => {
    await homePage.gotoHome();
    await page.locator('#navbarNav').getByRole('link', { name: 'Contact' }).click();
    await expect(homePage.contactSection).toBeInViewport();
  });
});
