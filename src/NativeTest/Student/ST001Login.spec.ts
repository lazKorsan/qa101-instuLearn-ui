import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://qa.instulearn.com/');
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();
    await page.getByRole('link', { name: 'Login' }).click();
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Email:' }).click();
    await page.getByRole('textbox', { name: 'Email:' }).fill('email');
    await page.getByRole('textbox', { name: 'Email:' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Email:' }).fill('emailB');
    await page.getByRole('textbox', { name: 'Email:' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Email:' }).fill(process.env.MAIL!);
    await page.getByRole('textbox', { name: 'Password:' }).click();
    await page.getByRole('textbox', { name: 'Password:' }).fill('password');
    await page.getByRole('textbox', { name: 'Password:' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Password:' }).fill('passwordB');
    await page.getByRole('textbox', { name: 'Password:' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Password:' }).fill(process.env.PASSWORD!);
    await page.getByRole('button', { name: 'Login' }).click();
});