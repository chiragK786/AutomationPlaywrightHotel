import { test, expect } from '../../src/fixtures/test.fixture';
import { buildContact } from '../../src/utils/testdata';

test.describe('Contact form @e2e @regression', () => {
  test('guest can send a message to the hotel', async ({ homePage }) => {
    const payload = buildContact();

    await homePage.gotoHome();
    await homePage.sendMessage(payload);
    await homePage.expectContactThanks(payload.name);
  });

  test('contact form keeps the rest of the page intact after submit', async ({ homePage }) => {
    const payload = buildContact({ subject: 'Parking for late arrival' });

    await homePage.gotoHome();
    await homePage.sendMessage(payload);
    await homePage.expectContactThanks(payload.name);
    await expect(homePage.roomsSection).toBeVisible();
  });
});
