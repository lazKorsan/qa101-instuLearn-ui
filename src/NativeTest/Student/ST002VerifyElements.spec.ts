import { test, expect } from '@playwright/test';

test('ST002VerifyElements TC01', async ({ page }) => {

    await page.goto(process.env.BASE_URL!);

    await expect(page.getByText('Categories Development Web')).toBeVisible();

    await expect(page.getByRole('link', { name: 'Home', exact: true })).toBeVisible();

    await expect(page.getByRole('link', { name: 'Home', exact: true })).toBeVisible();

    await expect(page.getByRole('link', { name: 'Courses', exact: true })).toBeVisible();

    await expect(page.getByRole('link', { name: 'Instructors', exact: true })).toBeVisible();

    await expect(page.getByRole('link', { name: 'Store' })).toBeVisible();

    await expect(page.getByRole('link', { name: 'Blog', exact: true })).toBeVisible();

    console.log('Student kullanicisi ust bar elementlerinin gorunurlugunu dogrular');
});