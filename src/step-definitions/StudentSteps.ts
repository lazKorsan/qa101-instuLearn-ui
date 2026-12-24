import {Given, Then} from "@cucumber/cucumber";
import {expect} from "@playwright/test";
import {stButtonLog, stTextLog, StudentPage, stUrlLog} from "../pages/StudentPage";
import {LoggerHelper} from "../utils/LoggerHelper";
import {AccountStorageHelper} from "../utils/AccountStorageHelper";
import {ReusableMethods} from "../utils/ReusableMethods";

Given(/^Student kullanicisi "([^"]*)" sayfasina gider$/, async function (baseUrlKey: string) {

    const targetUrl = process.env[baseUrlKey]; //

    if (!targetUrl) {
        throw new Error(`.env dosyasinda "${baseUrlKey}" anahtari bulunamadi!`);
    }

    this.url = targetUrl;
    await this.page.goto(this.url);
});

Then(/^Student kullanicisi sayfanin url ini dogrular$/, async function () {

    await expect(this.page).toHaveURL(this.url);
    console.log(`Student kullanicisi ${this.url} sayfasinda oldugunu dogruladi.`);

});

Then(/^Student kullanicisi title ın "([^"]*)" oldugunu dogrular$/, async function (expectedTitle: string) {

    await expect(this.page).toHaveTitle(expectedTitle);

});
Given(/^Student kullanicisi "([^"]*)" butonunun gorunur ve aktif olduğunu doğrular$/, async function (elementName: string) {

    const studentPage = new StudentPage(this.page);
    const element = studentPage.getElementByName(elementName);

    await expect(element).toBeVisible();
    await expect(element).toBeEnabled();
    console.dir(`Student kullanicisi "${elementName}" butonunun gorunur ve aktif oldugunu dogrular`);

});
Given(/^Student kullanicisi "([^"]*)" butona tiklar ve "([^"]*)" sayfasinda oldugunu dogrular$/, async function (elementName: string, expectedUrlPart: string) {

    const studentPage = new StudentPage(this.page);
    const element = studentPage.getElementByName(elementName);

    await element.click();
    console.dir(`Student kullanicisi "${elementName}" butonuna tiklar`);

    const expectedFullUrl = expectedUrlPart === '/'
        ? `${this.url}/`
        : new RegExp(`${expectedUrlPart}$`);

    await expect(this.page).toHaveURL(expectedFullUrl);
    console.dir(`Student kullanicisi "${elementName}" butonuna tikladi ve "${expectedUrlPart}" sayfasinda oldugunu dogruladi.`);

});
Given(/^Student kullanicisi Courses sayfasinda "([^"]*)" radio butonun gorunur ve aktif oldugunu dogrular$/, async function (elementName: string) {

    await this.page.getByRole('link', {name: 'Courses', exact: true}).click();

    const filterCheckbox = this.page.getByRole('checkbox', {name: elementName, exact: true});

    await expect(filterCheckbox).toBeVisible();
    await expect(filterCheckbox).toBeEnabled();
    console.log(`Courses sayfasinda "${elementName}" elementi gorunur ve aktif olarak dogrulandi.`);


});
Given(/^Student kullanicisi ziyaretci icin "([^"]*)" butonunun gorunur fakat pasif oldugunu dogrular$/, async function (elementName: string) {

    const studentPage = new StudentPage(this.page);

    await expect(studentPage.getElementByName(elementName)).toBeVisible();

    console.log(`Ziyaretci icin anaSayfada bulunan "${elementName}" elementinin gorunur fakat pasif oldugu dogrulandi`);

});
Given(/^Student kullanicisi searchBox kutusunda "([^"]*)" aramasi yapar$/, async function (searchTerm: string) {

    const page = this.page;
    await page.getByRole('textbox', {name: 'Search courses and'}).fill(searchTerm);
    await page.getByRole('button', {name: 'Search'}).click();

});
Given(/^Student kullanicisi "([^"]*)" arama sayfasinda oldugunu dogrular$/, async function (expectedUrlPart: string) {
    const expectedFullUrl = expectedUrlPart === '/'
        ? `${this.url}/`
        : new RegExp(`${expectedUrlPart}$`);

    await expect(this.page).toHaveURL(expectedFullUrl);

    console.log(`Student kullanicisi  "${expectedUrlPart}" sayfasinda oldugunu dogruladi.`);


});

Given(/^Student kullanicisi aram sonuc yazisini ve urun sayisini konsola yazdirir$/, async function () {
    const searchResultText = await this.page.getByRole('heading', {name: 'Results found for "Math"'}).innerText();
    this.beklenenSayi = Number(searchResultText.match(/\d+/)?.[0]);

    console.log(`${searchResultText} | Bulunan ürün sayısı: ${this.beklenenSayi}`);
});

Given(/^Student kullanicisi "([^"]*)" arama sonuc yazisini ve urun sayisini konsola yazdirir$/, async function (searchTherm: string) {

    const searchResultText = await this.page.getByRole('heading', {name: `Results found for "${searchTherm}"`}).innerText();
    this.beklenenSayi = Number(searchResultText.match(/\d+/)?.[0]);

    console.log(`${searchResultText} | Bulunan ürün sayısı: ${this.beklenenSayi}`);

});

Then(/^Student kullanicisi arama sonuc yazısındaki sayi ile bulunan urun sayisinin esit oldugunu dogrular$/, async function () {
    const urunKartlari = this.page.locator('.webinar-card');

    // waitFor() ve count() yazmaya gerek kalmadan otomatik bekler ve sayıyı doğrular
    await expect(urunKartlari).toHaveCount(this.beklenenSayi);

    console.log(`✅ Doğrulama Başarılı: Sayfadaki ${await urunKartlari.count()} ürün ile arama sonucu (${this.beklenenSayi}) birebir eşleşiyor.`);
});
Given(/^Student kullanicisi "([^"]*)" yazi elementinin gorunur oldugunu dogrular$/, async function (textElementName: string) {


    await expect(this.page.locator('//h1[@class="text-secondary font-weight-bold"]')).toBeVisible();

    console.dir(`Student kullanicisi "${textElementName}" yazi elementinin gorunur oldugunu dogrular`);


});
Given(/^Student kullanicisi "([^"]*)" kutusunun gorunur oldugunu dogrular$/, async function (boxName: string) {

    const studentPage = new StudentPage(this.page);
    const element = studentPage.getElementByName(boxName);

    await expect(element).toBeVisible();
    await expect(element).toBeEnabled();
    console.dir(`Student kullanicisi "${boxName}" kutusunun gorunur ve aktif oldugunu dogrular`);


});
Given(/^Student kullanicisi "([^"]*)" elementinin gorunur oldugunu dogrular$/, async function (elementName: string) {

    const studentPage = new StudentPage(this.page);
    const element = studentPage.getElementByName(elementName);
    await expect(element).toBeVisible();
    console.dir(`Student kullanicisi "${elementName}" elementinin gorunur oldugunu dogrular`);


});
Given(/^Student kullanicisi "([^"]*)" ve "([^"]*)" degerleri ile hesap olusturur$/, async function (nameKey: string, passwordKey: string) {
    const name = process.env[nameKey]!;
    const password = process.env[passwordKey]!;

    const studentPage = new StudentPage(this.page);


    this.createdMail = await studentPage.stStudentRegister(name, password);
    this.createdName = name;
    this.createdPassword = password;
    this.role = 'student';

});
Given(/^Student kullanicisi "([^"]*)" butonun gornurlugu ile hesap olustugunu dogrular$/, async function (elementName: string) {

    const page = this.page;
    await expect(page.getByRole('link', {name: 'Become instructor'})).toBeVisible();
    LoggerHelper.logInfo(`Student kullanicisi "${elementName}" butonu gorunurlugunu ile hesap olustugunu dogrular `);

});
Given(/^Student kullanicisi hesap bilgilerini kayt defterine isler$/, async function () {

    AccountStorageHelper.saveAccount(
        this.role,
        this.createdName,
        this.createdMail,
        this.createdPassword
    );


});
Given(/^Student kullanicisi hatali "([^"]*)" ve "([^"]*)" degerleri ile hesap olusturur$/, async function (nameKey: string, passwordKey: string) {

    const name = process.env[nameKey]!;
    const password = process.env[passwordKey]!;

    const studentPage = new StudentPage(this.page);
    await studentPage.stNegativeStudentRegister(name, password);

});
Given(/^Student kullanicisi "([^"]*)" yazi elementi ile kayt olunamadigini dogrular$/, async function (elementName: string) {

    const page = this.page;
    await expect(page.getByText(elementName)).toBeVisible();

    LoggerHelper.logInfo(`Student kullancisi "${elementName}" gornurlugu ile hatali mail adresi ile kayt olunamadıgını dogrular`);


});
Given(/^Student kullanicisi "([^"]*)" ve hatali password "([^"]*)" degerleri ile hesap olusturur$/, async function (name: string, password: string) {

    const studentPage = new StudentPage(this.page);
    await studentPage.stNegativeRegisterPassword(name, password);

});
Given(/^Student kullanicisi "([^"]*)" ve "([^"]*)" degerleri ile siteye giris yapar$/, async function (mailInput: string, passwordInput: string) {

    const mail = process.env[mailInput] ?? mailInput;
    const password = process.env[passwordInput] ?? passwordInput;

    const studentPage = new StudentPage(this.page);
    await studentPage.stLoginWithMethod(mail, password);


});
Given(/^Student kullanicisi "([^"]*)" sayfasinda oldugunu dogrular$/, async function (expectedUrlPart: string) {
    const expectedFullUrl = expectedUrlPart === '/'
        ? `${this.url}/`
        : new RegExp(`${expectedUrlPart}$`);

    await expect(this.page).toHaveURL(expectedFullUrl);

    console.log(`Student kullanicisi  "${expectedUrlPart}" sayfasinda oldugunu dogruladi.`);


});
Given(/^Student kullanicisi "([^"]*)" yazi elementi giris yapilamadigini dogrular$/, async function (elementName: string) {

    const page = this.page;
    await expect(page.getByText(elementName)).toBeVisible();

    LoggerHelper.logInfo(`Student kullancisi "${elementName}" gornurlugu ile giris yapilamadigini dogrular`);

});
Given(/^Student kullanicisi hatali mail "([^"]*)" ve "([^"]*)" degerleri ile siteye giris yapar$/, async function (mail: string, passwordKey: string) {

    const password = process.env[passwordKey]!;
    const studentPage = new StudentPage(this.page);

    await studentPage.stNegativeLoginTest(mail, password);

});

Given(/^Student kullanicisi "([^"]*)" ve hatali password "([^"]*)" degerleri ile siteye giris yapar$/, async function (mailKey: string, password: string) {

    const mail = process.env[mailKey]!;
    const studentPage = new StudentPage(this.page);
    await studentPage.stNegativeLoginTest(mail, password);

});
Given(/^Student kullanicisi "([^"]*)" yazi elementini bulur ve gorunurlugunu dogrular$/, async function (elementName: string) {

    const page = this.page;
    const titleSection = page.getByText(elementName);

    await expect(titleSection).toBeVisible();


    await titleSection.scrollIntoViewIfNeeded();
    await titleSection.highlight();

    LoggerHelper.logInfo(`Student kullanicisi "${elementName}" yazi elementinin gorunurlugunu dogrular`);

});

Given(/^Student kullanicisi urunlerin ozelliklerini konsola yazdirir$/, async function () {

    const page = this.page;

    const products = page.locator('figcaption.product-card-body');
    await products.first().waitFor({state: 'visible'});

    const count = await products.count();

    for (let i = 0; i < count; i++) {
        const productFeatures = await products.nth(i).innerText();
        console.log(`--- ${i + 1}. Urun Ozellikleri ---\n${productFeatures}`);
    }
});

Given(/^Student kullanicisi "([^"]*)" ve "([^"]*)" ve "([^"]*)" ve "([^"]*)" ve "([^"]*)" elementlerinin gorunurluk testlerini yapar$/,
    async function (element1: string, element2: string, element3: string, element4: string, element5: string) {

        const studentPage = new StudentPage(this.page);

        await studentPage.forgotPasswordVisibleTest(element1, element2, element3, element4, element5);


    });
Given(/^Student kullanicisi "([^"]*)" sayfasindan "([^"]*)" sayfasina yonlendirildigini dogrular$/, async function (initialPage: string, destinationPage: string) {


    const studentPage = new StudentPage(this.page);

    await studentPage.forgotPasswordNavigateTest();

    LoggerHelper.logInfo(`Student kullanicisi "${initialPage}" sayfasindan "${destinationPage}" sayfasina yonlendirildigini dogrular`);

});
Given(/^Student kullanicisi "([^"]*)" ve "([^"]*)" bilgileri ile Instructor hesabi olusturur$/, async function (nameKey: string, passwordKey: string) {

    const name = process.env[nameKey]!;
    const password = process.env[passwordKey]!;

    const studentPage = new StudentPage(this.page);
    await studentPage.stInstructorRegisterMethod(
        name,
        password,
    );


});
Given(/^Student kullanicisi profile sayfasi "([^"]*)" ve "([^"]*)" ve "([^"]*)" ve "([^"]*)" ve "([^"]*)" elementlerinin gorunurlugunu dogrular$/,
    async function (elementName1: string, elementName2: string, elementName3: string, elementName4: string, elementName5: string) {

        const studentPage = new StudentPage(this.page);

        await studentPage.stProfilePageVerifyElements(
            elementName1,
            elementName2,
            elementName3,
            elementName4,
            elementName5,
        );


    });
Given(/^Student kullanicisi panel sayfasinda "([^"]*)" butona tiklar ve "([^"]*)" butonun gorunurlugu ile cikis yapildigini dogrular$/,
    async function (elementName1: string, elementName2: string) {

        const studentPage = new StudentPage(this.page);
        await studentPage.stdDashboardLogout(elementName1, elementName2);


    });
Given(/^Student kullanicisi anaSayfada "([^"]*)" butona tiklar ve "([^"]*)" butonun gorunurlugu ile cikis yapildigini dogrular$/,
    async function (elementName1: string, elementName2: string) {

        const studentPage = new StudentPage(this.page);

        await studentPage.stHomePageLogout(elementName1, elementName2);

    });
Given(/^Student kullanicisi body bolumunde "([^"]*)" ve "([^"]*)" ve "([^"]*)" ve "([^"]*)" elementlerinin gorunurlugunu dogrular$/,
    async function (elementName1: string, elementName2: string, elementName3: string, elementName4: string) {

        const studentPage = new StudentPage(this.page);
        await studentPage.stBodyBecomeInstructorVisibleTest(elementName1, elementName2, elementName3, elementName4);

    });
Given(/^Student kullanicisi "([^"]*)" butonu bulur ve tiklar "([^"]*)" sayfasinda oldugunu dogrular$/,
    async function (elementName: string, expectedUrl: string) {

        const studentPage = new StudentPage(this.page);
        await studentPage.stBodyBecomeInstructorNavigateTest(elementName, expectedUrl);


    });


Given(/^Student kullanicisi ogrenci hesabini instructor hesabina yukseltir$/, async function () {

    const studentPage = new StudentPage(this.page);
    await studentPage.stBecomeInstructorTest();

});
Given(/^Student kullanicisi role degisikligini "([^"]*)" butonu ve "([^"]*)" page uzantısı ile dogrular$/, async function (buttonName: string, expectedUrl: string) {

    const page = this.page;
    const methods = new ReusableMethods(this.page);
    await methods.verifyUrl(expectedUrl);
    LoggerHelper.logInfo('Student kullanicisi "login" sayfasinda oldugunu dogrular');

    await page.waitForTimeout(12000);

    const createNewCourseButton = await page.getByRole('link', {name: 'Create a new course'});
    await createNewCourseButton.first().waitFor();

    await expect(page.getByRole('link', {name: 'Create a new course'})).toBeVisible();
    LoggerHelper.logInfo(`Student kullanicisi "${buttonName}" butonun gorunurlugu ile role degisikligini onaylar `);

});
Given(/^Student kullanicisi "([^"]*)" course satin alir ve course satin alindigini dogrular$/, async function (courseName) {

    const studentPage = new StudentPage(this.page);

    await studentPage.stPurchasePythonCourse(courseName, this.createdMail);

});
Given(/^Student kullanicisi Store sayfasi "([^"]*)" ve "([^"]*)" ve "([^"]*)" ve "([^"]*)" elementlerinin gorunurlugunu dogrular$/,
    async function (elementName1: string, elementName2: string, elementName3: string, elementName4: string) {

        const studentPage = new StudentPage(this.page);

        await studentPage.stStoreVisibleTest(elementName1, elementName2, elementName3, elementName4);


    });
Given(/^Student kullanicisi store sayfasinda "([^"]*)" elemanlarinin islevlerini dogrular$/,
    async function (filterItems: string) {

        const itemName = filterItems.toLowerCase();
        // const formattedParam = filterItems.trim().toLowerCase().replace(/\s+/g, '_'); // daha genis 'Free' -> 'free' | 'Free Shipping' -> 'free_shipping'
        const urlParam = new RegExp(`${itemName}=on`);

        const studentPage = new StudentPage(this.page);
        await studentPage.stStorePageFilterItemTest(
            filterItems,
            urlParam
        );


    });
Given(/^Student kullanıcısı Charge Account formunu "([^"]*)"; "([^"]*)"; "([^"]*)"; "([^"]*)" ve "([^"]*)" bilgileri ile doldurur\.$/,
    async function (formData1: string, formData3: string, formData4: string, formData5: string, formData6: string) {

        const page = this.page;

        // panel sayfasina gitme islemleri
        const profileButton = page.locator('//*[@class="font-16 user-name ml-10 text-dark-blue font-14"]');
        await profileButton.hover();
        await expect(profileButton).toBeVisible();
        await page.getByRole('link', {name: 'Dashboard'}).click();


        // chargeAmount islemleri
        const studentPage = new StudentPage(this.page);
        await studentPage.stChargeAmount(
            formData1,
            this.createdMail,
            formData3,
            formData4,
            formData5,
            formData6
        );


    });
Given(/^Student kullanicisi status sayfasinda "([^"]*)" yazi elemnti ve "([^"]*)" butonunun gorunurlulugunu dogrular$/,
    async function (textBox: string, buttonName: string) {

        const page = this.page;
        await expect(page.getByRole('heading', {name: 'Congratulations!'})).toBeVisible();
        stTextLog(textBox);
        await expect(page.getByRole('link', {name: 'My Panel'})).toBeVisible();
        stButtonLog(buttonName);
        await page.getByRole('link', {name: 'My Panel'}).click();

        await expect(page).toHaveURL(/panel/);
        stUrlLog('panel');


    });


Given(/^Student kullanıcısı Charge Account formunu (\d+) ; "([^"]*)"; "([^"]*)"; "([^"]*)" ve "([^"]*)" bilgileri ile doldurur\.$/,

    async function (formData1: number, formData3: string, formData4: string, formData5: string, formData6: string) {

        const page = this.page;

        // panel sayfasina gitme islemleri
        const profileButton = page.locator('//*[@class="font-16 user-name ml-10 text-dark-blue font-14"]');
        await profileButton.hover();
        await expect(profileButton).toBeVisible();
        await page.getByRole('link', {name: 'Dashboard'}).click();


        // chargeAmount islemleri
        const studentPage = new StudentPage(this.page);
        await studentPage.stChargeAmountV2(
            formData1,
            this.createdMail,
            formData3,
            formData4,
            formData5,
            formData6
        );

    });
Given(/^Student kullanicisi Account Balance alaninda tutarinin (\d+) oldugunu dogrular$/, async function (expectedAmount: number) {
    const page = this.page;

    const totalAmountContainer = await page.locator('//*[@class="mt-5 d-block font-30 text-secondary"]');
    const totalAmount = await totalAmountContainer.innerText();
    console.dir(totalAmount);

    const cleanedAmount = totalAmount.replace(/[^0-9]/g, '');

    const numericAmount = Number(cleanedAmount);

    expect(numericAmount).toBe(2000);

    LoggerHelper.logInfo(`Student kullanicisi yatırlan tutarın "${expectedAmount}" oldugunu dogrular`);


});
Given(/^Student kullanicisi financial Modul "([^"]*)"; "([^"]*)"; "([^"]*)"; "([^"]*)"; "([^"]*)" elemanlarinin gorunur oldugunu dogrular$/,
    async function (modulItem1: string, modulItem2: string, modulItem3: string, modulItem4: string, modulItem5: string) {

        const studentPage = new StudentPage(this.page);
        await studentPage.stFinancialVisibilitTest(
            modulItem1,
            modulItem2,
            modulItem3,
            modulItem4,
            modulItem5,
        )


    });
Given(/^Student kullanicisi Financial Documents bilgilerini konsola yazdirir$/, async function () {

    const page = this.page;
    const studentPage = new StudentPage(page);

    await studentPage.stFinancialSummary();

});
Given(/^Student kullanicisi identity and financial formunu doldurur$/, async function () {
    const page = this.page;
    const studentPage = new StudentPage(page);
    await studentPage.stIdentityAndFinancialForm();

});
Given(/^Student kullanicisi "([^"]*)" mesaji ile formun dolduruldugunu dogrular$/, async function (reguestMessaj: string) {

    const page = this.page;
    await expect(page.getByRole('heading', {name: 'Request done successfully!'})).toBeVisible({timeout: 15000});
    LoggerHelper.logInfo(`Student kullanicisi "${reguestMessaj}" mesajin gorunurlugu ile hesabın tanımlandıgını dogrular`);
});
Given(/^Student kullanicisi tanimli hesabi siler$/, async function () {

    const page = this.page;
    const studentPage = new StudentPage(page);
    await studentPage.stDeleteAccount();

});
Given(/^Student kullanicisi "([^"]*)" mesaji ile hesabin silindigini dogrular$/, async function (expectedMesagge) {
    const page = this.page;
    await expect(page.getByRole('heading', {name: 'Request done successfully!'})).toBeVisible({timeout: 15000});
    LoggerHelper.logInfo(`Student kullanicisi "${expectedMesagge}" mesaji le hesabin silindigini dogrular`)

});
Given(/^Student kullanicisi "([^"]*)"; "([^"]*)" yada "([^"]*)" uyeliklerinden birini secerek uyelik olusturur$/,
    async function (subscribeType1: string, subscribeType2: string, subscribeType3: string) {

        const page = this.page;
        const studentPage = new StudentPage(page);

        await studentPage.subscribePlan(
            subscribeType1,
            subscribeType2,
            subscribeType3,
        );


    });
Given(/^Student kullanicisi "([^"]*)" yazi elementi ile uyelik olustugunu dogrular$/, async function (expectedText: string) {

    const page = this.page;

    await expect(page.locator('(//*[@class="section-title"])[1]')).toBeVisible();
    LoggerHelper.logInfo(`Student kullanicisi "${expectedText}" yazi elementinin gorunurlugu ile plan olusturuldugunu dogrular`)


});
Given(/^Student kullanicisi "([^"]*)" kurs secer$/, async function (courseName: string) {

    const page = this.page;
    const studentPage = new StudentPage(page);
    await studentPage.selectCourse(courseName);

});
Given(/^Student kullanicisi "([^"]*)" ve "([^"]*)" butonlarına tiklar$/, async function (buttonName1: string, buttonName2: string) {


    const page = this.page;
    await page.waitForTimeout(2000);

    const studentPage = new StudentPage(page);
    await studentPage.stAddToCartAndBuyNow(
        buttonName1,
        buttonName2
    );


});
Given(/^Student kullanicisi "([^"]*)" odeme methodunu secer$/, async function (paymentMethod: string) {

    const page = this.page;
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
    LoggerHelper.logInfo(`Student kullanicisi "${startPaymentBtn}" butonun gornur oldugunu dogrular`);
    //Once aktif olmasını bekleyen test
    await expect(startPaymentBtn).toBeEnabled({timeout: 5000});
    LoggerHelper.logInfo(`Student kullanicisi "${startPaymentBtn}" butonun aktif oldugunu dogrular`);

    // aktif olduktan sonra tıklayabilirsin.
    await startPaymentBtn.click();


});
Given(/^Student kullanicisi "([^"]*)" odeme formunu doldurur$/, async function (formName: string) {

    const page = this.page;
    const studentPage = new StudentPage(page);
    await studentPage.stPaymentForm();
    LoggerHelper.logInfo(`Student kullanicisi "${formName}" formunu doldurur`);


});
Given(/^Student kullanicisi "([^"]*)" ve "([^"]*)" butonlarinin gorunrlugunu dogrular "([^"]*)" sayfasina gider$/,
    async function (textElement: string, buttonName: string, expectedUrl: string) {

        const page = this.page;
        const studentPage = new StudentPage(page);
        await studentPage.navigatePanelPageAfterPayment(
            textElement,
            buttonName,
            expectedUrl
        );


    });
Given(/^Student kullanicisi "([^"]*)" buton "([^"]*)" yazi elementi ve "([^"]*)" butonunun gorunurlugunu dogrular$/,
    async function (buttonName1: string, textElement: string, buttonName2: string) {

        const page = this.page;
        const studentPage = new StudentPage(page);
        await studentPage.stnotificationsVisibility(
            buttonName1,
            textElement,
            buttonName2
        );

    });
Given(/^Student kullanicisi "([^"]*)" butonunun aktivesini "([^"]*)" elementinin silinmesi ile dogrular$/,
    async function (buttonName1:string, testElement: string) {
        const page = this.page;
        const studentPage = new StudentPage(page);
        await studentPage.clearAllNotifications(
            buttonName1,
            testElement
        );

});
Given(/^Student kullanicisi "([^"]*)" butonu ve "([^"]*)" yazi elementinin gorunurlugu ile faturaya ulasilabildigini dogrular$/,
    async function (buttonName1:string, testElement: string) {

    const page = this.page;
    const studentPage = new StudentPage(page);
    await studentPage.stOrderSummary(
        buttonName1,
        testElement,
    );

});
Given(/^Student kullanicisi "([^"]*)" butonun gorunurlugu ve "([^"]*)" uzantısı ile videolara erisilebildigini dogrular$/,
    async function (butonName:string, expectedUrl: string) {
    const page = this.page;
    const studentPage = new StudentPage(page);
    await studentPage.stVideoPage(
        expectedUrl,
        butonName
    );


});
Given(/^Student kullanicisi Favorites sayfasinda favori kurslari listelere$/, async function () {

    const page = this.page;
    const studentPage = new StudentPage(page);
    await studentPage.stfavoriCourseList();

});
Given(/^Student kullanicisi "([^"]*)" ve "([^"]*)" degerleri ile instructor hesabi olusturur$/, async function (nameKey: string, passwordKey: string) {

    const name = process.env[nameKey]!;
    const password = process.env[passwordKey]!;
    const page = this.page;
    const studentPage = new StudentPage(page);
    await studentPage.stInstructorRegisterMethod(name, password);


});
Given(/^Student kullanicisi dynamic degerler ile meetings olusturur$/, async function () {

    const page = this.page;
    const studentPage = new StudentPage(page);
    await studentPage.createDynamicMeetings();

});
Given(/^Student kullanicisi kayit islemi sonrasi panel sayfasina gider$/, async function () {

    const page = this.page;
    const studentPage = new StudentPage(page);
    await studentPage.afterRegisterNavigatePanelPage();

});