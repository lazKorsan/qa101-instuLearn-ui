import {test, expect} from '@playwright/test';
import {stButtonLog, stTextLog, StudentPage, stUrlLog} from "../../pages/StudentPage";
import {Page} from '@playwright/test';
import {LoggerHelper} from "../../utils/LoggerHelper";


test('ST045InformationTC01- InformaitonPage Visibilitiy Test', async ({page}) => {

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
    await selectPaymentMethod(page);

    // student kullancisi odeme formunu dolsurur
    await studentPage.stPaymentForm();
    // student kullanicisi panel sayfasina gider
    await studentPage.navigatePanelPageAfterPayment('Congrulations!', 'My Panel', 'panel');

    // student kullanicisi Notifications icin "Notification" buton, "Notifications" text ; "Mark all notifications as read" ve "Kirmizi dairecik" gorunurluk testlerini yapar
    await notificationsVisibility(page);


});

test('ST037NotificationsTC02--> Kirmizi daireceik testi', async ({page}) => {

    await registerAndPurchaseCourse(page);
    await clearAllNotifications(page);
});

test('ST037Notifications03--> "Mark all notifications as read" buton işlevselliği ', async ({page}) => {
    await registerAndPurchaseCourse(page);

    await page.getByRole('link', {name: 'Mark all notifications as read'}).click();
    await expect(page.getByRole('button', {name: 'Yes; Mark all as read!'})).toBeVisible();
    await page.getByRole('button', {name: 'Yes; Mark all as read!'}).click({force: true});

    const redDots = page.locator('.notification-badge.badge-circle-danger');

    // await page.getByRole('link', { name: 'Mark all notifications as read' }).click();

    await expect(redDots).toHaveCount(0);

    LoggerHelper.logInfo('Student kullanicisi "Mark all notifications as read" butonunun islevsel oldugunu dogrular');


})

async function clearAllNotifications(page: Page): Promise<void> {


    await page.getByRole('link', {name: 'Mark all notifications as read'}).click();
    await expect(page.getByRole('button', {name: 'Yes; Mark all as read!'})).toBeVisible();
    await page.getByRole('button', {name: 'Yes; Mark all as read!'}).click({force: true});

    const redDots = page.locator('.notification-badge.badge-circle-danger');

    // await page.getByRole('link', { name: 'Mark all notifications as read' }).click();

    await expect(redDots).toHaveCount(0);

    LoggerHelper.logInfo('Student kullanicisi "Mark all notifications as read" butonunun islevsel oldugunu dogrular');


}


async function registerAndPurchaseCourse(page: Page) {
    const url = process.env.BASE_URL!;
    await page.goto(url);

    // student kullanicisi ogrenci hesabi olusturur
    const studentPage = new StudentPage(page);
    await studentPage.stStudentRegister(
        process.env.NAME!,
        process.env.PASSWORD!,
    );
    await selectionCourse(page, 'Python');

    // student kullanicis odeme icin Stripe secer
    await selectPaymentMethod(page);

    // student kullancisi odeme formunu dolsurur
    await studentPage.stPaymentForm();
    // student kullanicisi panel sayfasina gider
    await studentPage.navigatePanelPageAfterPayment('Congrulations!', 'My Panel', 'panel');

    // student kullanicisi Notifications icin "Notification" buton, "Notifications" text ; "Mark all notifications as read" ve "Kirmizi dairecik" gorunurluk testlerini yapar
    await notificationsVisibility(page);


}

test('ST037NotificationsTC04--> Notifications Page Gorunurluk testi ', async ({page}) => {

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
    await studentPage.navigatePanelPageAfterPayment('Congrulations!', 'My Panel', 'panel');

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


});


async function selectionCourse(page: Page, courseName: string) {


    const searchBox = page.getByRole('textbox', {name: 'Search courses and'});
    await searchBox.click();
    await searchBox.fill(courseName); // 'python' yerine parametreyi kullanıyoruz
    await searchBox.press('Enter');

    // course/Python-Training

    await page.waitForLoadState('networkidle');

    // course resmine tıklama
    await page.locator('.image-box').click();
    await page.getByRole('link', {name: courseName}).first().click(); // Dinamik kurs adı
    await expect(page.getByRole('tabpanel', {name: 'Information'})).toBeVisible();


    const textEleement1 = (page.getByRole('tabpanel', {name: 'Information'}));
    await textEleement1.scrollIntoViewIfNeeded();

    await expect(page.getByRole('tabpanel', {name: 'Information'})).toContainText('Are you eager to embark on a journey into the world of programming? Python, with its simplicity and versatility, is an excellent language to start with. Whether you\'re a beginner or have some programming experience, this comprehensive course is designed to take you from foundational concepts to advanced techniques, equipping you with the skills needed to become a proficient Python developer.');
    await expect(page.locator('#realPrice')).toContainText('$65');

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

async function selectPaymentMethod(page: Page): Promise<void> {

    // test hizli aktigi icin bir kac etkisiz gorunurluk testi koyuyoruz.

    await expect(page.getByRole('heading', {name: 'Checkout'})).toBeVisible();
    stTextLog('Checkout')

    await expect(page.getByRole('heading', {name: 'Select a payment gateway'})).toBeVisible();
    stTextLog('Select a payment gateway');

    // stripe odeme turu secme methodlari
    await expect(page.locator('.rounded-sm > img').first()).toBeVisible();
    await page.locator('.rounded-sm > img').first().click();
    await page.getByLabel('Pay with Stripe').check();
    await expect(page.getByRole('button', {name: 'Start Payment'})).toBeVisible();
    stButtonLog('Pay with Stripe');


    // yukarıdaki kod blogunu bozmuyoruz.
    // startPaymentButtonun aktif hale gelmesi için dinamik bir yontem
    const startPaymentBtn = page.getByRole('button', {name: 'Start Payment'});


    // once gorunur olmasını bekle
    await expect(startPaymentBtn).toBeVisible();
    //Once aktif olmasını bekleyen test
    await expect(startPaymentBtn).toBeEnabled({timeout: 15000});

    // aktif olduktan sonra tıklayabilirsin.
    await startPaymentBtn.click();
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
    stButtonLog('Kirimizi dairecik gorunurluk testi');
}





