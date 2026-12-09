import { test, expect } from '@playwright/test';
import {stBoxLog, stButtonLog, stTextLog} from "../../pages/StudentPage";

test('ST003VerfiyTextElement TC01 - Transform Your Future with InstuLearn..', async ({ page }) => {

    // homePage
    await page.goto(process.env.BASE_URL!); //

    // boxKutusu icindeki yazi elementi
    await expect(page.getByText('Transform Your Future with InstuLearn... InstuLearn is a comprehensive')).toBeVisible();
    stTextLog('Transform Your Future with InstuLearn... InstuLearn is a comprehensive');
    //console.dir('Student kullanicisi "Transform Your Future with InstuLearn... InstuLearn is a comprehensive" yazi elementinin gorunur oldugunu dogrular')
    await expect(page.getByRole('textbox', { name: 'Search courses and' })).toBeVisible();
    stBoxLog('Search courses and');
    //console.dir('Student kullanicisi "Search courses and" kutusunun gorunur oldugunu dogrular', page);
    await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
    stButtonLog('Search');
    //console.dir('Student kullanicisi "Search" butonunun gorunur oldugunu dogrular')
});