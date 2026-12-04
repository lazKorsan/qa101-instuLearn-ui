import {expect, test} from "@playwright/test";
import {LoggerHelper} from "../../utils/LoggerHelper";
import {ReusableMethods} from "../../utils/ReusableMethods";

test('ST002Store.spec.ts', async ({page}) => {

    // Example kullanicisi site anaSayfasina gider
    const url = process.env.BASE_URL!;
    await page.goto(url);
    LoggerHelper.logInfo(`Example user navigated to "${url}"`);
    const methods = new ReusableMethods(page);
    await methods.verifyUrl(/^https:\/\/qa\.instulearn\.com\/?$/);
    await methods.verifyTitle('Home | InstuLearn');
});