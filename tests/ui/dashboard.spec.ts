import {test } from "@playwright/test";
import Login from "../../pages/login";
import Dashboard from "../../pages/dashboard";

test.describe('Dashboard page', async () => {
    let login: Login;
    let dashboard: Dashboard;

    test.beforeEach(async ({page}) => {
        login = new Login(page);
        dashboard = new Dashboard(page);
        await page.goto('');
        await test.step('Enter email on login page', async () => {
            await login.enterEmail();
        });
        await test.step('Enter password on login page', async () => {
            await login.enterPassword();
        });
        await test.step('Click on Sign in button', async () => {
            await login.clickSignInBtn();
        });
    });
    test('Verify Tasks section is selected by default and Contact Clinic and Settings links are visible on dashboard page', async () => {
        await test.step('Verify Tasks section is selected by default on dashboard page', async () => {
            await dashboard.verifyTasksIsSelected();
        });
        await test.step('Verify Contact Clinic link is visible on dashboard page', async () => {
            await login.verifyContactClinicBtn();
        });
        await test.step('Verify Settings link is visible on dashboard page', async () => {
            await dashboard.verifySettingsIsVisible();
        });
    })
    test('Verify user should able to see Edit profile button on Settings page', async () => {
        await test.step('Click on Settings link on dashboard page', async () => {
            await dashboard.clickOnSettingsBtn();
        });
        await test.step('Verify Edit profile button is visible on Settings page', async () => {
            await dashboard.verifyEditProfileBtnIsVisible();
        });
    })
    test('Verify user is able to search tasks and able to see the search results on dashboard page', async () => {
        await test.step('Enter search text in search field on dashboard page and verify search results', async () => {
            await dashboard.searchTask();
        });
    })
    test.afterEach(async ({page}) => {
        page.close();
    })
});