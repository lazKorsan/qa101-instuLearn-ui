import {LoggerHelper} from "../../utils/LoggerHelper";
import {expect, test} from "@playwright/test";


test('STR004LoginTestTC01 - Login Page Elements Visibility Test', async ({ page }) => {

    LoggerHelper.logInfo('The visitor navigates to the login page.');
    await page.goto(process.env.BASE_URL!);

    LoggerHelper.logInfo('The visitor verifies that the site logo is visible.');
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();

    LoggerHelper.logInfo('The visitor verifies that the Login link is visible.');
    await expect(page.getByRole('link', { name: 'Login' })).toBeVisible();

    await page.getByRole('link', { name: 'Login' }).click();

    await expect(page.getByRole('img', { name: 'Login' })).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies that the Login image is visible.');

    await expect(page.getByText('Log in to your account Email')).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies that the Login form is visible.');

    LoggerHelper.logInfo('The visitor verifies that the Email input field is visible.');
    await expect(page.getByRole('textbox', { name: 'Email:' })).toBeVisible();

    LoggerHelper.logInfo('The visitor verifies that the Password input field is visible.');
    await expect(page.getByRole('textbox', { name: 'Password:' })).toBeVisible();

    await expect(page.getByRole('link', { name: 'Forgot your password?' })).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies that the Forgot your password link is visible.');

    LoggerHelper.logInfo('The visitor verifies that the Login button is visible.');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});


test('STR004LoginTestTC02 - Positive Login Test', async ({ page }) => {

    LoggerHelper.logInfo('The visitor navigates to the home page.');
    await page.goto(process.env.BASE_URL!);
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();

    LoggerHelper.logInfo('The visitor clicks the Login link.');
    await page.getByRole('link', { name: 'Login' }).click();

    LoggerHelper.logInfo('The visitor fills in the email field.');
    await page.getByRole('textbox', { name: 'Email:' }).fill(process.env.MAIL!);

    LoggerHelper.logInfo('The visitor fills in the password field.');
    await page.getByRole('textbox', { name: 'Password:' }).fill(process.env.PASSWORD!);

    LoggerHelper.logInfo('The visitor clicks the Login button.');
    await page.getByRole('button', { name: 'Login' }).click();

    LoggerHelper.logInfo('The visitor verifies the redirection to the dashboard page.');
    await expect(page).toHaveURL(/panel/);
});

test('STR004LoginTestTC03 - Negative Login Test - Invalid Email', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    await page.getByRole('link', { name: 'Login' }).click();

    await page.getByRole('textbox', { name: 'Email:' }).click();
    await page.getByRole('textbox', { name: 'Email:' }).fill('ahmet434343434@instulearn.com');

    await page.getByRole('textbox', { name: 'Password:' }).fill('Query.2026!');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('The selected email is invalid.')).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies that login was unsuccessful by checking the visibility of the "The selected email is invalid." text element.');
});

test('ST004LoginTestTC04 - Negative Login Test - Invalid Password', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    await page.getByRole('link', { name: 'Login' }).click();

    await page.getByRole('textbox', { name: 'Email:' }).fill('ahmet486@instuLearn.com');

    await page.getByRole('textbox', { name: 'Password:' }).fill('Quuuery.2026!');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('The password or username is')).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies that login was unsuccessful by checking the visibility of the "The password or username is invalid" text element.');
});