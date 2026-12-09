import { test, expect } from '@playwright/test';
import {stUrlLog} from "../../pages/StudentPage";

test('ST001Title TC01', async ({ page }) => {
    const url = process.env.BASE_URL!; //
    const expectedTitle = 'Home | InstuLearn';

    await page.goto(url);

    // URL girildiğinde ana sayfa erişilebilir olmalıdır.
    await expect(page).toHaveURL(url);
    console.log(`Student kullanicisi ${url} sayfasinda oldugunu dogrular`);

    // Siteye girerken title'ın ' Home | InstuLearn ' olduğundan emin olunmalıdır.
    await expect(page).toHaveTitle(expectedTitle);
    console.log(`Student kullanicisi title degerinin "${expectedTitle}" oldugunu dogrular`);

});