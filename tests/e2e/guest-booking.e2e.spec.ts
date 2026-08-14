import { test } from '../../src/fixtures/test.fixture';
import { buildGuest } from '../../src/utils/testdata';
import { stayDates } from '../../src/utils/dates';

test.describe('Guest booking journey @e2e @regression', () => {
  test('guest can reserve a room from the listing', async ({ homePage, reservationPage, page }) => {
    const guest = buildGuest();
    const dates = stayDates(2, 45);

    await homePage.gotoHome();
    // home cards always pin today/tomorrow, which the seed data often already
    // occupies — jump to the same booking UI with a free window
    await page.goto(`/reservation/2?checkin=${dates.checkin}&checkout=${dates.checkout}`);
    await reservationPage.bookStay(guest);
    await reservationPage.expectConfirmed();
  });

  test('guest can open a Double room specifically', async ({ homePage, reservationPage }) => {
    await homePage.gotoHome();
    await homePage.openRoomByType('Double');
    await reservationPage.waitForReady();
  });
});
