import {test, expect} from '@playwright/test';
import {StudentPage, stUrlLog} from "../../pages/StudentPage";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('Dashboard Elementleri Gorunurluk Testi', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const studentPage=new StudentPage(page);
    await studentPage.stLoginWithMethod(
        process.env.STUDENT_MAIL!,
        process.env.PASSWORD!,
    );
    await page.getByRole('link', { name: 'Home' }).click();
    await expect(page.getByRole('figure', { name: 'Ömer Türkkan Ömer Türkkan IT' }).first()).toBeVisible();
    await page.getByRole('textbox', { name: 'Search courses and' }).click();
    await page.getByRole('textbox', { name: 'Search courses and' }).fill('P');
    await page.getByRole('textbox', { name: 'Search courses and' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Search courses and' }).fill('Python');
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page.getByRole('figure', { name: 'Sawyer Emerson Sawyer Emerson' })).toBeVisible();
    await page.getByRole('link', { name: 'Python Training from Scratch' }).first().click();
    await expect(page.getByRole('tabpanel', { name: 'Information' })).toBeVisible();
    await page.getByRole('button', { name: 'Buy now!' }).click();
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();
    await page.locator('.rounded-sm > img').first().click();
    await page.locator('.rounded-sm > img').first().check();
    await page.getByRole('button', { name: 'Start Payment' }).click();
    await expect(page.getByRole('group', { name: 'Choose currency' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Email' }).click();
    await page.getByRole('textbox', { name: 'Email' }).click();
    await page.getByRole('textbox', { name: 'Email' }).fill('ahmet486@instu');
    await page.getByRole('textbox', { name: 'Email' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Email' }).fill('ahmet486@instuL');
    await page.getByRole('textbox', { name: 'Email' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Email' }).fill('ahmet486@instuLearn.com');
    await page.getByRole('textbox', { name: 'Card number' }).click();
    await page.getByRole('textbox', { name: 'Card number' }).fill('4242 4242 4242 4242');
    await page.getByRole('textbox', { name: 'Expiration' }).click();
    await page.getByRole('textbox', { name: 'Expiration' }).fill('12 / 34');
    await page.getByRole('textbox', { name: 'Credit or debit card CVC/CVV' }).click();
    await page.getByRole('textbox', { name: 'Credit or debit card CVC/CVV' }).fill('321');
    await page.getByRole('textbox', { name: 'Cardholder name' }).click();
    await page.getByRole('textbox', { name: 'Cardholder name' }).fill('asdfg');
    await page.getByTestId('hosted-payment-submit-button').click();
    await page.goto('https://qa.instulearn.com/payments/status');
    await expect(page.getByRole('button', { name: '2' })).toBeVisible();
    await page.getByRole('link', { name: 'My Panel' }).click();
    await expect(page.getByRole('button', { name: '2' })).toBeVisible();
    await page.getByRole('link', { name: 'Notifications' }).click();
    await expect(page.getByRole('heading', { name: 'Notifications' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Mark all notifications as read' })).toBeVisible();
    await expect(page.locator('.col-12').first()).toBeVisible();
    await page.getByRole('link', { name: 'Mark all notifications as read' }).click();
    await expect(page.getByRole('button', { name: 'Yes; Mark all as read!' })).toBeVisible();
    await page.getByRole('button', { name: 'Yes; Mark all as read!' }).click();








    await page.pause();





});
