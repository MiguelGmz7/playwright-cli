import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly infoBanner: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.infoBanner = page.locator("[data-test='error']");
    }

    async navigateDirectly(): Promise<void> {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async fillLogin(username: string, password: string): Promise<void> {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async errorMessage(error: string): Promise<void> {
        await expect(this.infoBanner).toContainText(error);
    }

    async validateLogin(): Promise<void> {
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
    }
}