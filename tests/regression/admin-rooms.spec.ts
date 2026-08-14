import { test, expect } from '../../src/fixtures/test.fixture';
import { env } from '../../src/config/env';

test.describe('Admin rooms @regression @admin', () => {
  test('logged-in admin can add a room and then log out', async ({
    adminLoginPage,
    adminRoomsPage,
  }) => {
    await adminLoginPage.gotoLogin();
    await adminLoginPage.login(env.adminUser, env.adminPassword);
    await adminLoginPage.expectLoggedIn();

    const roomName = await adminRoomsPage.createRoom({ type: 'Family', price: '190' });
    await expect(adminRoomsPage.page.getByText(roomName).first()).toBeVisible();

    await adminRoomsPage.logout();
  });
});
