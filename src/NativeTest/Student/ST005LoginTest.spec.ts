import {test, expect} from '@playwright/test';
import {LoggerHelper} from "../../utils/LoggerHelper";


test('ST004LoginTestTC01- Login Page Elementleri gorunurluk testi', async ({page}) => {

    LoggerHelper.logInfo('Student kullanicisi login sayfasina gider');
    await page.goto(process.env.BASE_URL!); //

    LoggerHelper.logInfo('Student kullanicisi site logo elementinin gorunurlugu dogrular');
    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();

    LoggerHelper.logInfo('Student kullanicisi login link elementinin gorunurlugu dogrular');
    await expect(page.getByRole('link', {name: 'Login'})).toBeVisible();

    await page.getByRole('link', {name: 'Login'}).click();

    await expect(page.getByRole('img', {name: 'Login'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisis"Login IMG" elementinin gorunurlugu dogrular');

    await expect(page.getByText('Log in to your account Email')).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Login Form" elementinin gorunurlugu dogrular');

    LoggerHelper.logInfo('Student kullanicisi email alani elementinin gorunurlugu dogrular');
    await expect(page.getByRole('textbox', {name: 'Email:'})).toBeVisible();

    LoggerHelper.logInfo('Student kullanicisi sifre alani elementinin gorunurlugu dogrular');
    await expect(page.getByRole('textbox', {name: 'Password:'})).toBeVisible();

    await expect(page.getByRole('link', {name: 'Forgot your password?'})).toBeVisible();

    LoggerHelper.logInfo('Student kullanicisi login buton elementinin gorunurlugu dogrular');
    await expect(page.getByRole('button', {name: 'Login'})).toBeVisible();
});
test('ST004LoginTestTC02- Pozitive Login Testi', async ({page}) => {

    LoggerHelper.logInfo('Student kullanicisi ana sayfaya gider');
    await page.goto(process.env.BASE_URL!);
    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();

    LoggerHelper.logInfo('Student kullanicisi login linkine tiklanir');
    await page.getByRole('link', {name: 'Login'}).click();

    LoggerHelper.logInfo('Student kullanicisi email alani doldurulur');
    await page.getByRole('textbox', {name: 'Email:'}).fill(process.env.MAIL!);

    LoggerHelper.logInfo('Student kullanicisi sifre alani doldurulur');
    await page.getByRole('textbox', {name: 'Password:'}).fill(process.env.PASSWORD!);

    LoggerHelper.logInfo('Student kullanicisi login butonuna tiklanir');
    await page.getByRole('button', {name: 'Login'}).click();

    LoggerHelper.logInfo('Student kullanicisi panel sayfasina yonlendirme dogrular');
    await expect(page).toHaveURL(/panel/);
});


test('ST004LoginTestTC03- Negative Login Testi -->Hatali Mail', async ({page}) => {
    await page.goto(process.env.BASE_URL!);

    await page.getByRole('link', {name: 'Login'}).click();

    await page.getByRole('textbox', {name: 'Email:'}).click();
    await page.getByRole('textbox', {name: 'Email:'}).fill('ahmet434343434@instulearn.com');

    await page.getByRole('textbox', {name: 'Password:'}).fill('Query.2026!');
    await page.getByRole('button', {name: 'Login'}).click();
    await expect(page.getByText('The selected email is invalid.')).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "The selected email is invalid." yazi elementinin gorunurlugu ile giris yapilamadigini dogrular');
});


test('ST004LoginTestTC04- Negative Login Testi -->Hatali Password', async ({page}) => {
    await page.goto(process.env.BASE_URL!);

    await page.getByRole('link', {name: 'Login'}).click();


    await page.getByRole('textbox', {name: 'Email:'}).fill('ahmet486@instuLearn.com');

    await page.getByRole('textbox', {name: 'Password:'}).fill('Quuuery.2026!');
    await page.getByRole('button', {name: 'Login'}).click();
    await expect(page.getByText('The password or username is')).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "The password or username is invalid" yazi elementinin gorunurlugu ile giris yapilamadigini dogrular');

});





