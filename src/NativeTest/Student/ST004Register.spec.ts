import {test, expect} from '@playwright/test';
import {LoggerHelper} from "../../utils/LoggerHelper";
import {ReusableMethods} from "../../utils/ReusableMethods";
import {AccountStorageHelper} from "../../utils/AccountStorageHelper";

test('ST004RegisterTC01- Register Form Elementlerinin gorunurluk testi', async ({page}) => {
    await page.goto(process.env.BASE_URL!); //

    await page.getByRole('link', {name: 'Register'}).click();
    await expect(page.getByRole('img', {name: 'Login'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi register sayfasinda  "Resim" elementinin gorunurlugunu dogrular');

    await expect(page.getByText('Signup Account type Student')).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Reigister Formu" gornurlugunu dogrular');

    await expect(page.getByRole('button', {name: 'Signup'})).toBeVisible();
    LoggerHelper.logInfo('Student Kullanicisi "Submit" butonun gornurlugunu dogruar');

    await expect(page.getByText('Student', {exact: true})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Student" Butonun gorunurlugunu dogruar ');

    await expect(page.getByText('Instructor', {exact: true})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Instructor" Butonun gorunurlugunu dogruar ');

    await expect(page.getByText('Organization')).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Organization" Butonun gorunurlugunu dogruar ');

    await expect(page.getByRole('textbox', {name: 'Email :'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Email" kutusunun gorunurlugunu dogruar ');

    await expect(page.getByRole('textbox').nth(2)).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Full Name" kutusunun gorunurlugunu dogruar ');

    await expect(page.getByRole('textbox', {name: 'Password:', exact: true})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Password" kutusunun gorunurlugunu dogruar ');

    await expect(page.getByRole('textbox', {name: 'Retype Password:'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Retype Password:" kutusunun gorunurlugunu dogruar ');

    await expect(page.getByText('I agree with terms & rules')).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "I agree with terms & rules" checkBox gorunurlugunu dogrular ');

    await expect(page.getByRole('link', {name: 'Login'}).first()).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Login" Butonun gorunurlugunu dogruar ');

    await page.getByRole('link', {name: 'Login'}).first().click();
    LoggerHelper.logInfo('Student kullanicisi "Login" Butonun gorunurlugunu dogruar ');

    const methods = new ReusableMethods(page);
    await methods.verifyUrl('login');

});


test('ST004RegisterTC02- Student Pozitive Register', async ({page}) => {
    await page.goto(process.env.BASE_URL!);


    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();


    await page.getByRole('link', {name: 'Register'}).click();

    const mailID=Math.floor((Math.random()* (999999-111111))+111111);
    LoggerHelper.logInfo(`Register testi için uretilen mailID : ${mailID}`);
    const name=process.env.NAME!;
    const role='student';
    const dynamicStudentMail=`${name}.${role}.${mailID}@instuLearn.com`;
    LoggerHelper.logInfo(`Register testi icin uretilen dinamikMailAdresi: ${dynamicStudentMail}`);


    await page.getByRole('textbox', {name: 'Email :'}).fill(dynamicStudentMail);

    await page.getByRole('textbox').nth(2).fill(name);

    const password=process.env.PASSWORD!;
    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

    await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

    await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});
    await page.getByRole('button', {name: 'Signup'}).click();

    await expect(page.getByRole('link', { name: 'Become instructor' })).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Became instructor" butonu gorunurlugunu dogruar ');

    AccountStorageHelper.saveAccount(
        role,
        name,
        dynamicStudentMail,
        password,
    );

    LoggerHelper.logInfo('Student kullanicisi dimaik test verilerini kayit defterine isler');
});
test('ST004RegisterTC03- Student Negative Register --> Hatalı Mail', async ({page}) => {
    await page.goto(process.env.BASE_URL!);


    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();


    await page.getByRole('link', {name: 'Register'}).click();

    const mailID=Math.floor((Math.random()* (999999-111111))+111111);
    LoggerHelper.logInfo(`Register testi için uretilen mailID : ${mailID}`);
    const name=process.env.NAME!;
    const role='student';
    const hataliMail=`${name}.${role}.${mailID}instuLearn.com`;
    LoggerHelper.logInfo(`Register testi icin uretilen dinamikMailAdresi: ${hataliMail}`);


    await page.getByRole('textbox', {name: 'Email :'}).fill(hataliMail);

    await page.getByRole('textbox').nth(2).fill(name);

    const password=process.env.PASSWORD!;
    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

    await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

    await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});
    await page.getByRole('button', {name: 'Signup'}).click();

    await expect(page.getByText('The email must be a valid')).toBeVisible();
    const errorEmailMesaj='The email must be a valid';
    LoggerHelper.logInfo(`Student kullancisi "${errorEmailMesaj}" gornurlugu ile hatali mail adresi ile kayt olunamadıgını dogrular`);




});
test('ST004RegisterTC04- Student Negative Register --> Hatali Password', async ({page}) => {
    await page.goto(process.env.BASE_URL!);


    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();


    await page.getByRole('link', {name: 'Register'}).click();

    const mailID=Math.floor((Math.random()* (999999-111111))+111111);
    LoggerHelper.logInfo(`Register testi için uretilen mailID : ${mailID}`);
    const name=process.env.NAME!;
    const role='student';
    const dynamicStudentMail=`${name}.${role}.${mailID}@instuLearn.com`;
    LoggerHelper.logInfo(`Register testi icin uretilen dinamikMailAdresi: ${dynamicStudentMail}`);


    await page.getByRole('textbox', {name: 'Email :'}).fill(dynamicStudentMail);

    await page.getByRole('textbox').nth(2).fill(name);

    const password='insti'
    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

    await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

    await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});
    await page.getByRole('button', {name: 'Signup'}).click();

    await expect(page.getByText('The password must be at least')).toBeVisible();
    const errorPasswordMesaj='The password must be at least';

    LoggerHelper.logInfo(`Student kullanicisi "${errorPasswordMesaj}" yazi elementi gornurulugu ile hatali password ile giris yapilamadigini dogrular`)


});





































