import { test } from "@playwright/test";
import Register from "../../pages/register";

test.describe('User Registration flow', async () => {
    let register: Register;
    test.beforeEach(async({page})=>{
        register = new Register(page); 
        await page.goto('');
    })

    test('Register user by entering required details on register page', async () => {
        await test.step('Click on Sign up button on login page', async () => {
            await register.clickSignUpBtn();
        })
        await test.step('Select Title from select title drop down on Register page', async()=>{
            await register.selectTitleInDropDown();
        })
        await test.step('Enter Legal First Name on register page', async()=>{
            await register.enterLegalFirstName();
        })
        await test.step('Enter Legal Last Name on register page', async()=>{
            await register.enterLegalLastName();
        })
        await test.step('Enter Email on register page', async()=>{
            await register.enterEmail();
        })
        await test.step('Enter Phone Number on register page', async()=>{
            await register.enterPhoneNumber();
        })
        await test.step('Click on Next button on register page', async()=>{
            await register.clickNextBtn();
        })
        await test.step('Select Sex at Birth from drop down on set your password page', async()=>{
            await register.selectSexAtBirth();
        })
        await test.step('Select Day from drop down on set your password page', async()=>{
            await register.selectDay();
        })
        await test.step('Select Month from drop down on set your password page', async()=>{
            await register.selectMonth();
        })
        await test.step('Select Year from drop down on set your password page', async()=>{
            await register.selectYear();
        })
        await test.step('Enter Password on set your password page', async()=>{
            await register.enterPassword();
        })
        await test.step('Enter Confirm Password on set your password page', async()=>{
            await register.enterConfirmPassword();
        })
        await test.step('Click on I Agree checkbox on set your password page', async()=>{
            await register.clickIAgreeCheckbox();
        })
        await test.step('Click on Create Account button on set your password page', async()=>{
            await register.clickCreateAccountBtn();
        })
        await test.step('Verify Register Success message on set your password page', async()=>{
            await register.verifyRegisterSuccessMsg();
        })
    })
    test.afterEach(async ({page}) => {
        page.close();
    })
})