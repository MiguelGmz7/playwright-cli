import { expect, type Locator, type Page } from '@playwright/test';

export class ProductPage {
    readonly page: Page;
    readonly cartIcon: Locator;
    readonly checkoutButton: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly postalCode: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly completeHeader: Locator;
    private readonly prices = new Map<string, string>();

    constructor(page: Page) {
        this.page = page;
        this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        this.firstName = page.getByRole('textbox', { name: 'First Name' });
        this.lastName = page.getByRole('textbox', { name: 'Last Name' });
        this.postalCode = page.getByRole('textbox', { name: 'Zip/Postal Code' });
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.finishButton = page.getByRole('button', { name: 'Finish' });
        this.completeHeader = page.locator('[data-test="complete-header"]');
    }

    // Item container used in the inventory, cart and checkout overview pages.
    item(productName: string): Locator {
        return this.page.locator('[data-test="inventory-item"]').filter({ hasText: productName });
    }

    async addToCart(productName: string): Promise<void> {
        const item = this.item(productName);
        this.prices.set(productName, await item.locator('[data-test="inventory-item-price"]').innerText());
        await item.getByRole('button', { name: 'Add to cart' }).click();
    }

    async openCart(): Promise<void> {
        await this.cartIcon.click();
    }

    // Used for both "Your Cart" and "Checkout: Overview" pages.
    async validateItem(productName: string): Promise<void> {
        const item = this.item(productName);
        await expect(item.locator('[data-test="inventory-item-name"]')).toHaveText(productName);
        await expect(item.locator('[data-test="inventory-item-price"]')).toHaveText(this.prices.get(productName)!);
    }

    async checkout(): Promise<void> {
        await this.checkoutButton.click();
    }

    async fillFirstName(value: string): Promise<void> {
        await this.firstName.fill(value);
    }

    async fillLastName(value: string): Promise<void> {
        await this.lastName.fill(value);
    }

    async fillPostalCode(value: string): Promise<void> {
        await this.postalCode.fill(value);
    }

    async continue(): Promise<void> {
        await this.continueButton.click();
    }

    async finish(): Promise<void> {
        await this.finishButton.click();
    }

    async validateOrderComplete(message: string): Promise<void> {
        await expect(this.completeHeader).toHaveText(message);
    }
}
