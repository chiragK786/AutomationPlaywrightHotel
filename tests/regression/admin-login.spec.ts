import { test, expect } from '../../src/fixtures/test.fixture';
import users from '../../src/testdata/users.json';

test.describe('Admin login @regression', () => {
  test('admin can sign in with valid credentials @smoke', async ({ adminLoginPage }) => {
    await adminLoginPage.gotoLogin();
    await adminLoginPage.login(users.validAdmin.username, users.validAdmin.password);
    await adminLoginPage.expectLoggedIn();
  });

  test('wrong password is rejected @negative', async ({ adminLoginPage }) => {
    await adminLoginPage.gotoLogin();
    await adminLoginPage.login(users.invalidAdmin.username, users.invalidAdmin.password);
    await expect(adminLoginPage.errorBanner).toBeVisible();
  });

  test('blank credentials stay on the login page @negative', async ({ adminLoginPage, page }) => {
    await adminLoginPage.gotoLogin();
    await adminLoginPage.login('', '');
    await expect(page).toHaveURL(/\/admin/);
    await expect(adminLoginPage.loginBtn).toBeVisible();
  });
});
