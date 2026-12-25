import {test, expect} from '@playwright/test';
import * as dotenv from 'dotenv';
import {DashboardPage} from "../../pages/DashboardPage";
dotenv.config();

test('DB003HomeBodyTest TC01', async ({page}) => {

    await page.goto(process.env.BASE_URL!);

    // Body'deki ana baslik gorunur olmali
    const bodyTitle = page.getByRole('heading', {level: 1, name: 'Transform Your Future with InstuLearn...'});
    await expect(bodyTitle).toBeVisible();
});

test('DB003HomeBodyTest TC02', async ({page}) => {

    await page.goto(process.env.BASE_URL!);

    // Body'deki search box gorunur ve aktif olmali
    const bodySearchBox = page.getByRole('textbox', {name: 'Search courses and instructors...'});
    await expect(bodySearchBox).toBeVisible();
    await expect(bodySearchBox).toBeEnabled();
    await expect(bodySearchBox).toBeEditable();

    /**toBeEnabled elementin disabled olmadığına bakar.
     * toBeEditable ise ayrıca readonly olmadığını, yani içine gerçekten yazı yazılabildiğini kontrol eder.*/
});

test('DB003HomeBodyTest TC03', async ({page}) => {

    await page.goto(process.env.BASE_URL!);

    // Body'deki Search butonu gorunur ve aktif olmali
    const bodySearchButton = page.getByRole('button', {name: 'Search', exact: true});
    await expect(bodySearchButton).toBeVisible();
    await expect(bodySearchButton).toBeEnabled();
});

// ===================== PAGE METOTLARI ILE =====================

test('DB003HomeBodyTest TC01 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(process.env.BASE_URL!);
    await dashboardPage.dbVerifyElementsVisible(['Body title']);
});

test('DB003HomeBodyTest TC02 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(process.env.BASE_URL!);
    await dashboardPage.dbVerifyElementsVisible(['Body search']);
    await dashboardPage.dbVerifyElementsEnabled(['Body search']);
    await dashboardPage.dbVerifyElementsEditable(['Body search']);
});

test('DB003HomeBodyTest TC03 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(process.env.BASE_URL!);
    await dashboardPage.dbVerifyElementsVisible(['Body search button']);
    await dashboardPage.dbVerifyElementsEnabled(['Body search button']);
});