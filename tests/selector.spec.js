import {test, expect} from '@playwright/test'

test('Selector Demo', async ({page}) =>{

   await page.goto('https://saucedemo.com')

   await page.pause()

   await page.click('id=user-name')
   
   await page.locator('id=user-name').fill('Edition')

   await page.locator('[id="user-name"]').fill('Samuel')

   await page.locator('#login-button').click()

   await page.locator('//*[@id="login-button"]').click()

   await page.locator('xpath=//*[@id="password"]').click()
})


test('Page recording by cursor', async ({page}) =>{
await page.goto('https://demo.applitools.com/');
await page.getByRole('textbox', { name: 'Enter your username' }).click();
await page.getByRole('textbox', { name: 'Enter your username' }).fill('dsae');
await page.getByRole('textbox', { name: 'Enter your password' }).click();
await page.getByRole('textbox', { name: 'Enter your password' }).fill('sdads');
await page.getByRole('link', { name: 'Sign in' }).click();
await page.locator('img').nth(5).click();
await page.getByText('Jack Gomez').click();
await page.getByRole('link', { name: '  Credit cards' }).click();
await page.getByRole('link', { name: '  Debit cards' }).click();
await page.locator('img').nth(4).click();
await page.getByRole('link', { name: ' Add Account' }).click();
await page.getByRole('link', { name: '  Loans' }).click();
await page.getByRole('link', { name: '  Mortgages' }).click();
await page.getByRole('link', { name: '  Loans' }).click();
await page.getByRole('textbox', { name: 'Start typing to search...' }).click();
await page.locator('i').nth(1).click();
await page.locator('i').nth(1).click();
await page.getByRole('link', { name: 'ACME' }).click();
await page.locator('.os-icon.os-icon-chevron-down').click();
await page.locator('.os-icon.os-icon-chevron-down').click();
await page.getByRole('link', { name: '  Credit cards' }).click();
await page.getByRole('link', { name: '  Credit cards' }).click();
await page.getByRole('link', { name: '  Loans' }).click();
await page.getByRole('link', { name: '  Mortgages' }).click();
await page.getByRole('link', { name: 'View Statement ' }).click();
await page.locator('i').first().click();
await page.close()
})


test.only('Record only', async ({page}) => {

    await page.goto('https://admin-demo.nopcommerce.com/login?returnUrl=%2Fadmin%2F')

    await page.pause()

})