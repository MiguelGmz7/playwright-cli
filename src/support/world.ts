import { setWorldConstructor, World, type IWorldOptions } from '@cucumber/cucumber';
import type { Browser, BrowserContext, Page } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductPage } from '../../pages/ProductPage';

export class CustomWorld extends World {
    browser!: Browser;
    context!: BrowserContext;
    page!: Page;
    loginPage!: LoginPage;
    productPage!: ProductPage;

    constructor(options: IWorldOptions) {
        super(options);
    }

    init(browser: Browser, context: BrowserContext, page: Page): void {
        this.browser = browser;
        this.context = context;
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.productPage = new ProductPage(page);
    }
}

setWorldConstructor(CustomWorld);
