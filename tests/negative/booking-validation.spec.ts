import { test, expect } from '../../src/fixtures/test.fixture';
import { buildGuest } from '../../src/utils/testdata';

test.describe('Booking validation @negative @regression', () => {
  test('empty guest form is rejected', async ({ homePage, reservationPage }) => {
    await homePage.gotoHome();
    await homePage.openFirstRoom();
    await reservationPage.waitForReady();
    await reservationPage.reserveDatesBtn.click();
    await reservationPage.page.getByRole('button', { name: 'Reserve Now' }).click();

    const text = await reservationPage.validationMessages();
    expect(text.length).toBeGreaterThan(0);
  });

  test('firstname shorter than 3 chars fails validation', async ({ homePage, reservationPage }) => {
    const guest = buildGuest({ firstname: 'Al' });

    await homePage.gotoHome();
    await homePage.openFirstRoom();
    await reservationPage.bookStay(guest);

    const text = await reservationPage.validationMessages();
    expect(text.toLowerCase()).toMatch(/first|size|blank|must/i);
  });

  test('phone number that is too short is rejected', async ({ homePage, reservationPage }) => {
    const guest = buildGuest({ phone: '12345' });

    await homePage.gotoHome();
    await homePage.openFirstRoom();
    await reservationPage.bookStay(guest);

    const text = await reservationPage.validationMessages();
    expect(text.toLowerCase()).toMatch(/phone|size|must/i);
  });
});
