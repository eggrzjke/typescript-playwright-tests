# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: search/search.spec.ts >> Поиск
- Location: tests/search/search.spec.ts:6:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /text=asd/
Received string:  "https://ya.ru/showcaptcha?cc=1&form-fb-hint=1.1&mt=7D79F22D0D3414AAD9C1AF8993E9959D7B600C1811C8E0AD6C42448253445EC394F885247C332A018A82E1D9DAF918387E1E41BFAC842553E36CAB5F0240B4F6FE9E67DBC0B04168CD8EB1E1392C4042BA6D73F0778B8EBABF9A324EAABBE8657FC2A12C701060A6D802D6F4BD161069AC89C2E71A88475022BFAF650DFE73933BC6380DC9ED7037A94E9142181A67616BAA48E2B2AA5327E7B41C430F50BF1A3A644D556BB34C33F1CC5382C8A2584D89630BC9B9E09C5F4E0AD83B41F3C617C49D657EB43666420BD2E6CAC4ACF1D8C06DB702CFFA189D11ADD99DE971E2AEA4E5F0631EB458538A886A18912558F40564DF&retpath=aHR0cHM6Ly95YS5ydS9zZWFyY2g_dGV4dD1hc2QmbHI9MTYmbXNpZD0xNzgxMDkwOTA3NTY4ODY0LTE1NjE3ODA0MDc2NDAwNjQxNTAzLWJhbGFuY2VyLWw3bGV2ZWxlci1rdWJyLXlwLXZsYS0yMDQtQkFMJnNlYXJjaF9zb3VyY2U9eWFydV9kZXNrdG9wX2NvbW1vbiZzZWFyY2hfZG9tYWluPXlhcnUmc3VnZ2VzdF9yZXFpZD01MDUzMDY2NjgxNzgxMDkwOTA3MDkwNzgyNDU5MjcwMzMmdXRtX3JlZmVycmVyPWh0dHBzJTNBLy95YS5ydS8mdXRtX3JlZmVycmVyPWh0dHBzJTNBLy95YS5ydS9zaG93Y2FwdGNoYWZhc3QlM0ZkJTNEMUNCQzIxRERCNjIwRjlGMDg1OUFDNDI3OUMyNzI1Q0QyRTVBN0ZEQUM2NDYyN0Q1NTdGOTdDMjg1NkM2MzVDRjY2RDQ1RkFCQTM5RkYxMjlCRkM2RDIzRERBODIzOEM2MzVFRjE0NTVBRCUyNnJldHBhdGglM0RhSFIwY0hNNkx5OTVZUzV5ZFM5elpXRnlZMmdfZEdWNGREMWhjMlFtYkhJOU1UWW1iWE5wWkQweE56Z3hNRGt3T1RBM05UWTRPRFkwTFRFMU5qRTNPREEwTURjMk5EQXdOalF4TlRBekxXSmhiR0Z1WTJWeUxXdzNiR1YyWld4bGNpMXJkV0p5TFhsd0xYWnNZUzB5TURRdFFrRk1Kbk5sWVhKamFGOXpiM1Z5WTJVOWVXRnlkVjlrWlhOcmRHOXdYMk52YlcxdmJpWnpaV0Z5WTJoZlpHOXRZV2x1UFhsaGNuVW1jM1ZuWjJWemRGOXlaWEZwWkQwMU1EVXpNRFkyTmpneE56Z3hNRGt3T1RBM01Ea3dOemd5TkRVNU1qY3dNek1tZFhSdFgzSmxabVZ5Y21WeVBXaDBkSEJ6SlROQkx5OTVZUzV5ZFM4JTI1MkNfNjdmMzQzNmQ1ZTdkNDY5NTMzNDNhNWZmYTExMTliZjUlMjZzJTNEOTYwYzQ1NmUxMzg3YWE2ZWY5ODliZTVkY2U3OWMwODY%2C_2d165ce1852697ce619623e140533cb9&t=2%252F1781090909%252Fd77056c09c6033de2712705a8b70c598&u=8846523144951770706&s=4e95dae7c3c017d71ee38fe2f8e9ff63"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    - waiting for" https://ya.ru/search/?text=asd&lr=16&msid=1781090907568864-15617804076400641503-balancer-l7leveler-kubr-yp-vla-204-BAL&search_source=yaru_desktop_common&search_domain=yaru&suggest_reqid=5053066681781…" navigation to finish...
    - navigated to "https://ya.ru/showcaptchafast?d=1CBC21DDB620F9F0859AC4279C2725CD2E5A7FDAC64627D557F97C2856C635CF66D45FABA39FF129BFC6D23DDA8238C635EF1455AD&retpath=aHR0cHM6Ly95YS5ydS9zZWFyY2g_dGV4dD1hc2QmbHI9MTYmbXNp…"
    4 × unexpected value "https://ya.ru/showcaptchafast?d=1CBC21DDB620F9F0859AC4279C2725CD2E5A7FDAC64627D557F97C2856C635CF66D45FABA39FF129BFC6D23DDA8238C635EF1455AD&retpath=aHR0cHM6Ly95YS5ydS9zZWFyY2g_dGV4dD1hc2QmbHI9MTYmbXNpZD0xNzgxMDkwOTA3NTY4ODY0LTE1NjE3ODA0MDc2NDAwNjQxNTAzLWJhbGFuY2VyLWw3bGV2ZWxlci1rdWJyLXlwLXZsYS0yMDQtQkFMJnNlYXJjaF9zb3VyY2U9eWFydV9kZXNrdG9wX2NvbW1vbiZzZWFyY2hfZG9tYWluPXlhcnUmc3VnZ2VzdF9yZXFpZD01MDUzMDY2NjgxNzgxMDkwOTA3MDkwNzgyNDU5MjcwMzMmdXRtX3JlZmVycmVyPWh0dHBzJTNBLy95YS5ydS8%2C_67f3436d5e7d46953343a5ffa1119bf5&s=960c456e1387aa6ef989be5dce79c086"
    - waiting for" https://ya.ru/checkcaptchafast?d=6BD990CF2D5B57A1EA6FEDD48A4A826609849617353626A382B65705096D6C6271659ED022C6DBA7E226A064125AAF9051E75E595C&retpath=aHR0cHM6Ly95YS5ydS9zZWFyY2g_dGV4dD1hc2QmbHI9MTYmbXN…" navigation to finish...
    - navigated to "https://ya.ru/showcaptcha?cc=1&form-fb-hint=1.1&mt=7D79F22D0D3414AAD9C1AF8993E9959D7B600C1811C8E0AD6C42448253445EC394F885247C332A018A82E1D9DAF918387E1E41BFAC842553E36CAB5F0240B4F6FE9E67DBC0B04168CD8E…"
    9 × unexpected value "https://ya.ru/showcaptcha?cc=1&form-fb-hint=1.1&mt=7D79F22D0D3414AAD9C1AF8993E9959D7B600C1811C8E0AD6C42448253445EC394F885247C332A018A82E1D9DAF918387E1E41BFAC842553E36CAB5F0240B4F6FE9E67DBC0B04168CD8EB1E1392C4042BA6D73F0778B8EBABF9A324EAABBE8657FC2A12C701060A6D802D6F4BD161069AC89C2E71A88475022BFAF650DFE73933BC6380DC9ED7037A94E9142181A67616BAA48E2B2AA5327E7B41C430F50BF1A3A644D556BB34C33F1CC5382C8A2584D89630BC9B9E09C5F4E0AD83B41F3C617C49D657EB43666420BD2E6CAC4ACF1D8C06DB702CFFA189D11ADD99DE971E2AEA4E5F0631EB458538A886A18912558F40564DF&retpath=aHR0cHM6Ly95YS5ydS9zZWFyY2g_dGV4dD1hc2QmbHI9MTYmbXNpZD0xNzgxMDkwOTA3NTY4ODY0LTE1NjE3ODA0MDc2NDAwNjQxNTAzLWJhbGFuY2VyLWw3bGV2ZWxlci1rdWJyLXlwLXZsYS0yMDQtQkFMJnNlYXJjaF9zb3VyY2U9eWFydV9kZXNrdG9wX2NvbW1vbiZzZWFyY2hfZG9tYWluPXlhcnUmc3VnZ2VzdF9yZXFpZD01MDUzMDY2NjgxNzgxMDkwOTA3MDkwNzgyNDU5MjcwMzMmdXRtX3JlZmVycmVyPWh0dHBzJTNBLy95YS5ydS8mdXRtX3JlZmVycmVyPWh0dHBzJTNBLy95YS5ydS9zaG93Y2FwdGNoYWZhc3QlM0ZkJTNEMUNCQzIxRERCNjIwRjlGMDg1OUFDNDI3OUMyNzI1Q0QyRTVBN0ZEQUM2NDYyN0Q1NTdGOTdDMjg1NkM2MzVDRjY2RDQ1RkFCQTM5RkYxMjlCRkM2RDIzRERBODIzOEM2MzVFRjE0NTVBRCUyNnJldHBhdGglM0RhSFIwY0hNNkx5OTVZUzV5ZFM5elpXRnlZMmdfZEdWNGREMWhjMlFtYkhJOU1UWW1iWE5wWkQweE56Z3hNRGt3T1RBM05UWTRPRFkwTFRFMU5qRTNPREEwTURjMk5EQXdOalF4TlRBekxXSmhiR0Z1WTJWeUxXdzNiR1YyWld4bGNpMXJkV0p5TFhsd0xYWnNZUzB5TURRdFFrRk1Kbk5sWVhKamFGOXpiM1Z5WTJVOWVXRnlkVjlrWlhOcmRHOXdYMk52YlcxdmJpWnpaV0Z5WTJoZlpHOXRZV2x1UFhsaGNuVW1jM1ZuWjJWemRGOXlaWEZwWkQwMU1EVXpNRFkyTmpneE56Z3hNRGt3T1RBM01Ea3dOemd5TkRVNU1qY3dNek1tZFhSdFgzSmxabVZ5Y21WeVBXaDBkSEJ6SlROQkx5OTVZUzV5ZFM4JTI1MkNfNjdmMzQzNmQ1ZTdkNDY5NTMzNDNhNWZmYTExMTliZjUlMjZzJTNEOTYwYzQ1NmUxMzg3YWE2ZWY5ODliZTVkY2U3OWMwODY%2C_2d165ce1852697ce619623e140533cb9&t=2%252F1781090909%252Fd77056c09c6033de2712705a8b70c598&u=8846523144951770706&s=4e95dae7c3c017d71ee38fe2f8e9ff63"

```

```yaml
- main:
  - link "Yandex":
    - /url: https://www.yandex.com
  - heading "Please confirm that you are not a robot" [level=1]
  - text: We're sorry, but it looks like requests sent from your device are automated.
  - link "Why might this happen?":
    - /url: https://yandex.com/support/smart-captcha/problems.html?form-unique_key=8846523144951770706&form-fb-hint=1.1
  - checkbox "I'm not a robot"
  - text: I'm not a robot Press to continue
  - button "Show links":
    - img
  - link "Yandex SmartCaptcha":
    - /url: https://yandex.cloud/en/services/smartcaptcha?utm_source=captcha&utm_medium=chbx&utm_campaign=security
  - text: If you have any problems, please use the
  - link "feedback form":
    - /url: https://yandex.com/support/smart-captcha/problems.html?form-unique_key=8846523144951770706&form-fb-hint=1.1
  - text: If you need to automatically set Search queries, use
  - link "Yandex Search API v2":
    - /url: https://yandex.cloud/en/docs/search-api/quickstart/v2
  - text: 8846523144951770706:1781090909
```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | import { openFixture as test } from '../../src/fixtures/openFixture';
  3  | 
  4  | const query = 'asd';
  5  | 
  6  | test('Поиск', async ({ page, mainPage, searchPage }) => {
  7  |   await test.step('Заполнить поиск валидными данными и перейти', async () => {
  8  |     await expect(mainPage.searchInput).toBeVisible();
  9  |     await mainPage.search(query);
  10 |   });
  11 |   await test.step('Проверка отображаемой страницы на соответствие урл', async () => {
> 12 |     await expect(page).toHaveURL(new RegExp(`text=${query}`));
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  13 |   });
  14 |   await test.step('Проверка отображаемой страницы на видимость и параметр "asd"', async () => {
  15 |     await expect(searchPage.searchInput).toBeVisible();
  16 |     await expect(searchPage.searchInput).toHaveValue(query);
  17 |   });
  18 |   await test.step('Проверка отображаемой страницы на соответствие заголовка значение "asd"', async () => {
  19 |     await expect(searchPage.page).toHaveTitle(new RegExp(query));
  20 |   });
  21 | });
  22 | 
  23 | 
  24 | 
  25 | 
  26 | 
```