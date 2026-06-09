import { Locator, Page } from '@playwright/test';


export class MainPage {
    constructor(page: Page) {
        this.page = page;
        this.searchInput = page.locator('#text');
        this.pageTitleInclude = page.locator('span.OrganicTitleContentSpan:has-text("ASD")'); // page.locator('div.Organic-Subtitle', { hasText: 'asd' });
        this.linkIncludeASD = page.locator('a[href*="asd"]');
        this.spanLocatorIncludeASD = page.locator('span:has-text("asd")');
        this.inputLocatorIncludeASD = page.locator('input[value="asd"]'); 
        this.btnSubmit = page.locator('button[type="submit"]'); 

        // Alice AL

        this.aliceAl = page.locator('[data-statlog="2reasoning.list.alice_tile"]');
    }

    public async search(query:string): Promise<void> {
        await (this.searchInput).click();
        await (this.searchInput).fill(query);
        await (this.btnSubmit).click();
    }

    readonly page: Page;
    readonly searchInput: Locator;
    readonly pageTitleInclude: Locator;
    readonly linkIncludeASD: Locator;
    readonly spanLocatorIncludeASD: Locator;
    readonly inputLocatorIncludeASD: Locator;
    readonly btnSubmit: Locator;

    // Alice AL
    readonly aliceAl: Locator;
}
