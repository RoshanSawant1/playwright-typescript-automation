import { Page, Locator, expect } from "@playwright/test";
import testdata from '../Test-Data/dashboard.json'

export default class Dashboard
{
    readonly page: Page;
    readonly tasks: Locator;
    readonly settings: Locator;
    readonly accountsTxt: Locator;
    readonly editProfileBtn: Locator;
    readonly tasksBlock: Locator;
    readonly searchTaskInput: Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.tasks = page.locator("//a[@href='/tasks' and @data-active='true']");
        this.settings = page.getByText('Settings');
        this.accountsTxt = page.getByText('Accounts');
        this.editProfileBtn = page.getByText('Edit profile');
        this.tasksBlock = page.locator("//div[@role='button' and @aria-label]");
        this.searchTaskInput = page.getByPlaceholder('Search tasks');
    }

    async verifyTasksIsSelected()
    {
        await expect(this.tasks).toBeVisible({timeout: 30000});
    }
    async verifySettingsIsVisible()
    {
        await expect(this.settings).toBeVisible();
    }
    async clickOnSettingsBtn()
    {
        await expect(this.settings).toBeVisible();
        await this.settings.click();
        await expect(this.accountsTxt).toBeVisible();
    }
    async verifyEditProfileBtnIsVisible()
    {
        await expect(this.editProfileBtn).toBeVisible();
    }
    async getTasksBlockCount():Promise<number>
    {
        await expect(this.tasksBlock.first()).toBeVisible();
        return await this.tasksBlock.count();
    }
    async enterSearchTask(data:string)
    {
        await this.searchTaskInput.fill(data);
        await expect(this.searchTaskInput).toHaveValue(data);
    }
    async searchTask()
    {
        let beforeTaskCount = await this.getTasksBlockCount();
        await this.enterSearchTask(testdata.Task);
        let afterTaskCount = await this.getTasksBlockCount();
        expect(afterTaskCount).toBeLessThan(beforeTaskCount);
    }
}