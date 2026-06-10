// import { expect } from '@playwright/test';
// import { openFixture as test } from '../../src/fixtures/openFixture';

// const query = 'asd';

// test('Поиск', async ({ page, mainPage, searchPage }) => {
//   await test.step('Заполнить поиск валидными данными и перейти', async () => {
//     await expect(mainPage.searchInput).toBeVisible();
//     await mainPage.search(query);
//   });
//   await test.step('Проверка отображаемой страницы на соответствие урл', async () => {
//     await expect(page).toHaveURL(new RegExp(`text=${query}`));
//   });
//   await test.step('Проверка отображаемой страницы на видимость и параметр "asd"', async () => {
//     await expect(searchPage.searchInput).toBeVisible();
//     await expect(searchPage.searchInput).toHaveValue(query);
//   });
//   await test.step('Проверка отображаемой страницы на соответствие заголовка значение "asd"', async () => {
//     await expect(searchPage.page).toHaveTitle(new RegExp(query));
//   });
// });




