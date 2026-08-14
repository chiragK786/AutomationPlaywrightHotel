import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export interface NewRoomInput {
  name?: string;
  type?: string;
  accessible?: 'true' | 'false';
  price?: string;
  wifi?: boolean;
}

export class AdminRoomsPage extends BasePage {
  readonly roomName: Locator;
  readonly type: Locator;
  readonly accessible: Locator;
  readonly price: Locator;
  readonly wifi: Locator;
  readonly createBtn: Locator;
  readonly logoutBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.roomName = page.getByTestId('roomName');
    this.type = page.locator('#type');
    this.accessible = page.locator('#accessible');
    this.price = page.locator('#roomPrice');
    this.wifi = page.locator('#wifiCheckbox');
    this.createBtn = page.locator('#createRoom');
    this.logoutBtn = page.getByRole('button', { name: 'Logout' });
  }

  async createRoom(input: NewRoomInput = {}): Promise<string> {
    const name = input.name ?? String(200 + (Date.now() % 700));
    await this.roomName.fill(name);
    await this.type.selectOption(input.type ?? 'Family');
    await this.accessible.selectOption(input.accessible ?? 'true');
    await this.price.fill(input.price ?? '175');
    if (input.wifi !== false && !(await this.wifi.isChecked())) {
      await this.wifi.check();
    }
    await this.createBtn.click();
    // listing re-renders after POST; name is unique enough for this env
    await expect(this.page.getByText(name).first()).toBeVisible({ timeout: 15_000 });
    return name;
  }

  async logout(): Promise<void> {
    await this.logoutBtn.click();
    // current UI sends you back to the public homepage, not /admin
    await this.page.waitForURL((url) => url.pathname === '/' || url.pathname === '');
    await this.page.goto('/admin');
    await expect(this.page.locator('#doLogin')).toBeVisible({ timeout: 10_000 });
  }
}
