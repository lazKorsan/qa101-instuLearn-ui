import {test, expect} from '@playwright/test';
import * as dotenv from 'dotenv';
import {ExamplePage} from "../../pages/ExamplePage";
import {LoggerHelper} from "../../utils/LoggerHelper";

dotenv.config();

test('EX005LoginTest TC01', async ({page}) => {

    // Example kullanicisi site anaSayfasina gider
    const url = process.env.BASE_URL!;  // Example kullanicisi envirment dosyasindan BASE_URL degerini alir
    await page.goto(url);
    LoggerHelper.logInfo(`Example kullanicisi "${url}" sayfasina gider`);

    // Example kullanicisi LoginButton a basar
    await page.getByRole('link', {name: 'Login'}).click();

    // Example kullanicisi mailBox kutusuna mail adresi girer
    const mail = process.env.MAIL!;
    await page.getByRole('textbox', {name: 'Email:'}).fill(mail);

    // Example kullanicisi passwordBox kutuusuna password degerini girer
    const password = process.env.PASSWORD!;
    await page.getByRole('textbox', {name: 'Password:'}).fill(password);

    // Example kullanicisi submitButtuna tiklar
    await page.getByRole('button', {name: 'Login'}).click();

    const

    // Example kullanicisi panel sayfasinda oldugunu dogrular
    await expect(page).toHaveURL(/panel/);
});

test('EX005LoginTest TC02', async ({page}) => {

    // Example kullanicisi site anaSayfasina gider
    const url = process.env.BASE_URL!;
    await page.goto(url);

    // .env dosyasindan mail ve password degerlerinin alinmasi
    const mail = process.env.MAIL!;
    const password = process.env.PASSWORD!;

    // examplePage sayfasinin cagirilmasi
    const examplePage = new ExamplePage(page);

    // async<<==>> await !!!
    await examplePage.exLoginWithMethod(mail, password);


    // Example kullanicisi panel sayfasinda oldugunu dogrular
    await expect(page).toHaveURL(/panel/);

    LoggerHelper.logInfo(`Example kullanicisi "panel" sayfasinda oldugunu dogrular`);
});

test('EX005LoginTest TC03', async ({page}) => {

    // Example kullanicisi site anaSayfasina gider
    const url = process.env.BASE_URL!;
    await page.goto(url);

    const examplePage = new ExamplePage(page);
    await examplePage.getElementByName('Login').click();
    await examplePage.getElementByName('Email').fill(process.env.MAIL!);
    await examplePage.getElementByName('Password').fill(process.env.PASSWORD!);
    await examplePage.getElementByName('Submit').click();


    // Example kullanicisi panel sayfasinda oldugunu dogrularlar
    await expect(page).toHaveURL(/panel/);

    LoggerHelper.logInfo(`Example kullanicisi "panel" sayfasinda oldugunu dogrular`);
});

