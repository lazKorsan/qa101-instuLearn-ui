import { test, expect } from '@playwright/test';
import {LoggerHelper} from "../../utils/LoggerHelper";

test('STR003VerfiyTextElement TC01 - Transform Your Future with InstuLearn..', async ({ page }) => {

    // Home page
    await page.goto(process.env.BASE_URL!);

    // Text element inside the box container
    await expect(page.getByText('Transform Your Future with InstuLearn... InstuLearn is a comprehensive')).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the "Transform Your Future with InstuLearn" text is visible.');

    await expect(page.getByRole('textbox', { name: 'Search courses and' })).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the "Search courses and" input field is visible.');

    await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
    LoggerHelper.logInfo('Successfully verified that the "Search" button is visible.');

});