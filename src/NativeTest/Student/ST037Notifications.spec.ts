import {test, expect} from '@playwright/test';
import {stButtonLog, stTextLog, StudentPage, stUrlLog} from "../../pages/StudentPage";
import {Page} from '@playwright/test';


test('Dashboard Elementleri Gorunurluk Testi', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const studentPage = new StudentPage(page);
    await studentPage.stStudentRegister(
        process.env.NAME!,
        process.env.PASSWORD!,
    );

    await page.getByRole('textbox', {name: 'Search courses and'}).click();
    await page.getByRole('textbox', {name: 'Search courses and'}).fill('python');
    await page.getByRole('textbox', {name: 'Search courses and'}).press('Enter');


    await page.locator('.image-box').click();
    await page.getByRole('link', {name: 'Python Training from Scratch'}).first().click();
    await expect(page.getByRole('tabpanel', {name: 'Information'})).toBeVisible();

    const addToCartButton = await page.locator('//button[@class="btn btn-primary js-course-add-to-cart-btn"]');
    const buyNowButton = await page.locator('//button[@class="btn btn-outline-danger mt-20 js-course-direct-payment"]');

    await addToCartButton.hover();
    await addToCartButton.highlight();
    await expect(addToCartButton).toBeVisible();
    stButtonLog('Add toCart');
    await expect(addToCartButton).toBeEnabled();
    await addToCartButton.hideHighlight();
    await addToCartButton.click();

    await buyNowButton.hover();
    await buyNowButton.highlight();
    await expect(buyNowButton).toBeEnabled();
    await expect(buyNowButton).toBeVisible();
    stButtonLog('Buy Now');
    await buyNowButton.hideHighlight();
    await buyNowButton.click();


    await page.locator('label').filter({hasText: 'Pay with Stripe'}).click();
    await page.locator('label').filter({hasText: 'Pay with Stripe'}).check();
    await page.getByRole('button', {name: 'Start Payment'}).click();


    await studentPage.stPaymentForm();
    await studentPage.navigatePanelPageAfterPayment();

    //Notifications Button
    await expect(page.getByRole('link', {name: 'Notifications'})).toBeVisible();
    stButtonLog('Notifications');

    // NotificationsButton
    await page.getByRole('link', {name: 'Notifications'}).click();

    // Notifications Text
    await expect(page.getByRole('heading', {name: 'Notifications'})).toBeVisible();
    stTextLog('Notifications');
    await expect(page.getByRole('link', {name: 'Mark all notifications as read'})).toBeVisible();
    stButtonLog('Mark all notifications as read');
    await expect(page.locator('.col-12').first()).toBeVisible();
    stButtonLog('Kirimizi dairecik borunurluk testi');

    await page.pause();


});


async function selectionCourse(page: Page, courseName: string) {


    const searchBox = page.getByRole('textbox', {name: 'Search courses and'});
    await searchBox.click();
    await searchBox.fill(courseName); // 'python' yerine parametreyi kullanıyoruz
    await searchBox.press('Enter');

    await page.locator('.image-box').click();
    await page.getByRole('link', {name: courseName}).first().click(); // Dinamik kurs adı
    await expect(page.getByRole('tabpanel', {name: 'Information'})).toBeVisible();

    // Locator tanımlarken 'await' kullanılmaz
    const addToCartButton = page.locator('//button[@class="btn btn-primary js-course-add-to-cart-btn"]');
    const buyNowButton = page.locator('//button[@class="btn btn-outline-danger mt-20 js-course-direct-payment"]');

    await addToCartButton.hover();
    await addToCartButton.highlight();
    await expect(addToCartButton).toBeVisible();
    stButtonLog('Add toCart');
    await expect(addToCartButton).toBeEnabled();
    await addToCartButton.hideHighlight();
    await addToCartButton.click();

    await buyNowButton.hover();
    await buyNowButton.highlight();
    await expect(buyNowButton).toBeEnabled();
    await expect(buyNowButton).toBeVisible();
    stButtonLog('Buy Now');
    await buyNowButton.hideHighlight();
    await buyNowButton.click();
}

async function selectStripe(page: Page): Promise<void> {

    await page.locator('label').filter({hasText: 'Pay with Stripe'}).click();
    await page.locator('label').filter({hasText: 'Pay with Stripe'}).check();
    await page.getByRole('button', {name: 'Start Payment'}).click();
}

async function notificationsVisibility(page: Page): Promise<void> {

    //Notifications Button
    await expect(page.getByRole('link', {name: 'Notifications'})).toBeVisible();
    stButtonLog('Notifications');

    // NotificationsButton
    await page.getByRole('link', {name: 'Notifications'}).click();

    // Notifications Text
    await expect(page.getByRole('heading', {name: 'Notifications'})).toBeVisible();
    stTextLog('Notifications');
    await expect(page.getByRole('link', {name: 'Mark all notifications as read'})).toBeVisible();
    stButtonLog('Mark all notifications as read');
    await expect(page.locator('.col-12').first()).toBeVisible();
    stButtonLog('Kirimizi dairecik borunurluk testi');
}

test('fromMethod', async ({page}) => {

    // student kullanicisi anaSayfaya gider
    const url = process.env.BASE_URL!;
    await page.goto(url);

    // student kullanicisi ogrenci hesabi olusturur
    const studentPage = new StudentPage(page);
    await studentPage.stStudentRegister(
        process.env.NAME!,
        process.env.PASSWORD!,
    );

    // student kullanicisi python course secer
    await selectionCourse(page, 'Python');

    // student kullanicis odeme icin Stripe secer
    await selectStripe(page);

    // student kullancisi odeme formunu dolsurur
    await studentPage.stPaymentForm();
    // student kullanicisi panel sayfasina gider
    await studentPage.navigatePanelPageAfterPayment();

    // student kullanicisi Notifications icin "Notification" buton, "Notifications" text ; "Mark all notifications as read" ve "Kirmizi dairecik" gorunurluk testlerini yapar
    await notificationsVisibility(page);


});

// export async function stSelectStripe(page:Page): Promise<void> {
//
//
//     await page.locator('label').filter({hasText: 'Pay with Stripe'}).click();
//     await page.locator('label').filter({hasText: 'Pay with Stripe'}).check();
//     await page.getByRole('button', {name: 'Start Payment'}).click();
// }

