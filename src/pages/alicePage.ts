import { expect, Locator, Page } from '@playwright/test';


export class AlicePage {
    constructor(page: Page) {
        this.page = page;
        this.sideBar = page.locator('[data-testid="chat-sidebar"]');
        this.buttonSay = page.locator('[data-testid="image-doodle-button"]'); // page.locator('div.Organic-Subtitle', { hasText: 'asd' });
        this.sideBarBtn = page.locator('button[type="button"].Button.AliceHeader-IconAndTitle');
        this.newChat = page.locator('[data-testid="new-chat-button"]'); 
        this.yourOrders = page.locator('[data-testid="sidebar-orders"]'); 
        this.promptHub = page.locator('[data-log-node="9euww01-0-17"]'); 


    }


  public async checkSideBar(): Promise<void> {
     await expect(this.sideBarBtn).toBeVisible();
     await expect(this.newChat).toBeVisible();
     await expect(this.newChat).toHaveText('Новый чат');
     await expect(this.yourOrders).toBeVisible();
     await expect(this.yourOrders).toHaveText('Мои заказы');
     await expect(this.promptHub).toBeVisible();
     await expect(this.promptHub).toHaveText('Промптхаб');
 }

//      public async checkSideBar(queryAlice:string): Promise<void> {
//      await expect
//      await expect(this.buttonSay).toHaveValue(queryAlice);
//      await expect(this.page).toHaveTitle(new RegExp(queryAlice));
//  }

    readonly page: Page;
    readonly sideBar: Locator;
    readonly buttonSay: Locator;
    readonly sideBarBtn: Locator;
    readonly newChat: Locator;
    readonly yourOrders: Locator;
    readonly promptHub: Locator;
}

