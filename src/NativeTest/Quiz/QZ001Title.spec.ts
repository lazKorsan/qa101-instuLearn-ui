import { test, expect } from '@playwright/test';
import { LoggerHelper } from '../../utils/LoggerHelper';

test('QZ001Title TC01', async ({ page }) => {
    const url = process.env.BASE_URL!;
    const expectedTitle = 'Home | InstuLearn';

    // US001 - Kriter 1: URL girildiğinde ana sayfa erişilebilir olmalıdır
    await page.goto(url);
    await expect(page).toHaveURL(url);
    LoggerHelper.logInfo(`Quiz kullanicisi ${url} sayfasina erisir`);

    // US001 - Kriter 2: Title 'Home | InstuLearn' olmalıdır
    await expect(page).toHaveTitle(expectedTitle);
    LoggerHelper.logInfo(`Quiz kullanicisi title degerinin "${expectedTitle}" oldugunu dogrular`);
});