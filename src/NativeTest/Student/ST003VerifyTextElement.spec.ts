import { test, expect } from '@playwright/test';
import {stBoxLog, stButtonLog, stTextLog} from "../../pages/StudentPage";

test('ST003VerfiyTextElement TC01 - Transform Your Future with InstuLearn..', async ({ page }) => {

    // homePage
    await page.goto(process.env.BASE_URL!); //

    // boxKutusu icindeki yazi elementi
    await expect(page.getByText('Transform Your Future with InstuLearn... InstuLearn is a comprehensive')).toBeVisible();
    stTextLog('Transform Your Future with InstuLearn... InstuLearn is a comprehensive');

    await expect(page.getByRole('textbox', { name: 'Search courses and' })).toBeVisible();
    stBoxLog('Search courses and');

    await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
    stButtonLog('Search');

});