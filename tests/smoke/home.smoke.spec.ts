import { test, expect } from '../../src/fixtures/test.fixture';

test.describe('Smoke @smoke', () => {
  test('home page shows rooms and the booking form', async ({ homePage, page }) => {
    await homePage.gotoHome();

    await expect(page).toHaveTitle(/Restful-booker-platform/i);
    await expect(homePage.bookingSection).toBeVisible();
    await expect(homePage.contactSection).toBeVisible();

    const rooms = await homePage.roomsOnOffer();
    expect(rooms).toBeGreaterThan(0);
  });

  test('admin login screen is reachable from the nav', async ({ homePage, adminLoginPage }) => {
    await homePage.gotoHome();
    await homePage.adminLink.click();
    await expect(adminLoginPage.username).toBeVisible();
    await expect(adminLoginPage.loginBtn).toBeVisible();
  });
});
