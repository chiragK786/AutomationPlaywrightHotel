import { test, expect } from '../../src/fixtures/test.fixture';
import { env } from '../../src/config/env';

test.describe('Auth API @api @smoke', () => {
  test('valid admin login returns a token', async ({ hotelApi }) => {
    const res = await hotelApi.login(env.adminUser, env.adminPassword);
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body.token).toEqual(expect.any(String));
    expect(String(body.token).length).toBeGreaterThan(8);
  });

  test('bad password is rejected @negative', async ({ hotelApi }) => {
    const res = await hotelApi.login(env.adminUser, 'not-the-password');
    expect(res.status()).toBe(401);
  });
});
