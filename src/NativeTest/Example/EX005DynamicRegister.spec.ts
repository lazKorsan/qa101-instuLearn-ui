import {test, expect} from '@playwright/test';
import {AccountStorageHelper} from "../../utils/AccountStorageHelper";

test('EX005DynamicRegister TC01', async ({page}) => {

    // mail adresi dinamik olmali,
    // kullanici turu dinamik olmali
    const descriptionStudentRole = 'Student';
    const descriptionTeacherRole = 'Instructor';
    const descriptionOrganizationRole = 'Organization';
    let role = '';

    const minValue = 111111;
    const maxValue = 999999;
    const mailID = Math.floor(Math.random() * (maxValue - minValue)) + minValue;
    console.log('Benzersiz mail ID si : ', mailID);


    // anaSAYFA
    const url = process.env.BASE_URL!;
    await page.goto(url);


    // REGİSTERbUTTON
    await page.getByRole('link', {name: 'Register'}).click();


    const userTypeIndex = Math.floor(Math.random() * 100) + 1;
    console.log('Kullanici icin olusturulan index degeri: ', userTypeIndex);

    if (userTypeIndex <= 40) {

        role = descriptionStudentRole;
        console.log('Ramdomly olusan kullanici tipi:', role);

    } else if (userTypeIndex <= 90) {

        role = descriptionTeacherRole;
        console.log('Ramdomly olusan kullanici tipi:', role);
        await page.getByText('Instructor', {exact: true}).click();

    } else {
        role = descriptionOrganizationRole;
        console.log('Ramdomly olusan kullanici tipi:', role);
        await page.getByText('Organization').click();
    }

    const name = process.env.NAME!;

    const mail = `${name}.${role}.${mailID}@instuLearn.com`;
    console.log('Test icin uretilen mail adresi: ', mail);


    await page.getByRole('textbox', {name: 'Email :'}).fill(mail);

    await page.getByRole('textbox').nth(2).fill(name);


    const password = process.env.PASSWORD!;
    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

    await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);


    await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});
    await page.getByRole('button', {name: 'Signup'}).click();

    if (userTypeIndex <= 40) {

        await expect(page.getByRole('link', { name: 'Become instructor' })).toBeVisible();
        console.log('Become instructor butonu gorunur')


    } else if (userTypeIndex <= 90) {

        await expect(page.getByRole('link', { name: 'Create a new course' })).toBeVisible();
        console.log('Create a new course butonu gorunur')

    } else {
        await expect(page.getByRole('link', { name: 'Create a new course' })).toBeVisible();
        console.log('Create a new course butonu gorunur')
    }



    AccountStorageHelper.saveAccount(
        role,
        name,
        mail,
        password
    );




});