import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class AdminLoginPage extends BasePage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;
  readonly errorBanner: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginBtn = page.locator('#doLogin');
    this.errorBanner = page.getByText(/invalid credentials/i);
  }

  async gotoLogin(): Promise<void> {
    await this.open('/admin');
    await expect(this.username).toBeVisible();
  }

  async login(user: string, pass: string): Promise<void> {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }

  async expectLoggedIn(): Promise<void> {
    await expect(this.page).toHaveURL(/\/admin\/rooms/, { timeout: 15_000 });
    await expect(this.page.locator('#createRoom')).toBeVisible();
  }
}
