import { Locator, Page } from '@playwright/test';


export class SearchPage {
    constructor(page: Page) {
        this.page = page;
        this.searchInput = page.locator('[role="combobox"]');
        this.pageTitleInclude = page.locator('span.OrganicTitleContentSpan[role="text"]'); // page.locator('div.Organic-Subtitle', { hasText: 'asd' });
        this.linkIncludeASD = page.locator('a[href*="asd"]');
        this.inputLocatorIncludeASD = page.locator('input[value="asd"]'); 
    }

    readonly page: Page;
    readonly searchInput: Locator;
    readonly pageTitleInclude: Locator;
    readonly linkIncludeASD: Locator;
    readonly inputLocatorIncludeASD: Locator;
}