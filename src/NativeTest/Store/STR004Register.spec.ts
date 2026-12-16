import {expect, test} from "@playwright/test";
import {LoggerHelper} from "../../utils/LoggerHelper";
import {ReusableMethods} from "../../utils/ReusableMethods";
import {AccountStorageHelper} from "../../utils/AccountStorageHelper";


test('STR004RegisterTC01 - Register Form Elements Visibility Test', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    await page.getByRole('link', { name: 'Register' }).click();
    await expect(page.getByRole('img', { name: 'Login' })).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the image element is visible on the registration page.');

    await expect(page.getByText('Signup Account type Student')).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the registration form is visible.');

    await expect(page.getByRole('button', { name: 'Signup' })).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the Submit button is visible.');

    await expect(page.getByText('Student', { exact: true })).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the "Student" button is visible.');

    await expect(page.getByText('Instructor', { exact: true })).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the "Instructor" button is visible.');

    await expect(page.getByText('Organization')).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the "Organization" button is visible.');

    await expect(page.getByRole('textbox', { name: 'Email :' })).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the "Email" input field is visible.');

    await expect(page.getByRole('textbox').nth(2)).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the "Full Name" input field is visible.');

    await expect(page.getByRole('textbox', { name: 'Password:', exact: true })).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the "Password" input field is visible.');

    await expect(page.getByRole('textbox', { name: 'Retype Password:' })).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the "Retype Password" input field is visible.');

    await expect(page.getByText('I agree with terms & rules')).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the "I agree with terms & rules" checkbox is visible.');

    await expect(page.getByRole('link', { name: 'Login' }).first()).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the "Login" link is visible.');

    await page.getByRole('link', { name: 'Login' }).first().click();
    LoggerHelper.logInfo('Successfully clicked the "Login" link.');

    const methods = new ReusableMethods(page);
    await methods.verifyUrl('login');
});


test('STR004RegisterTC02 - Student Positive Registration', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();

    await page.getByRole('link', { name: 'Register' }).click();

    const mailID = Math.floor((Math.random() * (999999 - 111111)) + 111111);
    LoggerHelper.logInfo(`Generated email ID for registration test: ${mailID}`);

    const name = process.env.NAME!;
    const role = 'student';
    const dynamicStudentMail = `${name}.${role}.${mailID}@instuLearn.com`;
    LoggerHelper.logInfo(`Generated dynamic email address for registration test: ${dynamicStudentMail}`);

    await page.getByRole('textbox', { name: 'Email :' }).fill(dynamicStudentMail);

    await page.getByRole('textbox').nth(2).fill(name);

    const password = process.env.PASSWORD!;
    await page.getByRole('textbox', { name: 'Password:', exact: true }).fill(password);

    await page.getByRole('textbox', { name: 'Retype Password:' }).fill(password);

    await page.getByRole('checkbox', { name: 'I agree with terms & rules' }).check({ force: true });
    await page.getByRole('button', { name: 'Signup' }).click();

    await expect(page.getByRole('link', { name: 'Become instructor' })).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the "Become an Instructor" button is visible.');

    AccountStorageHelper.saveAccount(
        role,
        name,
        dynamicStudentMail,
        password,
    );

    LoggerHelper.logInfo('Successfully saved the dynamic test data to the account registry.');
});

test('STR004RegisterTC03 - Student Negative Registration - Invalid Email', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();

    await page.getByRole('link', { name: 'Register' }).click();

    const mailID = Math.floor((Math.random() * (999999 - 111111)) + 111111);
    LoggerHelper.logInfo(`Generated email ID for registration test: ${mailID}`);

    const name = process.env.NAME!;
    const role = 'student';
    const invalidEmail = `${name}.${role}.${mailID}instuLearn.com`;
    LoggerHelper.logInfo(`Generated invalid email address for registration test: ${invalidEmail}`);

    await page.getByRole('textbox', { name: 'Email :' }).fill(invalidEmail);

    await page.getByRole('textbox').nth(2).fill(name);

    const password = process.env.PASSWORD!;
    await page.getByRole('textbox', { name: 'Password:', exact: true }).fill(password);

    await page.getByRole('textbox', { name: 'Retype Password:' }).fill(password);

    await page.getByRole('checkbox', { name: 'I agree with terms & rules' }).check({ force: true });
    await page.getByRole('button', { name: 'Signup' }).click();

    await expect(page.getByText('The email must be a valid')).toBeVisible();
    const errorEmailMessage = 'The email must be a valid';
    LoggerHelper.logInfo(`Successfully verified that registration with an invalid email address was rejected and the "${errorEmailMessage}" message is visible.`);
});

test('ST004RegisterTC04 - Student Negative Registration - Invalid Password', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();

    await page.getByRole('link', { name: 'Register' }).click();

    const mailID = Math.floor((Math.random() * (999999 - 111111)) + 111111);
    LoggerHelper.logInfo(`Generated email ID for registration test: ${mailID}`);

    const name = process.env.NAME!;
    const role = 'student';
    const dynamicStudentMail = `${name}.${role}.${mailID}@instuLearn.com`;
    LoggerHelper.logInfo(`Generated dynamic email address for registration test: ${dynamicStudentMail}`);

    await page.getByRole('textbox', { name: 'Email :' }).fill(dynamicStudentMail);

    await page.getByRole('textbox').nth(2).fill(name);

    const password = 'insti';
    await page.getByRole('textbox', { name: 'Password:', exact: true }).fill(password);

    await page.getByRole('textbox', { name: 'Retype Password:' }).fill(password);

    await page.getByRole('checkbox', { name: 'I agree with terms & rules' }).check({ force: true });
    await page.getByRole('button', { name: 'Signup' }).click();

    await expect(page.getByText('The password must be at least')).toBeVisible();
    const errorPasswordMessage = 'The password must be at least';

    LoggerHelper.logInfo(`Successfully verified that registration with an invalid password was rejected and the "${errorPasswordMessage}" message is visible.`);
});