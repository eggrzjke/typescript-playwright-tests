import { test as base} from '@playwright/test';
import { MainPage } from '../pages/mainPage';
import { SearchPage } from '../pages/searchPage';
import { AlicePage } from '../pages/alicePage';

export interface OpenFixture {
    mainPage: MainPage;
    searchPage: SearchPage;
    alicePage: AlicePage;
}

export const openFixture = base.extend<OpenFixture>({
    mainPage: async ({ page }, use) => {
        const mainPage = new MainPage(page);
        const url = 'https://ya.ru/'; 
        await base.step(`Заходим на страницу ${url}`, async () => {
            await page.goto(url);
        });
        await use(mainPage);
    },
    searchPage: async ({ page }, use) => {
        const searchPage = new SearchPage(page);
        await use(searchPage);
    },
    alicePage: async ({ page }, use) => {
        const alicePage = new AlicePage(page);
        const url = 'https://alice.yandex.ru/'; 
        await base.step(`Заходим на страницу ${url}`, async () => {
            await page.goto(url);
        });
        await use(alicePage);
    },

    // newPage: async ({ context, page }, use) => {
    //   const openNewWindowAndGetPage = async (clickSelector: string): Promise<import('playwright').Page> => {
    //     const [newPage] = await Promise.all([
    //       context.waitForEvent('page'), 
    //       page.click(clickSelector),    
    //     ]);
    //     await newPage.waitForLoadState();
    //     await use(openNewWindowAndGetPage);
    //     return newPage;
    //   };
    // }
      });