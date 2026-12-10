import {expect, test} from "@playwright/test";
import {LoggerHelper} from "../../utils/LoggerHelper";
import {stBoxLog, stButtonLog, stTextLog, StudentPage, stUrlLog} from "../../pages/StudentPage";
import {AccountStorageHelper} from "../../utils/AccountStorageHelper";
import path from "path";

const mail = 'ahmet.student.954718@instuLearn.com';
const password = 'Query.2026!';
const chargeAmount = '2000000';
const cardNumber = '4242 4242 4242 4242';
const cvc = '321';
const expireDate = '1235';
const holderName = 'ahmet';
const finacialButton = 'Financial';
const financialSummaryButton = 'Financial summary';
const payOutButton = 'Pay Out';
const subscribeButton = 'Subscribe';
const chargeAccountButton = 'Charge Account';


test('ST045ChargeAmountTC01--> "Financial" ,"Financial summary", "Payout", "Subscribe" butonlarının gorunurluk testi   ', async ({page}) => {
    const url = process.env.BASE_URL!;
    await page.goto(url);

    const role = 'student';
    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;

    const mailID = Math.floor(Math.random() * 999999 - 111111) + 111111;
    LoggerHelper.logInfo(`mailID--> "${mailID}"`)
    const mail = `${name}.${role}.${mailID}@instuLearn.com`;

    await page.getByRole('link', {name: 'Register'}).click();


    await page.getByRole('textbox', {name: 'Email :'}).fill(mail);
    await page.locator('input[name="full_name"]').click();

    await page.locator('input[name="full_name"]').fill(name);

    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

    await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

    await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

    await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});
    await page.getByRole('button', {name: 'Signup'}).click();


    AccountStorageHelper.saveAccount(
        role,
        name,
        mail,
        password,
    );

    const profileButton = page.locator('//*[@class="font-16 user-name ml-10 text-dark-blue font-14"]');
    await profileButton.hover();
    await expect(profileButton).toBeVisible();
    await profileButton.highlight();
    await page.locator('//img[@src="/assets/default/img/icons/user_menu/dashboard.svg"]').click();

    await page.getByRole('button', {name: 'Financial'}).highlight();
    await expect(page.getByRole('button', {name: 'Financial'})).toBeVisible();
    await expect(page.getByRole('button', {name: 'Financial'})).toBeEnabled();
    stButtonLog(finacialButton);
    await page.getByRole('button', {name: 'Financial'}).click();
    await page.getByRole('button', {name: 'Financial'}).hideHighlight();

    await page.getByRole('link', {name: 'Financial summary'}).highlight();
    await expect(page.getByRole('link', {name: 'Financial summary'})).toBeVisible();
    await expect(page.getByRole('link', {name: 'Financial summary'})).toBeEnabled();
    stButtonLog(financialSummaryButton);
    await page.getByRole('link', {name: 'Financial summary'}).hideHighlight();

    await page.getByRole('link', {name: 'Payout'}).highlight();
    await expect(page.getByRole('link', {name: 'Payout'})).toBeVisible();
    await expect(page.getByRole('link', {name: 'Payout'})).toBeEnabled();
    stButtonLog(payOutButton);
    await page.getByRole('link', {name: 'Payout'}).hideHighlight();

    await page.locator('#financialCollapse').getByRole('link', {name: 'Charge account'}).highlight();
    await expect(page.locator('#financialCollapse').getByRole('link', {name: 'Charge account'})).toBeVisible();
    await expect(page.locator('#financialCollapse').getByRole('link', {name: 'Charge account'})).toBeEnabled();
    stButtonLog(chargeAccountButton);
    await page.locator('#financialCollapse').getByRole('link', {name: 'Charge account'}).hideHighlight();

    await page.getByRole('link', {name: 'Subscribe'}).highlight();
    await expect(page.getByRole('link', {name: 'Subscribe'})).toBeVisible();
    await expect(page.getByRole('link', {name: 'Subscribe'})).toBeEnabled();
    stButtonLog(subscribeButton);
    await page.getByRole('link', {name: 'Subscribe'}).hideHighlight();


})

test('STO45ChargeAmountTC02 --> Financial Summary', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const studentPage = new StudentPage(page);
    await studentPage.stLoginWithMethod(mail, password);

    await page.getByRole('button', {name: 'Financial'}).click();

    await page.getByRole('link', {name: 'Financial summary'}).click();

    await expect(page).toHaveURL(/summary/);
    stUrlLog('summary');


    const table = page.locator('div').filter({hasText: 'Title Description Amount ($)'}).nth(3);
    const headers = await table.getByRole('columnheader').allInnerTexts();

    const rows = await table.getByRole('row').all();
    const tableSummary: Record<string, string>[] = [];

    for (const row of rows.slice(1)) {
        const cells = await row.getByRole('cell').allInnerTexts();

        if (cells.length > 0) {
            // 1. Tip tanımını döngünün DIŞINDA yapıyoruz
            const rowData: Record<string, string> = {};

            headers.forEach((header, index) => {
                // 2. Döngünün İÇİNDE ise nesneye veriyi atıyoruz
                rowData[header.trim()] = cells[index]?.replace(/\n/g, ' ').trim() || '';
            });

            tableSummary.push(rowData);
        }
    }

    console.table(tableSummary);


    await expect(page.locator('div').filter({hasText: 'Title Description Amount ($)'}).nth(3)).toBeVisible();
    await expect(page.getByRole('columnheader', {name: 'Title'})).toBeVisible();
    await expect(page.getByRole('columnheader', {name: 'Description'})).toBeVisible();
    await expect(page.getByRole('columnheader', {name: 'Amount ($)'})).toBeVisible();
    await expect(page.getByRole('columnheader', {name: 'Creator'})).toBeVisible();
    await expect(page.getByRole('columnheader', {name: 'Date'})).toBeVisible();
    await expect(page.getByText('Charge account').nth(1)).toBeVisible();
    await expect(page.getByText('Charge account').nth(2)).toBeVisible();
    await expect(page.getByText('+').first()).toBeVisible();
    await expect(page.getByRole('cell', {name: 'Automatic'}).first()).toBeVisible();
    await expect(page.getByText('9 Dec').first()).toBeVisible();


})

test('ST045ChargeAmounttc03--> Payout Your identity and financial information...', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const studentPage = new StudentPage(page);
    await studentPage.stStudentRegister(
        process.env.NAME!,
        process.env.PASSWORD!
    );

    const profileButton = page.locator('//*[@class="font-16 user-name ml-10 text-dark-blue font-14"]');
    await profileButton.hover();
    await expect(profileButton).toBeVisible();
    await profileButton.highlight();
    await page.locator('//img[@src="/assets/default/img/icons/user_menu/dashboard.svg"]').click();

    await page.getByRole('button', {name: 'Financial'}).click();
    await expect(page.getByRole('link', {name: 'Payout'})).toBeVisible();
    stButtonLog(payOutButton);
    await page.getByRole('link', {name: 'Payout'}).click();
    await expect(page.getByText('Your identity and financial')).toBeVisible();
    stTextLog('Your identity and financial');
    await page.getByRole('link', {name: 'settings', exact: true}).click();
    await page.getByRole('combobox').selectOption('5');


    const page1Promise = page.waitForEvent('popup');
    await page.locator('.input-group-text').first().dblclick();
    const page1 = await page1Promise;
    await page1.locator('.fab-button.fab-toggle').click();
    await page1.locator('#upload').click();
    await expect(page1.getByRole('dialog', {name: 'Upload File(s)'})).toBeVisible();
    await page1.getByText('Choose File(s)').click();

    const idScann = path.join(process.cwd(), 'assests', 'idScan.pdf');

    await page1.locator('input[type="file"]').setInputFiles(idScann);
    await expect(page1.getByRole('img', {name: 'Check'})).toBeVisible();
    await page1.locator('#uploadModal').getByText('Close').click();
    await page1.locator('a').filter({hasText: 'idScan.pdf'}).click();
    await page1.locator('#actions').getByText('Confirm').click();
    const page2Promise = page.waitForEvent('popup');
    await page.locator('div:nth-child(4) > .input-group > .input-group-prepend > .input-group-text').dblclick();
    const page2 = await page2Promise;
    await page2.locator('.fab-button.fab-toggle').click();
    await page2.locator('#upload').click();
    await expect(page2.getByRole('dialog', {name: 'Upload File(s)'})).toBeVisible();
    await page2.getByText('Choose File(s)').click();

    const accountInfo = path.join(process.cwd(), 'assests', 'accountInfo.pdf');

    await page2.locator('input[type="file"]').setInputFiles(accountInfo);
    await expect(page2.getByRole('img', {name: 'Check'})).toBeVisible();
    await page2.locator('#uploadModal').getByText('Close').click();
    await page2.locator('a').filter({hasText: 'accountInfo.pdf'}).click();
    await page2.locator('#actions').getByText('Confirm').click();
    await page.locator('input[name="address"]').click();
    await page.locator('input[name="address"]').fill('moon');
    await expect(page.getByRole('button', {name: 'Save'})).toBeVisible();
    stButtonLog('Save');
    await page.getByRole('button', {name: 'Save'}).click();


});

test('ST045ChargeAmounttc04--> Payout Delete Account', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const studentPage = new StudentPage(page);
    await studentPage.stStudentRegister(
        process.env.NAME!,
        process.env.PASSWORD!
    );

    const profileButton = page.locator('//*[@class="font-16 user-name ml-10 text-dark-blue font-14"]');
    await profileButton.hover();
    await expect(profileButton).toBeVisible();
    await profileButton.highlight();
    await page.locator('//img[@src="/assets/default/img/icons/user_menu/dashboard.svg"]').click();

    await page.getByRole('button', {name: 'Financial'}).click();
    await expect(page.getByRole('link', {name: 'Payout'})).toBeVisible();
    stButtonLog('Payout');
    await page.getByRole('link', {name: 'Payout'}).click();

    await page.getByRole('link', {name: 'settings', exact: true}).click();
    await expect(page.getByRole('link', {name: 'Delete account'})).toBeVisible();
    await page.getByRole('link', {name: 'Delete account'}).click();
    await expect(page.getByRole('button', {name: 'Yes, I confirm!'})).toBeVisible({timeout: 15000});
    await page.getByRole('button', {name: 'Yes, I confirm!'}).click();
    await expect(page.getByRole('heading', {name: 'Request done successfully!'})).toBeVisible({timeout: 15000});
    LoggerHelper.logInfo('Student kullanicisi "Request done successfully!" mesaji le hesabin silindigini dogrular');


});
test('ST045ChargeAmounttc05--> Payout Subscription t', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const studentPage = new StudentPage(page);
    await studentPage.stStudentRegister(
        process.env.NAME!,
        process.env.PASSWORD!
    );

    const profileButton = page.locator('//*[@class="font-16 user-name ml-10 text-dark-blue font-14"]');
    await profileButton.hover();
    await expect(profileButton).toBeVisible();

    await page.locator('//img[@src="/assets/default/img/icons/user_menu/dashboard.svg"]').click();

    await page.getByRole('button', {name: 'Financial'}).click();

    await page.getByRole('link', {name: 'Subscribe'}).click();


    await expect(page.getByRole('heading', {name: 'You don\'t have any active'})).toBeVisible();


    const subscriptionsPlans = [
        'Bronze',
        'Gold',
        'Silver'
    ];



    const randomIndex = Math.floor(Math.random() * subscriptionsPlans.length)+1;
    LoggerHelper.logInfo('Uretilen baglayici sayi degeri: ' + randomIndex);

    if (randomIndex == 1) {
        LoggerHelper.logInfo('Secilecek uyelik turu "Bronze"');
        await expect(page.locator('(//button[@class="btn btn-primary btn-block"])[1]')).toBeVisible();
        await page.locator('(//button[@class="btn btn-primary btn-block"])[1]').click();
        await expect(page.getByText('$22 for 1 items')).toBeVisible();
        LoggerHelper.logInfo('Student kullanicisi "$22 for 1 items" yazi elementinin gorunurlugu ile Bronze secenegini dogrular')

    } else if (randomIndex == 2) {
        LoggerHelper.logInfo('Secilecek uyelik turu "Gold" ');
        await expect(page.locator('(//button[@class="btn btn-primary btn-block"])[2]')).toBeVisible();
        await page.locator('(//button[@class="btn btn-primary btn-block"])[2]').click();
        await expect(page.getByText('$110 for 1 items')).toBeVisible();
        LoggerHelper.logInfo('Student kullanicisi "$110 for 1 items" yazi elementinin gornurlugu ile Gold secimi dogrular')

    } else if (randomIndex == 3) {
        LoggerHelper.logInfo('Secilecek uyelik turu "Silver" ');
        await expect(page.locator('(//button[@class="btn btn-primary btn-block"])[3]')).toBeVisible();
        await page.locator('(//button[@class="btn btn-primary btn-block"])[3]').click();
        await expect(page.getByText('$55 for 1 items')).toBeVisible();
        LoggerHelper.logInfo('Student kullanicisi "$55 for 1 items" yazi elementinin gornurlugu ile Silver secimi dogrular')

    }


    await page.locator('label').filter({ hasText: 'Pay with Stripe' }).check({force: true});

    await page.getByRole('button', { name: 'Start Payment' }).click({force: true});



    await page.getByRole('textbox', { name: 'Email' }).fill('ahmet486@instuLearn.com');

    await page.getByRole('textbox', { name: 'Card number' }).fill('4242 4242 4242 42424');

    await page.getByRole('textbox', { name: 'Expiration' }).fill('12 / 35');

    await page.getByRole('textbox', { name: 'Credit or debit card CVC/CVV' }).fill('321');

    await page.getByRole('textbox', { name: 'Cardholder name' }).fill('Nihat');
    await page.getByTestId('hosted-payment-submit-button').click();

    await page.waitForURL(
        '**/payments/status',
        {timeout: 30000}
    );

    await expect(page.getByRole('heading', { name: 'Congratulations!' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'My Panel' })).toBeVisible();
    await page.getByRole('link', { name: 'My Panel' }).click();
    await expect(page.getByRole('button', { name: '3' })).toBeVisible();
    await page.getByRole('button', { name: 'Financial' }).click();

    await page.getByRole('link', { name: 'Subscribe' }).click();

    await expect(page.locator('(//*[@class="section-title"])[1]')).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "My active plan" yazi elementinin gorunurlugu ile plan olusturuldugunu dogrular')




});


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
    const studentPage = new StudentPage(page);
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