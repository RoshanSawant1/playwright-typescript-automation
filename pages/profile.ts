import {Page, expect, Locator} from '@playwright/test';
import testdata from '../Test-Data/profile.json'
import Login from './login';

export default class Profile
{
    public login: Login;
    readonly page: Page;
    readonly personalDetailsTxt: Locator;
    readonly titleTxt: Locator;

    constructor(page:Page, login:Login)
    {
        this.page = page;
        this.login = login;
        this.personalDetailsTxt = page.getByText('Your personal details');
        this.titleTxt = page.getByText('Title');
    }

    async clickOnProfileBtn()
    {
        await this.login.profileBtn.click();
        await expect(this.titleTxt).toBeVisible();
    }

    async verifyPersonalDetailsTxt(data:string = testdata.PersonalMessage)
    {
        await expect(this.personalDetailsTxt).toBeVisible();
        await expect(this.personalDetailsTxt).toHaveText(data);
    }
}