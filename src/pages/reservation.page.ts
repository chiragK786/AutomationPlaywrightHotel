import { expect, Locator, Page } from '@playwright/test';
import { GuestDetails } from '../types/models';
import { BasePage } from './base.page';

export class ReservationPage extends BasePage {
  readonly reserveDatesBtn: Locator;
  readonly firstname: Locator;
  readonly lastname: Locator;
  readonly email: Locator;
  readonly phone: Locator;
  readonly confirmationHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.reserveDatesBtn = page.locator('#doReservation');
    this.firstname = page.locator('input[name="firstname"]');
    this.lastname = page.locator('input[name="lastname"]');
    this.email = page.locator('input[name="email"]');
    this.phone = page.locator('input[name="phone"]');
    this.confirmationHeading = page.getByRole('heading', { name: 'Booking Confirmed' });
  }

  async waitForReady(): Promise<void> {
    await this.page.waitForURL(/\/reservation\//);
    await expect(this.reserveDatesBtn).toBeVisible({ timeout: 25_000 });
  }

  async bookStay(guest: GuestDetails): Promise<void> {
    await this.waitForReady();
    await this.reserveDatesBtn.click();
    await expect(this.firstname).toBeVisible();
    await this.firstname.fill(guest.firstname);
    await this.lastname.fill(guest.lastname);
    await this.email.fill(guest.email);
    await this.phone.fill(guest.phone);
    // second Reserve Now submits the form (no id on that button)
    await this.page.getByRole('button', { name: 'Reserve Now' }).click();
  }

  async expectConfirmed(): Promise<void> {
    await expect(this.confirmationHeading).toBeVisible({ timeout: 20_000 });
    await expect(this.page.getByRole('link', { name: 'Return home' })).toBeVisible();
  }

  async validationMessages(): Promise<string> {
    const box = this.page.locator('.alert, .alert-danger').first();
    await expect(box).toBeVisible({ timeout: 10_000 });
    return (await box.innerText()).trim();
  }
}
