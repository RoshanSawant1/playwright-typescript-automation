import {test} from '@playwright/test';
import Login from '../../pages/login';

test.describe('Login flow', async () => {
    let login: Login;

    test.beforeEach(async ({page}) => {
        login = new Login(page);
        await page.goto('');
    });

    test('User should login with valid credentials', async () => {
        await test.step('Enter email on login page', async () => {
            await login.enterEmail();
        });
        await test.step('Enter password on login page', async () => {
            await login.enterPassword();
        });
        await test.step('Click on Sign in button', async () => {
            await login.clickSignInBtn();
        });
        //User should able to logout successfully
        await test.step('Click on User Dropdown section on dashboard page', async () => {
            await login.clickUserDropDown();
        });
        await test.step('click on Sign Out button on dashboard page', async () => {
            await login.clickSignOutBtn();
            await login.verifySignOutModel();
        });
        await test.step('Click on Sign out button on Sign out model', async () => {
            await login.clickSignOutBtnOnModel();
        });
        await test.step('Verify Logout success message on login page', async () => {
            await login.verifyLogoutSuccessMsg();
            await login.verifyLoginPage();
        });

    });
    test.afterEach(async ({page}) => {
        page.close();
    })

});