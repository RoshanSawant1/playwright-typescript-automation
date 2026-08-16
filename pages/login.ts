import {Locator, Page, expect} from "@playwright/test";
import testdata from '../Test-Data/registerUser.json'  

export default class Login
{
    readonly page: Page;
    readonly email: Locator;
    readonly password: Locator;
    readonly signInBtn: Locator;
    readonly contactClinicBtn: Locator;
    readonly patientDashboardTxt: Locator;
    readonly profileBtn: Locator;
    readonly signOutBtn: Locator;
    readonly signOutModel: Locator;
    readonly logoutSuccessMsg: Locator;
    readonly signOutBtnOnModel: Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.email = page.getByPlaceholder('Enter your email');
        this.password = page.getByPlaceholder('Enter your password');
        this.signInBtn = page.getByText('Sign In');
        this.contactClinicBtn = page.getByText('Contact Clinic');
        this.patientDashboardTxt = page.locator("//div[text()='Patient']");
        this.profileBtn = page.getByText('Profile');
        this.signOutBtn = page.getByText('Sign Out', {exact:true});
        this.signOutModel = page.getByText('Are you sure you want to sign out?');    
        this.logoutSuccessMsg = page.getByText('Logged out successfully');
        this.signOutBtnOnModel = page.locator("//div[contains(text(),'Are you sure')]//following::span[text()='Sign Out']");
    }
    async enterEmail(data:string = testdata.email)
    {
        await this.email.fill(`${data}@gmail.com`);
        await expect(this.email).toHaveValue(`${data}@gmail.com`);
    }
    async enterPassword(data:string = testdata.password)
    {
        await this.password.fill(data);
        await expect(this.password).toHaveValue(data);
    }
    async clickSignInBtn()
    {
        await this.signInBtn.click();
        await this.verifyContactClinicBtn();
    }
    async verifyContactClinicBtn()
    {
        await expect(this.contactClinicBtn).toBeVisible({timeout: 20000});
    }
    async clickUserDropDown()
    {
        await this.patientDashboardTxt.click();
        await expect(this.profileBtn).toBeVisible();
    }
    async clickSignOutBtn()
    {
        await this.signOutBtn.click();
    }
    async clickSignOutBtnOnModel()
    {
        await this.signOutBtnOnModel.click();
    }
    async verifySignOutModel()
    {
        await expect(this.signOutModel).toBeVisible();
    }
    async verifyLogoutSuccessMsg()
    {
        await expect(this.logoutSuccessMsg).toBeVisible();
    }
    async verifyLoginPage()
    {
        await expect(this.signInBtn).toBeVisible();
    }
    
}