import { expect } from '@playwright/test';
import { openFixture as test } from '../../src/fixtures/openFixture';

const queryAlice = 'alice'

test('Проверка сайдбара', async ({ page, alicePage }) => {
  await test.step('Проверка корректного отображения', async () => {
    await expect(page).toHaveURL(new RegExp(queryAlice));       
    await expect(alicePage.sideBar).toBeVisible();
    await alicePage.checkSideBarVisibleAndText();
  });   

  await test.step('Проверка перехода по кнопкам в сайдбаре', async () => {
    await alicePage.checkSideBarClickableAndHaveUrl();
  });   
});