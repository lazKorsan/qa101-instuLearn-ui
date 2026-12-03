
import {test, expect} from '@playwright/test';
import * as dotenv from 'dotenv';
import {LoggerHelper} from "../../utils/LoggerHelper";

dotenv.config();

test('DB001HomePageTest TC01', async ({page}) => {

    // Dashboard kullanicisi site anaSayfasina gider
    const url = process.env.BASE_URL!;
    const response = await page.goto(url);

    // Sayfanin basariyla yuklendigini dogrular (HTTP 200)
    expect(response?.status()).toBe(200);

    // Ana sayfa URL'inde oldugunu dogrular
    await expect(page).toHaveURL(url);

    LoggerHelper.logInfo(`Dashboard kullanicisi "${url}" anasayfasina erisebildigini dogrular`);
});

test('DB001HomePageTest TC02', async ({page}) => {

    // Dashboard kullanicisi site anaSayfasina gider
    await page.goto(process.env.BASE_URL!);

    // Title'in "Home | InstuLearn" oldugunu dogrular
    await expect(page).toHaveTitle('Home | InstuLearn');

    LoggerHelper.logInfo(`Dashboard kullanicisi title'in "Home | InstuLearn" oldugunu dogrular`);
});