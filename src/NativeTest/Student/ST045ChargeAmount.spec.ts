import {expect, test} from "@playwright/test";
import {LoggerHelper} from "../../utils/LoggerHelper";
import {stBoxLog, stButtonLog, stTextLog, StudentPage, stUrlLog} from "../../pages/StudentPage";

const mail = 'ahmet.student.954718@instuLearn.com';
const password = 'Query.2026!';
const chargeAmount = '2000000';
const cardNumber = '4242 4242 4242 4242';
const cvc = '321';
const expireDate = '1235';
const holderName = 'ahmet';
test('ST045StudentChargeAmountTestTC01-', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    await page.getByRole('link', {name: 'Login'}).click();
    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();

    await page.getByRole('textbox', {name: 'Email:'}).fill(mail);
    await page.getByRole('textbox', {name: 'Password:'}).click();

    await page.getByRole('textbox', {name: 'Password:'}).fill(password);
    await page.getByRole('button', {name: 'Login'}).click();

    // dashBoard islemleri
    await expect(page.getByRole('button', {name: 'Financial'})).toBeVisible();
    await page.getByRole('button', {name: 'Financial'}).click();
    await expect(page.locator('#financialCollapse').getByRole('link', {name: 'Charge account'})).toBeVisible();
    await page.locator('#financialCollapse').getByRole('link', {name: 'Charge account'}).click();

    // todo fixme
    await expect(page.locator('.rounded-sm > img').first()).toBeVisible();
    //await page.locator('label').filter({ hasText: 'Pay with Stripe' }).click();
    await page.locator('label').filter({hasText: 'Pay with Stripe'}).check({force: true});

    await expect(page.getByRole('spinbutton', {name: 'Only numbers...'})).toBeVisible();
    await page.getByRole('spinbutton', {name: 'Only numbers...'}).fill(chargeAmount);

    await expect(page.getByRole('button', {name: 'Pay'})).toBeVisible();
    await page.getByRole('button', {name: 'Pay'}).click();


    await page.getByRole('textbox', {name: 'Email'}).fill(mail);

    await page.getByRole('textbox', {name: 'Card number'}).fill(cardNumber);

    await page.getByRole('textbox', {name: 'Expiration'}).fill(expireDate);

    await page.getByRole('textbox', {name: 'Credit or debit card CVC/CVV'}).fill(cvc);

    await page.getByRole('textbox', {name: 'Cardholder name'}).fill(holderName);

    await page.getByTestId('hosted-payment-submit-button').click();

    // donen yaniti bekle

    const targetUrl = 'https://qa.instulearn.com/payments/status';
    const maxRetries = 10;
    const delayMs = 2000;
    let reached = false;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        const currentUrl = page.url();

        if (currentUrl.includes('/payments/status')) {
            LoggerHelper.logInfo(`Ödeme durum sayfasına ulaşıldı (${attempt}. deneme): ${currentUrl}`);
            reached = true;
            break; // return DEĞİL, sadece döngüden çık
        }

        LoggerHelper.logInfo(`Sayfa henüz yönlenmedi (${attempt}/${maxRetries}). Mevcut URL: ${currentUrl}. ${delayMs / 1000} sn bekleniyor...`);

        if (attempt < maxRetries) {
            await page.waitForTimeout(delayMs);
        }
    }


    if (!reached) {
        throw new Error(
            `Ödeme sonrası ${maxRetries} denemede (${(maxRetries * delayMs) / 1000} sn) '${targetUrl}' sayfasına yönlenilemedi. Son URL: ${page.url()}`
        );
    }

    await expect(page.getByRole('heading', {name: 'Congratulations!'})).toBeVisible();
    stButtonLog('Congratulations!');
    await expect(page.getByRole('link', {name: 'My Panel'})).toBeVisible();
    stButtonLog('My Panel');
    await page.getByRole('link', {name: 'My Panel'}).click();

    await expect(page).toHaveURL(/panel/);
    stUrlLog('panel');

});
test('ST045StudentChargeAmountTestTC02-', async ({page}) => {

    // student kullanicisi anaSayfaya gider
    const url = process.env.BASE_URL!;
    await page.goto(url);

    // student kullanicisi siteye giris yapar
    await page.getByRole('link', {name: 'Login'}).click();


    await page.getByRole('textbox', {name: 'Email:'}).fill(mail);
    await page.getByRole('textbox', {name: 'Password:'}).click();

    await page.getByRole('textbox', {name: 'Password:'}).fill(password);
    await page.getByRole('button', {name: 'Login'}).click();

    // student kullanicisi charge amount formunu "chargeAmount" ve "mail" ve "cardNumber" ve "expireDate" ve "cvc" ve "holderName" bilgileri ile doldurur
    // dashBoard islemleri
    await expect(page.getByRole('button', {name: 'Financial'})).toBeVisible();
    stButtonLog('Financial')
    await page.getByRole('button', {name: 'Financial'}).click();
    await expect(page.locator('#financialCollapse').getByRole('link', {name: 'Charge account'})).toBeVisible();
    stButtonLog('Charge account');
    await page.locator('#financialCollapse').getByRole('link', {name: 'Charge account'}).click();


    await expect(page.locator('.rounded-sm > img').first()).toBeVisible();

    await page.locator('label').filter({hasText: 'Pay with Stripe'}).check({force: true});

    await expect(page.getByRole('spinbutton', {name: 'Only numbers...'})).toBeVisible();
    stBoxLog('Only numbers...');
    await page.getByRole('spinbutton', {name: 'Only numbers...'}).fill(chargeAmount);  // todo 1 miktar

    await expect(page.getByRole('button', {name: 'Pay'})).toBeVisible();
    stButtonLog('Pay');
    await page.getByRole('button', {name: 'Pay'}).click();


    await page.getByRole('textbox', {name: 'Email'}).fill(mail);  // todo 2 form mail

    await page.getByRole('textbox', {name: 'Card number'}).fill(cardNumber); //todo 3 form cardNumber

    await page.getByRole('textbox', {name: 'Expiration'}).fill(expireDate);//  todo 4 son kullanım

    await page.getByRole('textbox', {name: 'Credit or debit card CVC/CVV'}).fill(cvc); // todo 5 cvc number

    await page.getByRole('textbox', {name: 'Cardholder name'}).fill(holderName);  //todo 6 holderName

    await page.getByTestId('hosted-payment-submit-button').click();

    // donen yaniti bekle
    await page.waitForURL(
        '**/payments/status',
        {timeout: 20000}
    );


    await expect(page.getByRole('heading', {name: 'Congratulations!'})).toBeVisible();
    stButtonLog('Congratulations!');
    await expect(page.getByRole('link', {name: 'My Panel'})).toBeVisible();
    stButtonLog('My Panel');
    await page.getByRole('link', {name: 'My Panel'}).click();

    await expect(page).toHaveURL(/panel/);
    stUrlLog('panel');

    const totalAmountContainer = await page.locator('//*[@class="mt-5 d-block font-30 text-secondary"]');
    const totalAmount = await totalAmountContainer.innerText();
    console.dir(totalAmount);

    const cleanedAmount = totalAmount.replace(/[^0-9]/g, '');

    const numericAmount = Number(cleanedAmount);

    expect(numericAmount).toBe(2000);

    LoggerHelper.logInfo(`Student kullanicisi yatırlan tutarın "${chargeAmount}" oldugunu dogrular`);


});

test('ST045StudentChargeAmountTestTC03-', async ({page}) => {

    // student kullanicisi anaSayfaya gider
    const url = process.env.BASE_URL!;
    await page.goto(url);

    // student kullanicisi siteye giris yapar
    await page.getByRole('link', {name: 'Login'}).click();


    await page.getByRole('textbox', {name: 'Email:'}).fill(mail);
    await page.getByRole('textbox', {name: 'Password:'}).click();

    await page.getByRole('textbox', {name: 'Password:'}).fill(password);
    await page.getByRole('button', {name: 'Login'}).click();

    // student kullanicisi charge amount formunu "chargeAmount" ve "mail" ve "cardNumber" ve "expireDate" ve "cvc" ve "holderName" bilgileri ile doldurur
    // dashBoard islemleri
    const studentPage=new StudentPage(page);
    await studentPage.stChargeAmount(
        chargeAmount,
        mail,
        cardNumber,
        expireDate,
        cvc,
        holderName,
    );

    await expect(page.getByRole('heading', {name: 'Congratulations!'})).toBeVisible();
    stTextLog('Congratulations!');
    await expect(page.getByRole('link', {name: 'My Panel'})).toBeVisible();
    stButtonLog('My Panel');
    await page.getByRole('link', {name: 'My Panel'}).click();

    await expect(page).toHaveURL(/panel/);
    stUrlLog('panel');

    const totalAmountContainer = await page.locator('//*[@class="mt-5 d-block font-30 text-secondary"]');
    const totalAmount = await totalAmountContainer.innerText();
    console.dir(totalAmount);

    const cleanedAmount = totalAmount.replace(/[^0-9]/g, '');

    const numericAmount = Number(cleanedAmount);

    expect(numericAmount).toBe(2000);

    LoggerHelper.logInfo(`Student kullanicisi yatırlan tutarın "${chargeAmount}" oldugunu dogrular`);




});