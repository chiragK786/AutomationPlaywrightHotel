import { Locator, Page } from '@playwright/test';

export class BasePage {
  constructor(readonly page: Page) {}

  async open(path = '/'): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    await this.dismissWelcomeIfPresent();
  }

  /**
   * Older builds had a "Let me hack!" splash. Current Next.js UI dropped it,
   * but leaving this here so we don't flake if they bring it back.
   */
  protected async dismissWelcomeIfPresent(): Promise<void> {
    const hackBtn = this.page.getByRole('button', { name: /let me hack/i });
    try {
      if (await hackBtn.isVisible({ timeout: 1500 })) {
        await hackBtn.click();
      }
    } catch {
      // nothing to close
    }
  }

  protected byTestId(id: string): Locator {
    return this.page.getByTestId(id);
  }
}
