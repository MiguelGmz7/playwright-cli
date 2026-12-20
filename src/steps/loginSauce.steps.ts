import { Given, Then, When } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/world';

Given('the user is on the Sauce Demo login page', async function (this: CustomWorld) {
    await this.loginPage.navigateDirectly();
});

When(
    'the user logs in with username {string} and {string} as password',
    async function (this: CustomWorld, username: string, password: string) {
        await this.loginPage.fillLogin(username, password);
    },
);

Then('the error {string} is displayed', async function (this: CustomWorld, error: string) {
    await this.loginPage.errorMessage(error);
});

Then('the user is correctly loged into the app', async function (this: CustomWorld) {
    await this.loginPage.validateLogin();
});
