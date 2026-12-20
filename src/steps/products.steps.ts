import { Given, Then, When } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/world';

Given('We are login as standar_user in the products', async function (this: CustomWorld) {
    await this.loginPage.navigateDirectly();
    await this.loginPage.fillLogin('standard_user', 'secret_sauce');
    await this.loginPage.validateLogin();
});

When('we click the add to cart button of a {string}', async function (this: CustomWorld, product: string) {
    await this.productPage.addToCart(product);
});

When('click in the cart icon', async function (this: CustomWorld) {
    await this.productPage.openCart();
});

Then(
    'a new item should be displayed in Your Cart with the title {string} and correct pricing',
    async function (this: CustomWorld, product: string) {
        await this.productPage.validateItem(product);
    },
);

When('we click the checkout button', async function (this: CustomWorld) {
    await this.productPage.checkout();
});

When('input {string} in First Name', async function (this: CustomWorld, value: string) {
    await this.productPage.fillFirstName(value);
});

When('input {string} in the Last Name', async function (this: CustomWorld, value: string) {
    await this.productPage.fillLastName(value);
});

When('input {string} in the Zip\\/Postal Code', async function (this: CustomWorld, value: string) {
    await this.productPage.fillPostalCode(value);
});

When('click the Continue button', async function (this: CustomWorld) {
    await this.productPage.continue();
});

Then(
    'a new item should be displayed in Checkout: Overview with the title {string} and correct pricing',
    async function (this: CustomWorld, product: string) {
        await this.productPage.validateItem(product);
    },
);

When('we click the finish button', async function (this: CustomWorld) {
    await this.productPage.finish();
});

Then('a {string} message should be displayed', async function (this: CustomWorld, message: string) {
    await this.productPage.validateOrderComplete(message);
});
