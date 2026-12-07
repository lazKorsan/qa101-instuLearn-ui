import { test, expect } from '@playwright/test';

test('ST003VerfiyTextElement TC01 - Transform Your Future with InstuLearn..', async ({ page }) => {
    await page.goto(process.env.BASE_URL!); //
    await expect(page.getByText('Transform Your Future with InstuLearn... InstuLearn is a comprehensive')).toBeVisible();
    console.dir('Student kullanicisi "Transform Your Future with InstuLearn... InstuLearn is a comprehensive" yazi elementinin gorunur oldugunu dogrular')
    await expect(page.getByRole('textbox', { name: 'Search courses and' })).toBeVisible();
    console.dir('Student kullanicisi "Search courses and" kutusunun gorunur oldugunu dogrular', page);
    await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
    console.dir('Student kullanicisi "Search" butonunun gorunur oldugunu dogrular')
});