import {test, expect} from '@playwright/test';
import {AccountStorageHelper} from "../../utils/AccountStorageHelper";

test('EX005DynamicRegister TC01', async ({page}) => {

    // mail adresi dinamik olmali,
    // kullanici turu dinamik olmali
    const descriptionStudentRole = 'Student';
    const descriptionTeacherRole = 'Instructor';
    const descriptionOrganizationRole = 'Organization';
    let role = '';

    // benzersiz bir mailID degeri uretiyoruz
    const minValue = 111111;
    const maxValue = 999999;
    const mailID = Math.floor(Math.random() * (maxValue - minValue)) + minValue;
    console.log('Benzersiz mail ID si : ', mailID);

    // anaSayfa
    const url = process.env.BASE_URL!;
    await page.goto(url);

    // registerButton
    await page.getByRole('link', {name: 'Register'}).click();

    // 1 ile 100 arasinda randomly degere baglı kullanici turu uretiyoruz.
    const userTypeIndex = Math.floor(Math.random() * 100) + 1;
    console.log('Kullanici turu icin olusturulan index degeri: ', userTypeIndex);

    if (userTypeIndex <= 40) {

        // student kullanici tipi icin tiklam yok
        role = descriptionStudentRole;
        console.log('Ramdomly olusan kullanici tipi:', role);

    } else if (userTypeIndex <= 90) {

        // instructor icin tiklama bu adimda
        role = descriptionTeacherRole;
        console.log('Ramdomly olusan kullanici tipi:', role);
        await page.getByText('Instructor', {exact: true}).click();

    } else {

        // organiztor icin tiklama bu adimda
        role = descriptionOrganizationRole;
        console.log('Ramdomly olusan kullanici tipi:', role);
        await page.getByText('Organization').click();
    }

    // .env dosyasindan NAME aliyoruz
    const name = process.env.NAME!;

    // mailID ve userTypeIndex degerleri ile mail adresi olusturuyoruz
    const mail = `${name}.${role}.${mailID}@instuLearn.com`;
    console.log('Test icin uretilen mail adresi: ', mail);

    // mailBox
    await page.getByRole('textbox', {name: 'Email :'}).fill(mail);

    // nameBox
    await page.getByRole('textbox').nth(2).fill(name);

    // .env dosyasından PASSWORD degerini aliyoruz
    const password = process.env.PASSWORD!;

    // passwordBox
    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

    // confirmPasswordBox
    await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

    // checkBox
    await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});

    // submitButton
    await page.getByRole('button', {name: 'Signup'}).click();

    // Kullanici turune gore gorunurluk test
    if (userTypeIndex <= 40) {

        await expect(page.getByRole('link', { name: 'Become instructor' })).toBeVisible();
        console.log('Become instructor butonu gorunur');

    } else if (userTypeIndex <= 90) {

        await expect(page.getByRole('link', { name: 'Create a new course' })).toBeVisible();
        console.log('Create a new course butonu gorunur');

    } else {
        await expect(page.getByRole('link', { name: 'Create a new course' })).toBeVisible();
        console.log('Create a new course butonu gorunur');
    }

    // kayt onaylandıktan sonra hesap bilgileri deftere kayt edilir.
    // Documents/accountStorage/registered_accounts.txt
    AccountStorageHelper.saveAccount(
        role,
        name,
        mail,
        password
    );






});