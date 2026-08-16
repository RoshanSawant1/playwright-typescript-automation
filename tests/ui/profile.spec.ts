import { Page, test } from "@playwright/test";
import Login from "../../pages/login";
import Profile from "../../pages/profile";

test.describe('Profile page', async () => {
    let login: Login;
    let profile: Profile;
    test.beforeEach(async ({page}) => {
        login = new Login(page);
        profile = new Profile(page, login);
        await page.goto('');
    });
    test('Verify Personal details message on profile page', async () => {
        await test.step('Enter email on login page', async () => {
            await login.enterEmail();
        });
        await test.step('Enter password on login page', async () => {
            await login.enterPassword();
        });
        await test.step('Click on Sign in button', async () => {
            await login.clickSignInBtn();
        });
        await test.step('Click on User Dropdown section on dashboard page', async () => {
            await login.clickUserDropDown();
        });
        await test.step('Click on Profile button on dashboard page', async () => {
            await profile.clickOnProfileBtn();
        });
        await test.step('Verify Personal details message on profile page', async () => {
            await profile.verifyPersonalDetailsTxt();
        });
    });
    test.afterEach(async ({page}) => {
        page.close();
    })
});