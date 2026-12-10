import {test, expect} from '@playwright/test';

import {LoggerHelper} from "../../utils/LoggerHelper";
import {AccountStorageHelper} from "../../utils/AccountStorageHelper";


test('ST004StudentRegister Testi Yalin Gunluk Kullanım icin', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const role = 'student';
    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;

    const mailID = Math.floor(Math.random() * 999999 - 111111) + 111111;
    LoggerHelper.logInfo(`mailID--> "${mailID}"` )
    const mail = `${name}.${role}.${mailID}@instuLearn.com`;

    await page.getByRole('link', {name: 'Register'}).click();



    await page.getByRole('textbox', {name: 'Email :'}).fill(mail);
    await page.locator('input[name="full_name"]').click();

    await page.locator('input[name="full_name"]').fill(name);

    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

    await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

    await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);
   // await page.getByText('I agree with terms & rules').click({force: true});
     await page.getByRole('checkbox', { name: 'I agree with terms & rules' }).check({force: true});
    await page.getByRole('button', {name: 'Signup'}).click();



    AccountStorageHelper.saveAccount(
        role,
        name,
        mail,
        password,
    )

    await page.pause();




});



test('Dashboard Elementleri Gorunurluk Testi', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    await page.getByRole('link', { name: 'Login' }).click();
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();

    await page.getByRole('textbox', { name: 'Email:' }).fill('ahmet.student.954718@instuLearn.com');
    await page.getByRole('textbox', { name: 'Password:' }).click();

    await page.getByRole('textbox', { name: 'Password:' }).fill('Query.2026!');
    await page.getByRole('button', { name: 'Login' }).click();









});

//  await page.getByRole('link', { name: 'Dashboard' }).click();
//   await expect(page.getByRole('button', { name: 'Financial' })).toBeVisible();
//   await page.getByRole('button', { name: 'Financial' }).click();
//   await expect(page.getByRole('link', { name: 'Financial summary' })).toBeVisible();
//   await expect(page.getByRole('link', { name: 'Payout' })).toBeVisible();
//   await expect(page.locator('#financialCollapse').getByRole('link', { name: 'Charge account' })).toBeVisible();
//   await expect(page.getByRole('link', { name: 'Subscribe' })).toBeVisible();

