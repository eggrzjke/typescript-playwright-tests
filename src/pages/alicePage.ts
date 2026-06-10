import { expect, Locator, Page } from '@playwright/test';

export class AlicePage {
    constructor(page: Page) {
        this.page = page;
        this.sideBar = page.locator('[data-testid="chat-sidebar"]');
        this.buttonSay = page.locator('[data-testid="image-doodle-button"]'); // page.locator('div.Organic-Subtitle', { hasText: 'asd' });
        this.sideBarBtn = page.locator('button[type="button"].Button.AliceHeader-IconAndTitle');
        this.newChat = page.locator('[data-testid="new-chat-button"]'); 
        this.yourOrders = page.locator('[data-testid="sidebar-orders"]'); 
        this.promptHub = page.locator('a[href*="prompthub"]'); 
        this.buttonEnter = page.locator('[data-testid="chat-list-wrapper"] >> button'); 
        this.buttonSettings = page.locator('[data-testid="settings-icon-button"]'); 
        this.buttonAliceSays = page.locator('[data-testid="image-doodle-button"]');
        this.buttonAliceSays = page.locator('.ImageDoodle-Title:has-text("Яндекс Дропс с Алисой Al")');
    }

 public async checkSideBarVisibleAndText(): Promise<void> {
     await expect(this.sideBarBtn).toBeVisible();
     await expect(this.newChat).toBeVisible();
     await expect(this.newChat).toHaveText('Новый чат');
     await expect(this.promptHub).toBeVisible();
     await expect(this.promptHub).toHaveText('Промптхаб');
     await expect(this.buttonEnter).toBeVisible();
     await expect(this.buttonEnter).toHaveText("Войти");
     await expect(this.buttonSettings).toBeVisible();
     await expect(this.buttonSettings).toHaveText("Настройки");
 }

 public async checkSideBarClickableAndHaveUrl(): Promise<void> {
     await (this.sideBarBtn).click();
     await expect(this.page).toHaveURL(new RegExp(/passport/)); 
     await (this.page).goBack();
     await (this.newChat).click();
     await expect(this.page).toHaveURL(new RegExp(/passport/));

 }
 
    readonly page: Page;
    readonly sideBar: Locator;
    readonly buttonSay: Locator;
    readonly sideBarBtn: Locator;
    readonly newChat: Locator;
    readonly yourOrders: Locator;
    readonly promptHub: Locator;
    readonly buttonEnter: Locator;
    readonly buttonSettings: Locator;
    readonly buttonAliceSays: Locator;
}   

