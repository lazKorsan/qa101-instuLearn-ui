import {test, expect} from '@playwright/test';
import {LoggerHelper} from "../../utils/LoggerHelper";
import {StudentPage} from "../../pages/StudentPage";


test('Dashboard Elementleri Gorunurluk Testi', async ({page}) => {
    test.setTimeout(60000);

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const studentPage = new StudentPage(page);

    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;

    const mail = await studentPage.stStudentRegister(
        name,
        password,
    );

    // backend den donen yanitin gelmesini bekle
    await page.waitForTimeout(3000);
    const cartNumber = '4242 4242 4242 42422';
    const expirationDate = '12/35';
    const cvcNumber = '321';

    //

    // anaSayfa Courses Buton
    await expect(page.getByRole('link', {name: 'Courses', exact: true})).toBeVisible();
    await page.getByRole('link', {name: 'Courses', exact: true}).click();

     // student kullanicisi "python" coursunu

    // searchBox
    await page.getByRole('textbox', {name: 'Search courses, instructors'}).fill('python');
    await page.getByRole('button', {name: 'Search'}).click();

    // ikinci python kursu
    await expect(page.getByRole('link', {name: 'Python'}).nth(2)).toBeVisible();
    await page.getByRole('link', {name: 'Python'}).nth(2).click();

    // addToCart Button
    await page.getByRole('button', {name: 'Add to Cart'}).highlight();
    await expect(page.getByRole('button', {name: 'Add to Cart'})).toBeVisible();

    await page.getByRole('button', {name: 'Add to Cart'}).click();

    // satinAlma butonu
    await page.getByRole('button', {name: 'Buy now!'}).highlight();
    await page.getByRole('button', {name: 'Buy now!'}).click();
    await page.getByRole('button', {name: 'Buy now!'}).hideHighlight();

    await page.waitForTimeout(3000);


    await page.getByRole('button', {name: '1'}).highlight();

    await page.locator('.rounded-sm > img').first().click({force: true});

    await page.getByRole('button', {name: 'Start Payment'}).click();
    await page.waitForTimeout(3000);

    await expect(page.getByRole('group', {name: 'Choose currency'})).toBeVisible();

    // student kullanicisi "python" course satin alir
    // emailBox
    await page.getByRole('textbox', {name: 'Email'}).fill(mail);
    // cartNumber
    await page.getByRole('textbox', {name: 'Card number'}).fill(cartNumber); // todo ???

    // sonTarih
    await page.getByRole('textbox', {name: 'Expiration'}).fill(expirationDate);

    // cvc box
    await page.getByRole('textbox', {name: 'Credit or debit card CVC/CVV'}).fill(cvcNumber);

    // cartHolder
    await page.getByRole('textbox', {name: 'Cardholder name'}).fill(name);

    // odemeBitirmeAdimi
    await page.getByTestId('hosted-payment-submit-button').click();
    await page.waitForTimeout(6000);

    await page.goto('https://qa.instulearn.com/panel');


    await page.getByRole('button', {name: 'Courses'}).click();
    await expect(page.getByRole('link', {name: 'My purchases'})).toBeVisible();
    await page.getByRole('link', {name: 'My purchases'}).click();
    await expect(page.getByRole('button', {name: '2'})).toBeVisible();
    await expect(page.getByRole('link', {name: 'Python Expire Date 28 Aug'})).toBeVisible();




});
