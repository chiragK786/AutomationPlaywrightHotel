import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  readonly roomsSection: Locator;
  readonly contactSection: Locator;
  readonly bookingSection: Locator;
  readonly checkAvailabilityBtn: Locator;
  readonly bookNowLinks: Locator;
  readonly contactName: Locator;
  readonly contactEmail: Locator;
  readonly contactPhone: Locator;
  readonly contactSubject: Locator;
  readonly contactMessage: Locator;
  readonly contactSubmit: Locator;
  readonly adminLink: Locator;

  constructor(page: Page) {
    super(page);
    this.roomsSection = page.locator('#rooms');
    this.contactSection = page.locator('#contact');
    this.bookingSection = page.locator('#booking');
    this.checkAvailabilityBtn = page.getByRole('button', { name: 'Check Availability' });
    this.bookNowLinks = page.locator('.room-card').getByRole('link', { name: 'Book now' });
    this.contactName = page.getByTestId('ContactName');
    this.contactEmail = page.getByTestId('ContactEmail');
    this.contactPhone = page.getByTestId('ContactPhone');
    this.contactSubject = page.getByTestId('ContactSubject');
    this.contactMessage = page.getByTestId('ContactDescription');
    this.contactSubmit = this.contactSection.getByRole('button', { name: 'Submit' });
    this.adminLink = page.locator('#navbarNav').getByRole('link', { name: 'Admin', exact: true });
  }

  async gotoHome(): Promise<void> {
    await this.open('/');
    await expect(this.roomsSection).toBeVisible({ timeout: 20_000 });
    await expect(this.bookNowLinks.first()).toBeVisible({ timeout: 20_000 });
  }

  async roomsOnOffer(): Promise<number> {
    await this.roomsSection.waitFor({ state: 'visible' });
    return this.bookNowLinks.count();
  }

  async checkAvailability(): Promise<void> {
    await this.checkAvailabilityBtn.click();
    await expect(this.roomsSection).toBeVisible();
  }

  async openFirstRoom(): Promise<void> {
    await Promise.all([
      this.page.waitForURL(/\/reservation\//),
      this.bookNowLinks.first().click(),
    ]);
  }

  async openRoomByType(type: string): Promise<void> {
    const card = this.page.locator('.room-card').filter({ hasText: type }).first();
    await Promise.all([
      this.page.waitForURL(/\/reservation\//),
      card.getByRole('link', { name: 'Book now' }).click(),
    ]);
  }

  async sendMessage(data: {
    name: string;
    email: string;
    phone: string;
    subject: string;
    description: string;
  }): Promise<void> {
    await this.contactSection.scrollIntoViewIfNeeded();
    await this.contactName.fill(data.name);
    await this.contactEmail.fill(data.email);
    await this.contactPhone.fill(data.phone);
    await this.contactSubject.fill(data.subject);
    await this.contactMessage.fill(data.description);
    await this.contactSubmit.click();
  }

  async expectContactThanks(name: string): Promise<void> {
    await expect(this.page.getByText(new RegExp(`Thanks for getting in touch ${name}`, 'i'))).toBeVisible({
      timeout: 15_000,
    });
  }
}
