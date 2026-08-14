import { test, expect } from '../../src/fixtures/test.fixture';
import { buildContact } from '../../src/utils/testdata';

test.describe('Contact validation @negative @regression', () => {
  test('submitting an empty contact form shows errors', async ({ homePage }) => {
    await homePage.gotoHome();
    await homePage.contactSection.scrollIntoViewIfNeeded();
    await homePage.contactSubmit.click();

    await expect(homePage.contactSection).toContainText(/may not be|size|blank|must|required|Phone|Subject|Name/i);
  });

  test('message body that is too short is rejected', async ({ homePage }) => {
    const payload = buildContact({ description: 'Hi' });

    await homePage.gotoHome();
    await homePage.sendMessage(payload);

    await expect(homePage.contactSection).toContainText(/size|must|description|20/i);
    await expect(homePage.page.getByText(/Thanks for getting in touch/i)).toHaveCount(0);
  });
});
