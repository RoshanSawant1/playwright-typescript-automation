import { Locator, Page, expect } from "@playwright/test";
import testdata from '../Test-Data/registerUser.json'

export default class Register
{
    readonly page: Page;
    readonly signUpBtn: Locator;
    readonly yourDetailsTxt: Locator;
    readonly selectTitle: Locator;
    readonly legalFirstName: Locator;
    readonly legalLastName: Locator;
    readonly email: Locator;
    readonly phoneNumber: Locator;
    readonly nextBtn: Locator;
    readonly setYourPasswordTxt: Locator;
    readonly sexAtBirth: Locator;
    readonly day: Locator;
    readonly month: Locator;
    readonly year: Locator;
    readonly password: Locator;
    readonly confirmPassword: Locator;
    readonly iAgreeCheckbox: Locator;
    readonly createAccountBtn: Locator;
    readonly registerSuccessTxt: Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.signUpBtn = page.getByText('Sign Up');
        this.yourDetailsTxt = page.getByText('Your details');
        this.selectTitle = page.getByPlaceholder('Select a title');
        this.legalFirstName = page.getByPlaceholder('Legal First Name');
        this.legalLastName = page.getByPlaceholder('Legal Last Name');
        this.email = page.getByPlaceholder('Email');
        this.phoneNumber = page.getByPlaceholder('Phone Number');
        this.nextBtn = page.getByText('Next');
        this.setYourPasswordTxt = page.getByText('Set your password');
        this.sexAtBirth = page.getByPlaceholder('Sex at Birth');
        this.day = page.getByPlaceholder('Day');
        this.month = page.getByPlaceholder('Month');
        this.year = page.getByPlaceholder('Year');
        this.password = page.getByPlaceholder('Password',{exact:true});
        this.confirmPassword = page.getByPlaceholder('Confirm Password');
        this.iAgreeCheckbox = page.locator("//div[contains(text(),'I agree')]//preceding::input[@type='checkbox'][1]");
        this.createAccountBtn = page.getByText('Create Account');
        this.registerSuccessTxt = page.getByText('Your account has been created successfully. Please sign in to continue.');
    }

    async clickSignUpBtn()
    {
        await this.signUpBtn.click();
        await expect(this.yourDetailsTxt).toBeVisible();
    }
    async selectTitleInDropDown(data:string = testdata.title)
    {
        await this.selectTitle.click();
        await this.selectTitle.fill(data);
        await this.page.keyboard.press('Enter');
        await expect(this.selectTitle).toHaveValue(data);
    }
    async enterLegalFirstName(data:string = testdata.title)
    {
        await this.legalFirstName.fill(data);
        await expect(this.legalFirstName).toHaveValue(data);
    }
    async enterLegalLastName(data:string = testdata.legalLastName)
    {
        await this.legalLastName.fill(data);
        await expect(this.legalLastName).toHaveValue(data);
    }
    async enterEmail(data:string = testdata.email)
    {
        let timestamp = Date.now();
        await this.email.fill(`${data}${timestamp}@gmail.com`);
        await expect(this.email).toHaveValue(`${data}${timestamp}@gmail.com`);
    }
    async enterPhoneNumber(data:string = testdata.phoneNumber)
    {
        await this.phoneNumber.fill(data);
        await expect(this.phoneNumber).toHaveValue(data);
    }  
    async clickNextBtn()
    {
        await this.nextBtn.click();
        await expect(this.setYourPasswordTxt).toBeVisible();
    } 
    async selectSexAtBirth(data:string = testdata.sexAtBirth)
    {
        await this.sexAtBirth.click();
        await this.page.getByText(data, {exact: true}).click();
        await expect(this.sexAtBirth).toHaveValue(data);
    }
    async selectDay(data:string = testdata.day)
    {
        await this.day.click();
        await this.day.fill(data);
        await this.page.keyboard.press('Enter');
        await expect(this.day).toHaveValue(data);
    }
    async selectMonth(data:string = testdata.month)
    {
        await this.month.click();
        await this.page.getByText(data, {exact: true}).click();
        await expect(this.month).toHaveValue(data);
    }
    async selectYear(data:string = testdata.year)
    {
        await this.year.click();
        await this.year.fill(data);
        await this.page.keyboard.press('Enter');
        await expect(this.year).toHaveValue(data);
    }
    async enterPassword(data:string = testdata.password)
    {
        await this.password.fill(data);
        await expect(this.password).toHaveValue(data);
    }
    async enterConfirmPassword(data:string = testdata.password)
    {
        await this.confirmPassword.fill(data);
        await expect(this.confirmPassword).toHaveValue(data);
    }
    async clickIAgreeCheckbox()
    {
        await this.iAgreeCheckbox.check();
        await expect(this.iAgreeCheckbox).toBeChecked();
    }
    async clickCreateAccountBtn()
    {
        await this.createAccountBtn.click();
    }
    async verifyRegisterSuccessMsg()
    {
        await expect(this.registerSuccessTxt).toBeVisible();
    }
}