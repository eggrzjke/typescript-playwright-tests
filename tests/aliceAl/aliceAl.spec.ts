import { expect } from '@playwright/test';
import { openFixture as test } from '../../src/fixtures/openFixture';

 const queryAlice = 'alice'
// const url = "https://ya.ru/search/";
// //const shortUrl = url.replace(/\?.*$/, '');
// const regexYa: RegExp = '?text=asd&lr=16&search_source=yaru_desktop_common&search_domain=yaru';
// // Alice AL

// const urlAlice = "https://alice.yandex.ru/"
// const regexAlice: RegExp = '?utm_source=yandex&utm_campaign=home_web&utm_medium=interface';


test('Алиса Al переход в раздел', async ({ page, mainPage, alicePage }) => {
  // await test.step('Нажать на кнопку "Alice Al"', async ({ }) => {
    // await expect(mainPage.aliceAl).toBeVisible();
    // await mainPage.aliceAl.click();
    // context.waitForEvent('page')
  // });


  await test.step('Проверка корректного отображения сайдбара', async ({ }) => {

    await expect(page).toHaveURL(new RegExp(queryAlice));       
    await expect(alicePage.sideBar).toBeVisible();
    await alicePage.checkSideBar();
  });   

  await test.step('Проверка корректного центрального контента + кнопка', async ({ }) => {

    // await expect(page).toHaveURL(new RegExp(queryAlice));       
    // await expect(alicePage.sideBar).toBeVisible();
    // await alicePage.checkSideBar();
  });   

  await test.step('Проверка корректного отображения элементов на центральной странице + кнопка "Алиса, расскажи"', async ({ }) => {

    
  });   
});