import { test, expect } from '@playwright/test';
import {LoggerHelper} from "../../utils/LoggerHelper";

test('ST017ForgotPasswordTC01- Forgot Password Sayfasi Gorunurluk Testleri', async ({ page }) => {
    await page.goto('https://qa.instulearn.com/'); //
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();
    await page.getByRole('link', { name: 'Login' }).click();
    await expect(page.getByRole('link', { name: 'Forgot your password?' })).toBeVisible();
    const page1Promise = page.waitForEvent('popup');
    await page.getByRole('link', { name: 'Forgot your password?' }).click();
    const page1 = await page1Promise;
    await expect(page1.getByRole('heading', { name: 'Password Recovery' })).toBeVisible();
    await expect(page1.getByRole('textbox', { name: 'Email:' })).toBeVisible();
    await page1.getByRole('textbox', { name: 'Email:' }).click();
    await page1.getByRole('textbox', { name: 'Email:' }).fill('ahmet.student.976933@instuLearn.com');
    await page1.getByRole('button', { name: 'Reset Password' }).click();
    await expect(page1.getByText('Request done successfully!')).toBeVisible();
});



test('ST017ForgotPasswordTC02- Forgot Password Login Sayfasina yonlendirme testi', async ({ page }) => {
    await page.goto('https://qa.instulearn.com/');

    await page.getByRole('link', { name: 'Login' }).click();
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();
    const page1Promise = page.waitForEvent('popup');
    await page.getByRole('link', { name: 'Forgot your password?' }).click();
    const page1 = await page1Promise;
    await page1.getByRole('link', { name: 'Login' }).nth(1).click();
    await expect(page1).toHaveURL(/login/);
   LoggerHelper.logInfo('Student kullanicisi "login" sayfsinda oldugunu dogrular');
});