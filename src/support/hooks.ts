import { After, AfterAll, Before, BeforeAll, Status } from '@cucumber/cucumber';
import { chromium, type Browser } from '@playwright/test';
import type { CustomWorld } from './world';

let browser: Browser;

BeforeAll(async function () {
    browser = await chromium.launch({ headless: process.env.HEADED !== '1' });
});

Before(async function (this: CustomWorld) {
    const context = await browser.newContext();
    const page = await context.newPage();
    this.init(browser, context, page);
});

After(async function (this: CustomWorld, scenario) {
    if (scenario.result?.status === Status.FAILED) {
        const screenshot = await this.page.screenshot();
        this.attach(screenshot, 'image/png');
    }
    await this.context.close();
});

AfterAll(async function () {
    await browser.close();
});
