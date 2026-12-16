import {LoggerHelper} from "../../utils/LoggerHelper";
import {expect, test} from "@playwright/test";
import {AccountStorageHelper} from "../../utils/AccountStorageHelper";


test('STR004StudentRegister Test - Student Registration for Daily Use', async ({ page }) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const role = 'student';
    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;

    const mailID = Math.floor(Math.random() * 999999 - 111111) + 111111;
    LoggerHelper.logInfo(`Generated mail ID: "${mailID}"`);

    const mail = `${name}.${role}.${mailID}@instuLearn.com`;

    await page.getByRole('link', { name: 'Register' }).click();

    await page.getByRole('textbox', { name: 'Email :' }).fill(mail);
    await page.locator('input[name="full_name"]').click();

    await page.locator('input[name="full_name"]').fill(name);

    await page.getByRole('textbox', { name: 'Password:', exact: true }).fill(password);

    await page.getByRole('textbox', { name: 'Retype Password:' }).fill(password);
    await page.getByRole('textbox', { name: 'Retype Password:' }).fill(password);

    // await page.getByText('I agree with terms & rules').click({ force: true });
    await page.getByRole('checkbox', { name: 'I agree with terms & rules' }).check({ force: true });

    await page.getByRole('button', { name: 'Signup' }).click();

    LoggerHelper.logInfo(`Successfully registered a student account with email: "${mail}"`);

    AccountStorageHelper.saveAccount(
        role,
        name,
        mail,
        password,
    );

    await page.pause();

});

test('Dashboard Elements Visibility Test', async ({ page }) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    await page.getByRole('link', { name: 'Login' }).click();
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the site logo is visible.');

    await page.getByRole('textbox', { name: 'Email:' }).fill('ahmet.student.954718@instuLearn.com');
    await page.getByRole('textbox', { name: 'Password:' }).click();

    await page.getByRole('textbox', { name: 'Password:' }).fill('Query.2026!');
    await page.getByRole('button', { name: 'Login' }).click();

    LoggerHelper.logInfo('Successfully clicked the Login button.');

});