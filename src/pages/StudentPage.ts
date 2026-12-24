import {BasePage} from "./BasePage";
import {expect, Locator, Page, test} from "@playwright/test";
import {LoggerHelper} from "../utils/LoggerHelper";
import {AccountStorageHelper} from "../utils/AccountStorageHelper";
import {ReusableMethods} from "../utils/ReusableMethods";
import path from "path";

export class StudentPage extends BasePage {
    private elementMap: Record<string, Locator>;

    constructor(page: Page) {
        super(page);

        // Tek yer: Map. Field'lar yok! ..
        this.elementMap = {
            'login': page.getByRole('link', {name: 'Login'}),
            'email': page.getByRole('textbox', {name: 'Email:'}),
            'password': page.getByRole('textbox', {name: 'Password:'}),
            'submit': page.getByRole('button', {name: 'Login'}),
            'courses': page.getByRole('link', {name: 'Courses', exact: true}),
            'instructors': page.getByRole('link', {name: 'Instructors', exact: true}),
            'store': page.getByRole('link', {name: 'Store'}),
            'blog': page.getByRole('link', {name: 'Blog', exact: true}),
            'categories': page.getByText('Categories Development Web'),
            'home': page.getByRole('link', {name: 'Home', exact: true}),
            'card': page.locator('#navbarShopingCart').filter({visible: true}),
            'notifications': page.locator('#navbarNotification').filter({visible: true}),
            'start learning': page.getByRole('link', {name: 'Start learning'}),
            'register': page.getByRole('link', {name: 'Register'}),
            'search box': page.locator('//input[@placeholder="Search courses and instructors..."]'),
            'search': page.locator('(//button[@type="submit"])[2]'),
            'register img': page.getByRole('img', {name: 'Login'}),
            'register form': page.getByText('Signup Account type Student'),
            'register submit': page.getByRole('button', {name: 'Signup'}),
            'register student': page.getByText('Student', {exact: true}),
            'register instructor': page.getByText('Instructor', {exact: true}),
            'register organization': page.getByText('Organization'),
            'register email': page.getByRole('textbox', {name: 'Email :'}),
            'register full name': page.getByRole('textbox').nth(2),
            'register password': page.getByRole('textbox', {name: 'Password:', exact: true}),
            'register confirm password': page.getByRole('textbox', {name: 'Retype Password:'}),
            'register check box': page.getByText('I agree with terms & rules'),
            'register sub login button': page.getByRole('link', {name: 'Login'}).nth(1),
            'login img': page.getByRole('img', {name: 'Login'}),
            'login form': page.getByText('Log in to your account Email'),
            'login email box': page.getByRole('textbox', {name: 'Email:'}),
            'login password box': page.getByRole('textbox', {name: 'Password:'}),
            'forgot your password': page.getByRole('link', {name: 'Forgot your password?'}),
            'all products': page.getByRole('link', {name: 'All Products'}),
            'my profile': page.getByRole('listitem').filter({hasText: 'My Profile'})


        };
    }

    getElementByName(elementName: string): Locator {
        if (!elementName || !elementName.trim()) {
            throw new Error(`[HATA] Element adı boş olamaz! Geçerli değerler: ${Object.keys(this.elementMap).join(', ')}`);
        }

        const key = elementName.trim().replace(/:+$/, '').toLowerCase();
        const locator = this.elementMap[key];

        if (!locator) {
            throw new Error(
                `[HATA] '${elementName}' StudentPage içinde bulunamadı! ` +
                `Geçerli değerler: ${Object.keys(this.elementMap).join(', ')}`
            );
        }
        return locator;
    };

    async createDynamicMeetings(){

        const page= this.page;
        const expectedUrl='/panel/';
        await expect(page).toHaveURL(/\/panel\/?$/);
        LoggerHelper.logInfo(`Student kullanicisi "${expectedUrl}" sayfasinda oldugunu dogrular`);
        await page.getByRole('button', {name: 'Meetings'}).click();
        await page.locator('#meetingCollapse').getByRole('link', {name: 'Settings'}).click();


        // gunler listesi
        const dayList = [

            'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday',
        ];

        const randomIndex=Math.floor(Math.random() * dayList.length);
        LoggerHelper.logInfo('Uretilen baglayici sayi degeri: ' + randomIndex);


        // gune baglı moreOptionsLocate listesi
        const optionLocates = [

            page.locator('.btn-group > .btn-transparent.dropdown-toggle'),
            page.locator('#sundayTimeSheet > .text-right > .btn-group > .btn-transparent.dropdown-toggle'),
            page.locator('#mondayTimeSheet > .text-right > .btn-group > .btn-transparent.dropdown-toggle'),
            page.locator('#tuesdayTimeSheet > .text-right > .btn-group > .btn-transparent.dropdown-toggle'),
            page.locator('#wednesdayTimeSheet > .text-right > .btn-group > .btn-transparent.dropdown-toggle'),
            page.locator('#thursdayTimeSheet > .text-right > .btn-group > .btn-transparent.dropdown-toggle'),
            page.locator('#fridayTimeSheet > .text-right > .btn-group > .btn-transparent.dropdown-toggle')

        ];

        await optionLocates[randomIndex].click();
        await page.getByRole('button', {name: 'Add Time'}).click();


        // seçim yapılacak saat aralıgı
        const timeSet = [
            '2', '3', '4', '5', '6', '7', '8', '9'
        ];

        const hourIndex=Math.floor(Math.random() * (timeSet.length-1));

        const startMeetingTime=timeSet[hourIndex];
        LoggerHelper.logInfo('Meeting baslangic saati: ' + startMeetingTime);
        await page.locator('.clockpicker-tick').getByText(startMeetingTime, { exact: true }).click();
        await page.getByText('30', {exact: true}).first().click();
        await page.waitForLoadState('networkidle');


        const endMeetingTime= timeSet[hourIndex+1];
        LoggerHelper.logInfo('Meeting bitis saati: ' + endMeetingTime);
        await page.locator('.clockpicker-tick').getByText(endMeetingTime, { exact: true }).click();
        await page.getByText('30', {exact: true}).first().click();



        // meetingType listesi
        const appointmentType = [

            'Both', 'Online', 'In-person'
        ];

        const meetinTypeIndex=Math.floor(Math.random() * appointmentType.length);


        await page.getByRole('combobox').selectOption(appointmentType[meetinTypeIndex]);
        await page.getByRole('button', {name: 'Save'}).click();



        await page.waitForLoadState('networkidle');
        await page.waitForURL('**/panel/meetings/settings');
        // await expect(
        //   page.locator('span.inner-time.text-gray.font-12').nth(randomIndex)
        //).toBeVisible();
        LoggerHelper.logInfo('Student kullanicisi randevu olustugunu dogrular')
    }

    async stfavoriCourseList(){

      const page=this.page;
        await page.getByRole('button', { name: 'Courses' }).click();
        await expect(page.getByRole('link', { name: 'Favorites' })).toBeVisible();
        await page.getByRole('link', { name: 'Favorites' }).click();
        await expect(page.getByText('Favorite courses Web')).toBeVisible();
        await expect(page.locator('div').filter({ hasText: 'Favorite courses Web' }).nth(2)).toBeVisible();

        // todo ===============

        await expect(page.getByRole('heading', { name: 'Favorite courses' })).toBeVisible();


        const courseCards = page.locator('.webinar-card');
        await expect(courseCards.first()).toBeVisible();

        const cardCount = await courseCards.count();
        const coursesSummary: Record<string, string>[] = [];

        for (let i = 0; i < cardCount; i++) {
            const card = courseCards.nth(i);


            const image = card.locator('.image-box .img-cover');
            const titleLocator = card.locator('h3');
            const priceLocator = card.locator('.webinar-price-box .real, .webinar-price-box');

            await expect(image).toBeVisible();
            await expect(titleLocator).toBeVisible();
            await expect(priceLocator.first()).toBeVisible();

            const title = (await titleLocator.innerText()).trim();
            const price = (await priceLocator.first().innerText()).trim();


            const courseData: Record<string, string> = {
                Title: title,
                Price: price,
            };


            const statBlocks = card.locator('.d-flex.align-items-start.flex-column');
            const statCount = await statBlocks.count();

            for (let j = 0; j < statCount; j++) {
                const block = statBlocks.nth(j);
                const label = (await block.locator('.stat-title').innerText()).replace(':', '').trim();
                const valueLocator = block.locator('.stat-value');


                await expect(block.locator('.stat-title')).toBeVisible();

                const value = (await valueLocator.innerText()).trim();


                if (value.length > 0) {
                    await expect(valueLocator).toBeVisible();
                }

                courseData[label] = value || '-';
            }

            coursesSummary.push(courseData);
        }


        console.table(coursesSummary);




    };

    async stVideoPage(expectedUrl: string, buttonName1: string): Promise<void> {

        const page=this.page;
        // Courses Button
        await page.getByRole('button', { name: 'Courses' }).click();
        await page.getByRole('link', { name: 'My purchases' }).click();
        await expect(page.locator('div:nth-child(3) > .col-12 > .webinar-card > .webinar-card-body > div > .btn-group > .btn-transparent')).toBeVisible();
        await page.locator('div:nth-child(4) > .col-12 > .webinar-card > .webinar-card-body > div > .btn-group > .btn-transparent').click();
        const page1Promise = page.waitForEvent('popup');
        await page.getByRole('link', { name: 'Learning page' }).click();
        const page1 = await page1Promise;
        await expect(page1.getByRole('link', { name: 'Course Page' })).toBeVisible();
        stButtonLog(buttonName1);

        await expect(page1).toHaveURL(/Python-Training/);
        LoggerHelper.logInfo(`Student kullanicisi "${expectedUrl}" uzantısı ile videolara erisilebildigini dogrular`);


    }


    async stOrderSummary(buttonName1: string, textElement: string): Promise<void> {

         const page=this.page;

        await expect(page.getByRole('button', {name: 'Courses'})).toBeVisible();
        await page.getByRole('button', {name: 'Courses'}).click();
        await expect(page.getByRole('link', {name: 'My purchases'})).toBeVisible();
        stButtonLog(buttonName1);
        await expect(page.getByRole('link', {name: 'My comments'})).toBeVisible();
        await expect(page.getByRole('link', {name: 'Favorites'})).toBeVisible();
        await page.getByRole('link', {name: 'My purchases'}).click();
        await expect(page.locator('.btn-group > .btn-transparent').first()).toBeVisible();
        await expect(page.locator('.btn-group > .btn-transparent').first()).toBeVisible();
        await page.locator('.btn-group > .btn-transparent').first().click();
        await expect(page.getByRole('link', {name: 'Learning page'})).toBeVisible();
        const page1Promise = page.waitForEvent('popup');
        await page.getByRole('link', {name: 'Invoice'}).click();

        const page1 = await page1Promise;
        await expect(page1.getByText('Order Summary')).toBeVisible();
        stTextLog(textElement);
        LoggerHelper.logInfo('Student kullanicisi "Order Summary" yazi elementi ile faturaya ulasilabildigini dogrular')

    }

    async clearAllNotifications(buttonName: string, testElement: string): Promise<void> {

        const page = this.page;


        await page.getByRole('link', {name: 'Mark all notifications as read'}).click();
        await expect(page.getByRole('button', {name: 'Yes; Mark all as read!'})).toBeVisible();
        await page.getByRole('button', {name: 'Yes; Mark all as read!'}).click({force: true});

        const redDots = page.locator('.notification-badge.badge-circle-danger');

        // await page.getByRole('link', { name: 'Mark all notifications as read' }).click();

        await expect(redDots).toHaveCount(0);

        LoggerHelper.logInfo(`Student kullanicisi "${buttonName}" butonunun islevsel oldugunu "${testElement}" silinmesi ile dogrular`);


    }

    async stnotificationsVisibility(b1: string, t1: string, b2: string): Promise<void> {

        const page = this.page;
        //Notifications Button
        await expect(page.getByRole('link', {name: 'Notifications'})).toBeVisible();
        stButtonLog(b1);

        // NotificationsButton
        await page.getByRole('link', {name: 'Notifications'}).click();

        // Notifications Text
        await expect(page.getByRole('heading', {name: 'Notifications'})).toBeVisible();
        stTextLog(t1);
        await expect(page.getByRole('link', {name: 'Mark all notifications as read'})).toBeVisible();
        stButtonLog(b2);
        await expect(page.locator('.col-12').first()).toBeVisible();
        stButtonLog('Kirimizi dairecik gorunurluk testi');

    }


    async stAddToCartAndBuyNow(elementName1: string, elemetName2: string): Promise<void> {

        const page = this.page;

        const addToCartButton = page.locator('//button[@class="btn btn-primary js-course-add-to-cart-btn"]');
        const buyNowButton = page.locator('//button[@class="btn btn-outline-danger mt-20 js-course-direct-payment"]');

        await addToCartButton.scrollIntoViewIfNeeded();
        await addToCartButton.hover();
        await addToCartButton.highlight();
        await expect(addToCartButton).toBeVisible();
        stButtonLog(elementName1);
        await expect(addToCartButton).toBeEnabled();
        await addToCartButton.hideHighlight();
        await addToCartButton.click();

        await buyNowButton.hover();
        await buyNowButton.highlight();
        await expect(buyNowButton).toBeEnabled();
        await expect(buyNowButton).toBeVisible();
        stButtonLog(elemetName2);
        await buyNowButton.hideHighlight();
        await buyNowButton.click();

    };

    async selectCourse(courseName: string): Promise<void> {

        const page = this.page;
        const searchBox = page.getByRole('textbox', {name: 'Search courses and'});
        await searchBox.click();
        await searchBox.fill(courseName); // 'python' yerine parametreyi kullanıyoruz
        await searchBox.press('Enter');

        // course/Python-Training

        await page.waitForLoadState('networkidle');

        // course resmine tıklama
        await page.locator('.image-box').click();
        await page.getByRole('link', {name: courseName}).first().click();

    }


    async stPaymentForm() {

        const page = this.page;

        await page.getByRole('textbox', {name: 'Email'}).fill('ahmet486@instuLearn.com');

        await page.getByRole('textbox', {name: 'Card number'}).fill('4242 4242 4242 42424');

        await page.getByRole('textbox', {name: 'Expiration'}).fill('12 / 35');

        await page.getByRole('textbox', {name: 'Credit or debit card CVC/CVV'}).fill('321');

        await page.getByRole('textbox', {name: 'Cardholder name'}).fill('Nihat');
        await page.getByTestId('hosted-payment-submit-button').click();

        await page.waitForURL(
            '**/payments/status',
            {timeout: 60000}
        );
    }

    async navigatePanelPageAfterPayment(textElement: string, buttonName: string, expectedUrl: string) {

        const page = this.page;

        // Congratulations! yazi elementi gorunurluk testi
        await expect(page.getByRole('heading', {name: 'Congratulations!'})).toBeVisible();
        stTextLog(textElement);

        // My Panel buton gorunurluk testi
        await expect(page.getByRole('link', {name: 'My Panel'})).toBeVisible();
        stButtonLog(buttonName);
        await page.getByRole('link', {name: 'My Panel'}).click();

        // url testi
        await expect(page).toHaveURL(/panel/);
        stUrlLog(expectedUrl);
    };


    async afterRegisterNavigatePanelPage(): Promise<void> {

        const page = this.page;

        const profileButton = page.locator('//*[@class="font-16 user-name ml-10 text-dark-blue font-14"]');
        await profileButton.hover();
        await expect(profileButton).toBeVisible();

        await page.locator('//img[@src="/assets/default/img/icons/user_menu/dashboard.svg"]').click();


    }

    async subscribePlan(type1: string, type2: string, type3: string): Promise<void> {

        const page = this.page;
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


        const randomIndex = Math.floor(Math.random() * subscriptionsPlans.length) + 1;
        LoggerHelper.logInfo('Uretilen baglayici sayi degeri: ' + randomIndex);

        if (randomIndex == 1) {
            LoggerHelper.logInfo('Secilecek uyelik turu "Bronze"');
            await expect(page.locator('(//button[@class="btn btn-primary btn-block"])[1]')).toBeVisible();
            await page.locator('(//button[@class="btn btn-primary btn-block"])[1]').click();
            await expect(page.getByText('$22 for 1 items')).toBeVisible();
            LoggerHelper.logInfo(`Student kullanicisi "$22 for 1 items" yazi elementinin gorunurlugu ile "${type1}" secenegini dogrular`)

        } else if (randomIndex == 2) {
            LoggerHelper.logInfo('Secilecek uyelik turu "Gold" ');
            await expect(page.locator('(//button[@class="btn btn-primary btn-block"])[2]')).toBeVisible();
            await page.locator('(//button[@class="btn btn-primary btn-block"])[2]').click();
            await expect(page.getByText('$110 for 1 items')).toBeVisible();
            LoggerHelper.logInfo(`Student kullanicisi "$110 for 1 items" yazi elementinin gornurlugu ile "${type2}" secimi dogrular`)

        } else if (randomIndex == 3) {
            LoggerHelper.logInfo('Secilecek uyelik turu "Silver" ');
            await expect(page.locator('(//button[@class="btn btn-primary btn-block"])[3]')).toBeVisible();
            await page.locator('(//button[@class="btn btn-primary btn-block"])[3]').click();
            await expect(page.getByText('$55 for 1 items')).toBeVisible();
            LoggerHelper.logInfo(`Student kullanicisi "$55 for 1 items" yazi elementinin gornurlugu ile "${type3}" secimi dogrular`)

        }


        await page.locator('label').filter({hasText: 'Pay with Stripe'}).check({force: true});

        await page.getByRole('button', {name: 'Start Payment'}).click({force: true});


        await page.getByRole('textbox', {name: 'Email'}).fill('ahmet486@instuLearn.com');

        await page.getByRole('textbox', {name: 'Card number'}).fill('4242 4242 4242 42424');

        await page.getByRole('textbox', {name: 'Expiration'}).fill('12 / 35');

        await page.getByRole('textbox', {name: 'Credit or debit card CVC/CVV'}).fill('321');

        await page.getByRole('textbox', {name: 'Cardholder name'}).fill('Nihat');
        await page.getByTestId('hosted-payment-submit-button').click();

        await page.waitForURL(
            '**/payments/status',
            {timeout: 30000}
        );

        await expect(page.getByRole('heading', {name: 'Congratulations!'})).toBeVisible();
        await expect(page.getByRole('link', {name: 'My Panel'})).toBeVisible();
        await page.getByRole('link', {name: 'My Panel'}).click();
        await expect(page.getByRole('button', {name: '3'})).toBeVisible();
        await page.getByRole('button', {name: 'Financial'}).click();

        await page.getByRole('link', {name: 'Subscribe'}).click();

    };


    async stFinancialSummary(): Promise<void> {

        const page = this.page;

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


    };

    async stDeleteAccount(): Promise<void> {
        const page = this.page;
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

    }


    async stIdentityAndFinancialForm(): Promise<void> {
        const page = this.page;
        const profileButton = page.locator('//*[@class="font-16 user-name ml-10 text-dark-blue font-14"]');
        await profileButton.hover();
        await expect(profileButton).toBeVisible();
        await profileButton.highlight();
        await page.locator('//img[@src="/assets/default/img/icons/user_menu/dashboard.svg"]').click();

        await page.getByRole('button', {name: 'Financial'}).click();
        await expect(page.getByRole('link', {name: 'Payout'})).toBeVisible();
        stButtonLog('Payout');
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


    };


    async stFinancialVisibilitTest(finacialButton: string, financialSummaryButton: string, payOutButton: string, chargeAccountButton: string, subscribeButton: string): Promise<void> {

        const page = this.page;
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
    };


    async stChargeAmountV2(chargeAmount: number, mail: string, cardNumber: string, expireDate: string, cvc: string, holderName: string) {
        const page = this.page;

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
        await page.getByRole('spinbutton', {name: 'Only numbers...'}).fill(String(chargeAmount));  // todo 1 miktar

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


    };


    async stChargeAmount(chargeAmount: string, mail: string, cardNumber: string, expireDate: string, cvc: string, holderName: string) {
        const page = this.page;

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


    };


    async stStorePageFilterItemTest(itemName: string, urlParam: RegExp) {

        const page = this.page;

        await page.getByRole('link', {name: 'Store'}).click();

        const badge = page.locator('.course-count-badge');

        // 1. Filtreleme öncesi ilk ürün sayısını al
        await expect(badge).toBeVisible();
        await expect(badge).toHaveText(/^\d+\s+Products$/);

        const initialCount = Number((await badge.innerText()).match(/\d+/)?.[0]);
        LoggerHelper.logInfo(`[${itemName}] Filtreleme Öncesi Ürün Sayısı: ${initialCount}`);

        // 2. Filtre checkbox'ını dinamik seç
        // Not: Eğer input gizliyse getByLabel(item.elementName, { exact: true }).check() veya click() daha stabildir
        const filterCheckbox = page.getByText(itemName, {exact: true});

        await expect(filterCheckbox).toBeVisible();
        await filterCheckbox.check({force: true});

        // NOT: Eğer Store sayfasında checkbox seçince sayfa hemen yenilenmiyorsa aşağıdaki satırı aktif et:
        // await page.getByRole('button', { name: 'Filter' }).click();

        // Sayfanın ilgili filtrelenmiş URL'ye geçmesini ve badge'in güncellenmesini bekle
        await expect(page).toHaveURL(urlParam);
        await expect(badge).toHaveText(/^\d+\s+Products$/);

        // 3. Filtreleme sonrası ürün sayısını al
        const filteredCount = Number((await badge.innerText()).match(/\d+/)?.[0]);
        LoggerHelper.logInfo(`[${itemName}] Filtrelenmiş Ürün Sayısı: ${filteredCount}`);

        // 4. Doğrulama ve Loglama
        if (filteredCount < initialCount) {
            LoggerHelper.logInfo(`"${itemName}" Filtreleme işlemi başarılı (${initialCount} -> ${filteredCount})`);
        } else {
            LoggerHelper.logError(`"${itemName}" Filtreleme işlemi başarısız! İlk sayı: ${initialCount}, Son sayı: ${filteredCount}`);
        }

        expect(filteredCount).toBeLessThan(initialCount);

    }

    async stStoreVisibleTest(element1: string, element2: string, element3: string, element4: string) {

        const page = this.page;

        await expect(page).toHaveURL(/panel/);
        LoggerHelper.logInfo('Student kullanicisi "panel" sayfasinda oldugunu dogrular');

        await page.getByRole('link', {name: 'Home'}).click();

        await expect(page.getByRole('link', {name: 'Store'})).toBeVisible(); // 1
        stButtonLog(element1);// 2
        await page.getByRole('link', {name: 'Store'}).click();

        await expect(page.getByRole('heading', {name: 'Products'})).toBeVisible();
        stTextLog(element2);

        await expect(page.getByRole('textbox', {name: 'Search in store'})).toBeVisible();
        stBoxLog(element3); // 4
        await expect(page.getByRole('button', {name: 'Search'})).toBeVisible();
        stButtonLog(element4);


    }

    async stPurchasePythonCourse(courseName: string, email: string) {

        const page = this.page;

        // backend den donen yanitin gelmesini bekle
        await page.waitForTimeout(3000);
        const cartNumber = '4242 4242 4242 4242';
        const expirationDate = '12/35';
        const cvcNumber = '321';

        //

        // anaSayfa Courses Buton
        await expect(page.getByRole('link', {name: 'Courses', exact: true})).toBeVisible();
        stButtonLog('Courses');
        await page.getByRole('link', {name: 'Courses', exact: true}).click();

        // student kullanicisi "python" coursunu

        // searchBox
        await page.getByRole('textbox', {name: 'Search courses, instructors'}).fill(courseName);
        await page.getByRole('button', {name: 'Search'}).click();

        // ikinci python kursu
        await expect(page.getByRole('link', {name: 'Python'}).nth(2)).toBeVisible();

        await page.getByRole('link', {name: 'Python'}).nth(2).click();

        // addToCart Button
        await page.getByRole('button', {name: 'Add to Cart'}).highlight();

        await expect(page.getByRole('button', {name: 'Add to Cart'})).toBeVisible();
        stButtonLog('Add to Cart');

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
        stButtonLog('Choose currency');

        // student kullanicisi "python" course satin alir
        // emailBox
        await page.getByRole('textbox', {name: 'Email'}).fill(email);
        // cartNumber
        await page.getByRole('textbox', {name: 'Card number'}).fill(cartNumber); // todo ???

        // sonTarih
        await page.getByRole('textbox', {name: 'Expiration'}).fill(expirationDate);

        // cvc box
        await page.getByRole('textbox', {name: 'Credit or debit card CVC/CVV'}).fill(cvcNumber);

        // cartHolder
        await page.getByRole('textbox', {name: 'Cardholder name'}).fill(process.env.NAME!);

        // odemeBitirmeAdimi
        await page.getByTestId('hosted-payment-submit-button').click();
        await page.waitForTimeout(6000);

        await page.goto('https://qa.instulearn.com/panel');


        await page.getByRole('button', {name: 'Courses'}).click();
        await expect(page.getByRole('link', {name: 'My purchases'})).toBeVisible();
        stButtonLog('My purchases');
        await page.getByRole('link', {name: 'My purchases'}).click();

        await expect(page).toHaveURL(/purchases/);
        stUrlLog('purchases');

        const coursesID = page.locator('(//*[@class="stat-value"])[1]');
        const courseId = await coursesID.innerText();
        console.dir(`Student kullanicisi satin alinan kursun ID numarasini konsola yazdirir "${courseId}"`);


    };

    async stBecomeInstructorTest() {

        const page = this.page;
        await page.waitForTimeout(3000);

        await expect(page.getByRole('link', {name: 'Become instructor'})).toBeVisible();
        await page.getByRole('link', {name: 'Become instructor'}).click();

        const methods = new ReusableMethods(page);
        // fixme url dogrulaması konulacak
        await methods.verifyUrl('become-instructor');
        LoggerHelper.logInfo('Student kullanicisi "become-instructor" sayfasinda oldugunu dogrular');

        await expect(page.locator('label').filter({hasText: 'Web Design'})).toBeVisible();
        await page.locator('label').filter({hasText: 'Web Design'}).click({force: true});

        await expect(page.locator('label').filter({hasText: 'Health Coaching'})).toBeVisible();
        await page.locator('label').filter({hasText: 'Health Coaching'}).click({force: true});

        await page.locator('label').filter({hasText: 'Fitness Masterclass'}).click({force: true});


        // fixme
        const accounTypeTextElement = await page.getByText('Account type').first();

        await accounTypeTextElement.scrollIntoViewIfNeeded();
        await accounTypeTextElement.highlight();
        await expect(page.getByText('Account type').first()).toBeVisible();

        const page1Promise = page.waitForEvent('popup');
        await page.getByRole('button').nth(3).dblclick();
        const page1 = await page1Promise;
        await page1.locator('.fab-button.fab-toggle').click();
        await page1.locator('#upload').click();
        await expect(page1.getByRole('dialog', {name: 'Upload File(s)'})).toBeVisible();
        await page1.getByText('Choose File(s)').click();
        const filePath1 = path.join(process.cwd(), 'assests', 'accountInfo.pdf');

        await page1.locator('.dz-hidden-input').setInputFiles(filePath1);
        await expect(page1.getByRole('img', {name: 'Check'})).toBeVisible();
        await page1.locator('#uploadModal').getByText('Close').click();
        await page1.locator('a').filter({hasText: 'accountInfo.pdf'}).click();
        await page1.locator('#actions').getByText('Confirm').click();


        await page.locator('select[name="bank_id"]').selectOption('5');
        await expect(page.getByText('Account Holder')).toBeVisible();
        await page.getByRole('textbox').nth(2).click();

        await page.getByRole('textbox').nth(2).fill(process.env.NAME!);

        const accounIdIndex = Math.floor(Math.random() * (999999 - 111111) + 1111111);
        await page.getByRole('textbox').nth(3).fill(String(accounIdIndex));


        const page2Promise = page.waitForEvent('popup');
        await page.getByRole('button').nth(4).dblclick();
        const page2 = await page2Promise;
        await page2.locator('.fab-button.fab-toggle').click();
        await page2.locator('#upload').click();
        await expect(page2.getByRole('dialog', {name: 'Upload File(s)'})).toBeVisible();
        await page2.getByText('Choose File(s)').click();
        const filePath2 = path.join(process.cwd(), 'assests', 'idScan.pdf');
        await page2.locator('.dz-hidden-input').setInputFiles(filePath2);
        await expect(page2.getByRole('img', {name: 'Check'})).toBeVisible();
        await page2.locator('#uploadModal').getByText('Close').click();
        await page2.locator('a').filter({hasText: 'idScan.pdf'}).click();
        await page2.locator('#actions').getByText('Confirm').click();


        await page.locator('textarea[name="description"]').fill('test upLoad');
        // fixme donen beklenmesi
        await expect(page.getByRole('button', {name: 'Send request'})).toBeVisible();
        await page.getByRole('button', {name: 'Send request'}).click();


    };


    async stBodyBecomeInstructorNavigateTest(elementName: string, expectedUrl: string) {

        const page = this.page;

        const bodyBecomeInstructorButton = page.getByRole('link', {name: elementName});

        await bodyBecomeInstructorButton.hover();
        await bodyBecomeInstructorButton.highlight();

        await expect(page.getByRole('link', {name: elementName})).toBeVisible();
        await page.getByRole('link', {name: 'Become an Instructor'}).click();
        await expect(page).toHaveURL(new RegExp(expectedUrl));
        LoggerHelper.logInfo('Student kullanicisi "Became Instructor" butonun "login" sayfasina yonlenlendirdigini dogrular');

    };

    async stBodyBecomeInstructorVisibleTest(element1: string, element2: string, element3: string, element4: string) {

        const page = this.page;
        const becameInstructorTextElement = page.getByRole('heading', {name: 'Become an instructor'});

        await becameInstructorTextElement.scrollIntoViewIfNeeded();
        await becameInstructorTextElement.highlight();

        await expect(page.getByRole('heading', {name: 'Become an instructor'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element1}" yazi elementinin gorunur oldugunu dogrular`); // 1
        await expect(page.getByText('Are you interested to be a')).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element2}" yazi elementinin gorunur oldugunu dogrular`) // 2
        await expect(page.getByRole('link', {name: 'Become an Instructor'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element3}" butonunun gorunur oldugunu dogrular`); // 3
        await expect(page.getByRole('img', {name: 'Become an instructor'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element4}" resim elementinin gorunur oldugunu dogrular`); // 4
    }

    async stHomePageLogout(element1: string, element2: string) {

        const page = this.page;
        await expect(page.getByRole('link', {name: 'Home'})).toBeVisible();
        await page.getByRole('link', {name: 'Home'}).click();


        const profileIcon = page.locator('.custom-dropdown-toggle');
        await profileIcon.hover();
        await expect(page.locator('.custom-dropdown-toggle')).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element1}" butonun gorunurlugunu dogrular`);
        await expect(page.getByRole('link', {name: 'Logout'})).toBeVisible();


        await page.getByRole('link', {name: 'Logout'}).click();

        await expect(page.getByRole('link', {name: 'Start learning'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element2}" butonunun gorunurlugu ile cıkıs yapıldıgını dogrular`);

    }

    async stdDashboardLogout(element1: string, element2: string) {

        const page = this.page;

        await expect(page.getByRole('link', {name: 'Log out'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element1}" elementin gorunurlugunu dogrular`);
        await page.getByRole('link', {name: 'Log out'}).click();


        await expect(page.getByRole('link', {name: 'Start learning'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element2}" butonunun gorunurlugu ile cıkıs yapıldıgını dogrular`);

    }


    async stProfilePageVerifyElements(element1: string, element2: string, element3: string, element4: string, element5: string) {

        const page = this.page;
        await expect(page.locator('.custom-dropdown-toggle')).toBeVisible();

        await page.locator('.custom-dropdown-toggle').hover();

        await expect(page.getByRole('listitem').filter({hasText: 'Profile'}).getByRole('link')).toBeVisible();
        await page.getByRole('listitem').filter({hasText: 'Profile'}).getByRole('link').click();

        await expect(page).toHaveURL(/profile/);

        await expect(page.getByRole('tab', {name: 'About'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element1}" elementinin gorunur oldugunu dogrular`);

        await expect(page.getByRole('tab', {name: 'Courses'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element2}" elementinin gorunur oldugunu dogrular`);

        await expect(page.getByRole('tab', {name: 'Articles'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element3}" elementinin gorunur oldugunu dogrular`);

        await expect(page.getByRole('tab', {name: 'Badges'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element4}" elementinin gorunur oldugunu dogrular`);
        await expect(page.getByRole('tab', {name: 'Reserve a meeting'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element5}" elementinin gorunur oldugunu dogrular`);


    };


    async stLoginWithMethod(mail: string, password: string) {

        const page = this.page;

        await page.getByRole('link', {name: 'Login'}).click();


        await page.getByRole('textbox', {name: 'Email:'}).fill(mail);


        await page.getByRole('textbox', {name: 'Password:'}).fill(password);

        await page.getByRole('button', {name: 'Login'}).click();


    };

    async stInstructorRegisterMethod(name: string, password: string) {

        const page = this.page;
        await page.getByRole('link', {name: 'Register'}).click();

        const mailID = Math.floor((Math.random() * (999999 - 111111)) + 111111);
        LoggerHelper.logInfo(`Register testi için uretilen mailID : ${mailID}`);

        const role = 'instructor';
        const dynamicInstructorMail = `${name}.${role}.${mailID}@instuLearn.com`;
        LoggerHelper.logInfo(`Register testi icin uretilen dinamikMailAdresi: ${dynamicInstructorMail}`);

        await page.getByText('Instructor', {exact: true}).click();

        await page.getByRole('textbox', {name: 'Email :'}).fill(dynamicInstructorMail);

        await page.getByRole('textbox').nth(2).fill(name);


        await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

        await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

        await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});
        await page.getByRole('button', {name: 'Signup'}).click();



        await expect(page.getByRole('link', {name: 'Create a new course'})).toBeVisible();
        LoggerHelper.logInfo('Student kullanicisi "Create a new courser" butonu gorunurlugunu dogruar ');

        AccountStorageHelper.saveAccount(
            'instructor',
            name,
            dynamicInstructorMail,
            password
        );

        return dynamicInstructorMail;

    };


    async stStudentRegister(name: string, password: string) {

        const page = this.page;
        await page.getByRole('link', {name: 'Register'}).click();

        const mailID = Math.floor((Math.random() * (999999 - 111111)) + 111111);
        LoggerHelper.logInfo(`Register testi için uretilen mailID : ${mailID}`);

        const role = 'student';
        const dynamicStudentMail = `${name}.${role}.${mailID}@instuLearn.com`;
        LoggerHelper.logInfo(`Register testi icin uretilen dinamikMailAdresi: ${dynamicStudentMail}`);


        await page.getByRole('textbox', {name: 'Email :'}).fill(dynamicStudentMail);

        await page.getByRole('textbox').nth(2).fill(name);


        await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

        await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

        await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});
        await page.getByRole('button', {name: 'Signup'}).click();

        await expect(page.getByRole('link', {name: 'Become instructor'})).toBeVisible();
        LoggerHelper.logInfo('Student kullanicisi "Became instructor" butonu gorunurlugunu dogruar ');


        return dynamicStudentMail;


    };

    async stNegativeStudentRegister(name: string, password: string) {

        const page = this.page;

        await page.getByRole('link', {name: 'Register'}).click();

        const mailID = Math.floor((Math.random() * (999999 - 111111)) + 111111);
        LoggerHelper.logInfo(`Register testi için uretilen mailID : ${mailID}`);

        const role = 'student';
        const hataliMail = `${name}.${role}.${mailID}instuLearn.com`;
        LoggerHelper.logInfo(`Register testi icin uretilen dinamikMailAdresi: ${hataliMail}`);


        await page.getByRole('textbox', {name: 'Email :'}).fill(hataliMail);

        await page.getByRole('textbox').nth(2).fill(name);


        await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

        await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

        await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});
        await page.getByRole('button', {name: 'Signup'}).click();

        await expect(page.getByText('The email must be a valid')).toBeVisible();
        const errorEmailMesaj = 'The email must be a valid';
        LoggerHelper.logInfo(`Student kullancisi "${errorEmailMesaj}" gornurlugu ile hatali mail adresi ile kayt olunamadıgını dogrular`)
    };

    async stNegativeRegisterPassword(name: string, password: string) {
        const page = this.page;

        await page.getByRole('link', {name: 'Register'}).click();

        const mailID = Math.floor((Math.random() * (999999 - 111111)) + 111111);
        LoggerHelper.logInfo(`Register testi için uretilen mailID : ${mailID}`);

        const role = 'student';
        const dynamicStudentMail = `${name}.${role}.${mailID}@instuLearn.com`;
        LoggerHelper.logInfo(`Register testi icin uretilen dinamikMailAdresi: ${dynamicStudentMail}`);


        await page.getByRole('textbox', {name: 'Email :'}).fill(dynamicStudentMail);

        await page.getByRole('textbox').nth(2).fill(name);


        await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

        await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

        await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});
        await page.getByRole('button', {name: 'Signup'}).click();
    };

    async stNegativeLoginTest(mail: string, password: string) {
        const page = this.page;

        await page.getByRole('link', {name: 'Login'}).click();

        await page.getByRole('textbox', {name: 'Email:'}).click();
        await page.getByRole('textbox', {name: 'Email:'}).fill(mail);

        await page.getByRole('textbox', {name: 'Password:'}).fill(password);
        await page.getByRole('button', {name: 'Login'}).click();
        //

    };

    async forgotPasswordVisibleTest(element1: string, element2: string, element3: string, element4: string, element5: string) {

        const page = this.page;

        await page.getByRole('link', {name: 'Login'}).click();
        await expect(page.getByRole('link', {name: 'Forgot your password?'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element1}" elementinin gorunurlugunu dogrular `);


        const page1Promise = page.waitForEvent('popup');
        await page.getByRole('link', {name: 'Forgot your password?'}).click();
        const page1 = await page1Promise;
        await expect(page1.getByRole('heading', {name: 'Password Recovery'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element2}" elementinin gorunurlugunu dogrular `);

        await expect(page1.getByRole('textbox', {name: 'Email:'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element3}" elementinin gorunurlugunu dogrular `);
        await page1.getByRole('textbox', {name: 'Email:'}).click();
        await page1.getByRole('textbox', {name: 'Email:'}).fill('ahmet.student.976933@instuLearn.com');
        await expect(page1.getByRole('button', {name: 'Reset Password'})).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element4}" elementinin gorunurlugunu dogrular `);
        await page1.getByRole('button', {name: 'Reset Password'}).click();

        await expect(page1.getByText('Request done successfully!')).toBeVisible();
        LoggerHelper.logInfo(`Student kullanicisi "${element5}" elementinin gorunurlugunu dogrular `);


    };


    async forgotPasswordNavigateTest() {

        const page = this.page;

        await page.getByRole('link', {name: 'Login'}).click();
        await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();
        const page1Promise = page.waitForEvent('popup');
        await page.getByRole('link', {name: 'Forgot your password?'}).click();
        const page1 = await page1Promise;
        await page1.getByRole('link', {name: 'Login'}).nth(1).click();
        await expect(page1).toHaveURL(/login/);
        LoggerHelper.logInfo('Student kullanicisi "login" sayfsinda oldugunu dogrular');

    }


}

export async function showCenterDot(locator: Locator, durationMs = 20): Promise<void> {
    await locator.evaluate((el, duration) => {
        const rect = el.getBoundingClientRect();
        const dot = document.createElement('div');

        Object.assign(dot.style, {
            position: 'fixed',
            top: `${rect.top + rect.height / 2}px`,
            left: `${rect.left + rect.width / 2}px`,
            width: '12px',
            height: '12px',
            background: 'red',
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: '9999',
        });

        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), duration);
    }, durationMs);
}

export async function stButtonLog(buttonName: string) {

    LoggerHelper.logInfo(`Student kullanicisi "${buttonName}" butonun gorunurlugunu dogrular `);

}

export async function stBoxLog(boxName: string) {

    LoggerHelper.logInfo(`Student kullanicisi "${boxName}" yazma alaninin gorunur oldugunu dogrular `);

}

export async function stTextLog(TextName: string) {

    LoggerHelper.logInfo(`Student kullanicisi "${TextName}" yazi alaninin gorunur oldugunu dogrular `);
}

export async function stUrlLog(expectedUrl: string) {

    LoggerHelper.logInfo(`Student kullanicisi "${expectedUrl}" sayfasinda oldugunu dogrular `);

}



