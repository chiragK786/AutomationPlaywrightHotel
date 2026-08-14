import { test, expect } from '../../src/fixtures/test.fixture';
import { buildContact } from '../../src/utils/testdata';

test.describe('Message API @api @regression', () => {
  test('valid contact payload is accepted', async ({ hotelApi }) => {
    const res = await hotelApi.sendMessage(buildContact());
    expect([200, 201]).toContain(res.status());
  });

  test('short description is rejected @negative', async ({ hotelApi }) => {
    const res = await hotelApi.sendMessage(buildContact({ description: 'too short' }));
    expect(res.status()).toBeGreaterThanOrEqual(400);
  });

  test('invalid email is rejected @negative', async ({ hotelApi }) => {
    const res = await hotelApi.sendMessage(buildContact({ email: 'not-an-email' }));
    expect(res.status()).toBeGreaterThanOrEqual(400);
  });
});
